# gold-silver-monitor

每日采集内地五家金店的黄金零售价和上海黄金交易所金银收盘价，存入 SQLite，生成近 90 天走势图并发布至 GitHub Pages，也可选用 SMTP 邮件或 Webhook 推送。GitHub Actions 每天北京时间 09:30 左右触发（UTC `30 1 * * *`），也可手动触发。GitHub 排队可能导致延迟。

## 数据源与口径

- [金价查询网](https://www.huangjinjiage.cn/) 是第三方聚合页面。使用「十大品牌金店今日金价表」中周大福、老凤祥、中国黄金、周生生、六福珠宝的内地黄金价格列，单位元/克。报价因门店、工费及促销而异。若运行时网站当天尚未更新，该品牌将作为采集失败列入日报。默认表格没有品牌白银零售价列，日报明确标记缺失。
- [上海黄金交易所每日行情](https://www.sge.com.cn/sjzx/quotation_daily_new) 是大盘来源。用过去 10 个日历日（截至昨日）的查询结果，读取最新返回交易日的 `Au99.99` 和 `Ag(T+D)` 收盘价。黄金按元/克保留，白银从元/千克除以 1000，作为白银大盘参考。日报标明实际交易日，数据库按该日存储。周末和节假日可重复看到同一笔收盘，长假超过查询窗口会报错。
- 两个默认端点都已通过 HTTP 请求确认返回含实际价格的静态 HTML，无需 API Key 或浏览器。上金所服务端会间歇性掐断 TLS 握手，采集层已内置多轮重试。页面改版、限流、网络波动或源站延迟均可能导致失败。URL、字段和合约配置集中在 `src/fetch.py`。
- 品牌涨跌幅与北京时间上一日的同品牌报价比较。首次运行或缺少上一日记录时留空。图表保留历史，缺失日期断线。

### 历史记录与补录

首次部署时数据库为空，可用补录脚本回填近一个月的品牌黄金零售价：

```bash
python src/backfill.py --days 31          # 去掉 --dry-run 即写入，可重复执行（已有记录不覆盖）
```

补录使用两个聚合源，均为逐项解析、逐项报告失败，缺失的日期保持缺失，不做插值或编造：

- [金价查询网每日品牌报价文章](https://www.huangjinjiage.cn/hot/)：通过其 sitemap 枚举近期 `/hot/` 文章，覆盖全部五个品牌，但站点地图只保留最近约 5-6 天。
- [金投网品牌行情周报](https://www.cngold.org/matter/zhoudafu/)：周大福、周生生、六福珠宝的专栏页列出近 4-5 周的周报（每个工作日一条）；老凤祥的周报系列 2026 年 12 月才开始，更早的通过相邻文章 ID 探测也无法获得；中国黄金在金投网没有专栏和周报。

因此补录后的典型覆盖：周大福、周生生、六福珠宝约有一个月（仅工作日），老凤祥约两周，中国黄金约一周。金投网周报不含周末，且两家站点均为第三方聚合，价格口径可能与品牌门店挂牌价略有差异。随着每日采集持续运行，数据库会自然积累完整历史，补录脚本只在首次部署或数据缺失时使用。

## 运行前必须自行验证的 2 个数据源实际返回格式

```bash
curl -fLsS --max-time 25 'https://www.huangjinjiage.cn/' -o /tmp/gold-retail.html
curl -fLsS --max-time 25 'https://www.sge.com.cn/sjzx/quotation_daily_new?start_date=2026-12-14&end_date=2026-12-14' -o /tmp/gold-sge.html
```

1. 在 `gold-retail.html` 中确认同一张表有 `品牌`、`黄金价格`、`单位`、`报价时间` 四列，内地品牌对应有正数报价和 `元/克`。实际核验时看到了 `内地周大福`、`老凤祥`、`中国黄金`、`内地周生生`、`内地六福珠宝` 五个名称。报价日期应为运行时的北京时间当天。
2. 在 `gold-sge.html` 中确认 `日期`、`合约`、`收盘价` 表头，两条目标合约行有正数收盘价。此处日期用于复查取样响应。上线前再用当前最近交易日或近 10 天区间请求一次，检查返回范围和新旧顺序，并建议用 `workflow_dispatch` 测试 GitHub Runner 的网络可达性。

## 本地运行

需要 Python 3.11+。在仓库根目录执行：

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python src/main.py --dry-run
```

`--dry-run` 会访问真实数据源、更新 `data/prices.db`、生成 `data/chart_gold.png` 和 `data/chart_silver.png`，并在终端打印日报。数据失败仍返回非零退出码。Linux 可安装 `fonts-noto-cjk` 使用中文图表，缺少可用中文字体时使用英文标签。

验证推送时，复制 `.env.example` 为 `.env`，按下表填写，然后执行 `python src/main.py`。本地终端已有的环境变量优先于 `.env`。

## GitHub Pages

1. 将项目合并到 GitHub 仓库默认分支。
2. 在仓库 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
3. 在 **Actions → Daily gold and silver prices → Run workflow** 选择默认分支并运行。发布成功后，可在本次运行的 `github-pages` 环境或 **Settings → Pages** 打开网址。每天北京时间约 09:30 自动更新。

网页展示当天品牌报价、涨跌幅、上金所交易日、近 30 天历史明细表，以及两张 ECharts 交互走势图（数据内嵌页面，图表库本地打包于 `assets/`，无外部请求）。采集缺项时，网页标记失败项，采集任务仍返回非零退出码。使用网页版无需配置 `.env` 或 Secrets。

本地生成网页可运行 `python src/main.py --dry-run --site _site`，然后打开 `_site/index.html`。

## Android App 与桌面小组件

仓库内置一个零依赖的 Android 工程（`app/`），发布流程同时生成 `prices.json` 数据接口，App 与小组件从 `https://liziwei626.github.io/huangjin/prices.json` 拉取数据，无需自建服务器。

- **获取 APK**：在 **Actions → Build Android app** 的最新运行中下载 `gold-silver-monitor-apk` artifact（debug 签名）。安装时允许「未知来源」。
- **兼容范围**：Android 5.0+ 的全部机型；华为 EMUI 与过渡期鸿蒙（HarmonyOS 4.x 及以下，兼容安装 APK）均可直接使用。仅 **HarmonyOS NEXT（纯血鸿蒙）不支持 APK**，如需支持须另做鸿蒙原生应用。
- **原生界面**：非 WebView。Material 3 风格：上金所参考卡、五品牌当日报价卡（红涨绿跌）、近 30 天自绘走势图（点选品牌切换，叠加 Au99.99 虚线参照，支持触点查看具体日期价格）、白银大盘走势卡；下拉刷新，数据来自 GitHub Pages 的 `prices.json`。
- **小组件**：提供 **1×1、2×2、2×4、4×4** 四种尺寸，在系统桌面「卡片 / 小组件」里分别显示为「金银价格 1×1 / 2×2 / 2×4 / 4×4」。也可在 App 设置页点「添加桌面卡片」按尺寸直接请求桌面放置。1×1 显示周大福金价，2×2 显示五品牌价格，2×4 竖长卡与 4×4 大卡显示五品牌 + 上金所参考。点击卡片立即刷新，系统默认每 30 分钟自动刷新一次；拉取失败时显示最近缓存并标注「更新失败」。
- **应用内自更新**：App 启动时自动检查 `release/version.json`，发现新版本会弹窗提示，确认后下载 APK 并拉起系统安装器，**同签名覆盖安装、无需卸载、数据保留**。每日流程构建最新 APK 并发布到 `release/monitor.apk`。首次更新需在系统设置里允许「金银价格日报」安装未知应用（弹窗引导一次即可）。
- 本地构建需 Android SDK：`gradle -p app :monitor:assembleDebug`。

## 可选邮件与 Webhook

如需同时启用推送，在 **Settings → Secrets and variables → Actions** 添加相应的 Repository Secrets。

| 名称 | 用途 |
| --- | --- |
| `SMTP_HOST` | SMTP 服务器地址。留空禁用邮件。 |
| `SMTP_PORT` | 可选。SSL 默认 465，STARTTLS 默认 587。 |
| `SMTP_SECURITY` | `ssl`（默认）或 `starttls`。 |
| `SMTP_USER` | SMTP 登录账号。使用认证时与密码成对填写。 |
| `SMTP_PASSWORD` | SMTP 密码或邮箱授权码。 |
| `SMTP_FROM` | 发件地址。留空时使用 `SMTP_USER`。 |
| `SMTP_TO` | 收件地址。多个地址以英文逗号隔开。 |
| `WEBHOOK_URL` | HTTPS Webhook 地址。留空禁用。 |

邮件以 PNG 附件发送走势图。通用 Webhook 发送 JSON，包含 `title`、`text` 和 `charts`。每张图包含 `filename`、`content_type`、`base64`。接入企业微信或 Telegram 时，在 `src/notify.py` 中替换 `send_webhook()` 的请求体和响应判定，或用现有转发服务转换格式。两个渠道同时配置时会分别尝试，任一配置渠道失败会使运行失败。

工作流把 SQLite 快照保存在独立的 `price-history` 分支，下一次运行先恢复历史。仓库规则需允许该工作流的 `GITHUB_TOKEN` 写入该分支。公开仓库中的该分支同样公开，只写报价数据库。即使采集部分失败，已获取的报价仍会保存，页面会标记缺项。配置了推送渠道时，程序还会尝试发送含失败项的日报。建议启用 GitHub Actions 的失败通知，以覆盖安装、历史恢复或通知服务自身故障。

**价格仅供参考，不构成投资建议。**
