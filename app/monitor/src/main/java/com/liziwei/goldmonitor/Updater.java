package com.liziwei.goldmonitor;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.widget.Toast;

import androidx.core.content.FileProvider;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** 应用内自更新：检查 Pages 上的 version.json，下载 APK 并拉起覆盖安装（同签名，无需卸载）。 */
public final class Updater {

    public static final String VERSION_URL =
            "https://liziwei626.github.io/huangjin/release/version.json";

    public interface Listener {
        /**
         * 统一回调（UI 线程）。
         * newVersion/apkUrl 非空表示发现新版本；error 非空表示检查失败；两者皆空表示已是最新。
         */
        void onResult(String newVersion, String apkUrl, Exception error);
    }

    private Updater() {
    }

    /**
     * @param silent true 时仅在发现新版本时回调（用于启动自动检查）；false 时总是回调。
     */
    public static void checkUpdate(final Context context, final boolean silent,
                                   final Listener listener) {
        new Thread(() -> {
            String newVersion = null;
            String apkUrl = null;
            Exception error = null;
            try {
                String json = PricesFetcher.fetch(VERSION_URL);
                JSONObject o = new JSONObject(json);
                int remote = o.getInt("versionCode");
                if (remote > BuildConfig.VERSION_CODE) {
                    newVersion = o.optString("versionName", "");
                    apkUrl = o.getString("url");
                }
            } catch (Exception e) {
                error = e;
            }
            if (silent && newVersion == null) {
                return;
            }
            final String nv = newVersion;
            final String url = apkUrl;
            final Exception err = error;
            ((Activity) context).runOnUiThread(() -> listener.onResult(nv, url, err));
        }, "gold-update-check").start();
    }

    public static void download(final Activity activity, String apkUrl) {
        Toast.makeText(activity, "开始下载更新…", Toast.LENGTH_SHORT).show();
        new Thread(() -> {
            try {
                File dir = activity.getExternalFilesDir("updates");
                if (dir == null) {
                    dir = activity.getFilesDir();
                }
                File tmp = new File(dir, "monitor.apk.part");
                File apk = new File(dir, "monitor.apk");
                HttpURLConnection conn = (HttpURLConnection) new URL(apkUrl).openConnection();
                conn.setConnectTimeout(8000);
                conn.setReadTimeout(20000);
                try (InputStream in = conn.getInputStream();
                     FileOutputStream out = new FileOutputStream(tmp)) {
                    if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
                        throw new IllegalStateException("HTTP " + conn.getResponseCode());
                    }
                    byte[] buf = new byte[8192];
                    int n;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                    }
                } finally {
                    conn.disconnect();
                }
                if (!tmp.renameTo(apk)) {
                    throw new IllegalStateException("rename failed");
                }
                activity.runOnUiThread(() -> install(activity, apk));
            } catch (Exception e) {
                activity.runOnUiThread(() ->
                        Toast.makeText(activity, "下载更新失败：" + e.getMessage(), Toast.LENGTH_LONG).show());
            }
        }, "gold-update-download").start();
    }

    private static void install(Activity activity, File apk) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                && !activity.getPackageManager().canRequestPackageInstalls()) {
            Toast.makeText(activity, "请先允许本应用安装未知应用，然后重新点击更新", Toast.LENGTH_LONG).show();
            Intent settings = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + activity.getPackageName()));
            activity.startActivity(settings);
            return;
        }
        Uri uri = FileProvider.getUriForFile(activity,
                activity.getPackageName() + ".fileprovider", apk);
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(uri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        activity.startActivity(intent);
    }
}
