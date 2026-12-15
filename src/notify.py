import base64
import logging
import os
import smtplib
import ssl
from email.message import EmailMessage
from pathlib import Path

import requests


def send_email(subject: str, body: str, charts: list[Path]) -> None:
    host = os.environ["SMTP_HOST"].strip()
    security = os.getenv("SMTP_SECURITY", "").strip().lower() or "ssl"
    if security not in ("ssl", "starttls"):
        raise ValueError("SMTP_SECURITY 只支持 ssl 或 starttls")
    port = int(os.getenv("SMTP_PORT", "") or (465 if security == "ssl" else 587))
    user = os.getenv("SMTP_USER", "")
    password = os.getenv("SMTP_PASSWORD", "")
    sender = os.getenv("SMTP_FROM", "").strip() or user
    recipients = [address.strip() for address in os.getenv("SMTP_TO", "").split(",") if address.strip()]
    if not sender or not recipients or bool(user) != bool(password):
        raise ValueError("检查 SMTP_FROM、SMTP_TO 以及成对的 SMTP_USER/SMTP_PASSWORD")

    message = EmailMessage()
    message["From"] = sender
    message["To"] = ", ".join(recipients)
    message["Subject"] = subject
    message.set_content(body)
    for chart in charts:
        message.add_attachment(chart.read_bytes(), maintype="image", subtype="png", filename=chart.name)

    context = ssl.create_default_context()
    client = (smtplib.SMTP_SSL(host, port, timeout=25, context=context) if security == "ssl"
              else smtplib.SMTP(host, port, timeout=25))
    with client:
        if security == "starttls":
            client.starttls(context=context)
        if user:
            client.login(user, password)
        if client.send_message(message, from_addr=sender, to_addrs=recipients):
            raise RuntimeError("SMTP 拒绝了部分收件人")


def send_webhook(subject: str, body: str, charts: list[Path]) -> None:
    url = os.environ["WEBHOOK_URL"].strip()
    if not url.lower().startswith("https://"):
        raise ValueError("WEBHOOK_URL 必须使用 HTTPS")
    payload = {"title": subject, "text": body, "charts": [
        {"filename": chart.name, "content_type": "image/png",
         "base64": base64.b64encode(chart.read_bytes()).decode("ascii")}
        for chart in charts
    ]}
    try:
        response = requests.post(url, json=payload, timeout=(8, 25), allow_redirects=False)
    except requests.RequestException as exc:
        # URL 可能含令牌，异常信息不得携带原始 URL。
        raise RuntimeError(f"Webhook 连接失败（{type(exc).__name__}）") from None
    if not 200 <= response.status_code < 300:
        raise RuntimeError(f"Webhook 返回 HTTP {response.status_code}")


def notify(subject: str, body: str, charts: list[Path]) -> bool:
    channels = [("SMTP", send_email)] if os.getenv("SMTP_HOST", "").strip() else []
    if os.getenv("WEBHOOK_URL", "").strip():
        channels.append(("Webhook", send_webhook))
    if not channels:
        logging.error("未配置推送渠道，请设置 SMTP_HOST 或 WEBHOOK_URL")
        return False
    ok = True
    for channel, send in channels:
        try:
            send(subject, body, charts)
        except Exception as exc:
            logging.error("%s 推送失败（%s）", channel, type(exc).__name__)
            ok = False
        else:
            logging.info("%s 推送成功", channel)
    return ok
