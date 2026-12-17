package com.liziwei.goldmonitor;

import android.app.Activity;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AlertDialog;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.FileProvider;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Locale;

/** 应用内自更新：检查 Pages 上的 version.json，下载 APK 并拉起覆盖安装（同签名，无需卸载）。 */
public final class Updater {

    public static final String VERSION_URL =
            "https://liziwei626.github.io/huangjin/release/version.json";
    private static final String DOWNLOAD_CHANNEL = "app_updates";
    private static final int NOTIFY_DOWNLOAD_ID = 2001;
    private static final String PREFS = "updater";
    private static final String KEY_PENDING = "pending_install";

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
        // 界面进度对话框
        LinearLayout box = new LinearLayout(activity);
        box.setOrientation(LinearLayout.VERTICAL);
        int pad = dp(activity, 22);
        box.setPadding(pad, dp(activity, 14), pad, dp(activity, 4));
        TextView status = new TextView(activity);
        status.setText("准备下载…");
        status.setTextColor(0xFF25261F);
        status.setTextSize(14);
        ProgressBar bar = new ProgressBar(activity, null, android.R.attr.progressBarStyleHorizontal);
        bar.setMax(100);
        box.addView(status);
        box.addView(bar);
        AlertDialog progressDialog = new com.google.android.material.dialog.MaterialAlertDialogBuilder(activity)
                .setTitle("正在下载更新")
                .setView(box)
                .setCancelable(false)
                .show();

        Toast.makeText(activity, "下载完成后将自动弹出安装", Toast.LENGTH_SHORT).show();
        ensureDownloadChannel(activity);
        progressNotification(activity, 0, 0, 0);

        // 附加时间戳参数绕过 CDN 缓存，确保拿到最新安装包
        final String url = apkUrl + (apkUrl.contains("?") ? "&" : "?") + "t=" + System.currentTimeMillis();

        new Thread(() -> {
            try {
                File dir = apkDir(activity);
                File tmp = new File(dir, "monitor.apk.part");
                File apk = new File(dir, "monitor.apk");
                HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();
                conn.setConnectTimeout(8000);
                conn.setReadTimeout(20000);
                conn.setRequestProperty("Cache-Control", "no-cache");
                conn.setRequestProperty("Pragma", "no-cache");
                long total = 0;
                try (InputStream in = conn.getInputStream();
                     FileOutputStream out = new FileOutputStream(tmp)) {
                    if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
                        throw new IllegalStateException("HTTP " + conn.getResponseCode());
                    }
                    total = conn.getContentLength();
                    final boolean unknownSize = total <= 0;
                    activity.runOnUiThread(() -> bar.setIndeterminate(unknownSize));
                    byte[] buf = new byte[16384];
                    long done = 0;
                    int lastPct = -1;
                    int n;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                        done += n;
                        if (!unknownSize) {
                            int pct = (int) (done * 100 / total);
                            if (pct != lastPct) {
                                lastPct = pct;
                                final int p = pct;
                                final long d = done, t = total;
                                activity.runOnUiThread(() -> {
                                    bar.setIndeterminate(false);
                                    bar.setProgress(p);
                                    status.setText("已下载 " + p + "%（" + mb(d) + " / " + mb(t) + "）");
                                });
                                progressNotification(activity, p, d, t);
                            }
                        } else {
                            final long d = done;
                            activity.runOnUiThread(() ->
                                    status.setText("已下载 " + mb(d)));
                        }
                    }
                } finally {
                    conn.disconnect();
                }
                if (!tmp.renameTo(apk)) {
                    throw new IllegalStateException("rename failed");
                }
                // 校验下载到的安装包版本：CDN 可能返回旧缓存包，装上会导致反复提示更新
                android.content.pm.PackageInfo info = activity.getPackageManager()
                        .getPackageArchiveInfo(apk.getAbsolutePath(), 0);
                if (info == null || info.versionCode <= BuildConfig.VERSION_CODE) {
                    apk.delete();
                    NotificationManagerCompat.from(activity).cancel(NOTIFY_DOWNLOAD_ID);
                    activity.runOnUiThread(() -> {
                        progressDialog.dismiss();
                        Toast.makeText(activity,
                                "下载到的是旧版本安装包（CDN 缓存），已清理，请稍后重新检查更新",
                                Toast.LENGTH_LONG).show();
                    });
                    return;
                }
                doneNotification(activity, apk);
                activity.runOnUiThread(() -> {
                    status.setText("下载完成");
                    bar.setProgress(100);
                    progressDialog.dismiss();
                    install(activity, apk);
                });
            } catch (Exception e) {
                NotificationManagerCompat.from(activity).cancel(NOTIFY_DOWNLOAD_ID);
                activity.runOnUiThread(() -> {
                    progressDialog.dismiss();
                    Toast.makeText(activity, "下载更新失败：" + e.getMessage(), Toast.LENGTH_LONG).show();
                });
            }
        }, "gold-update-download").start();
    }

    private static String mb(long bytes) {
        return String.format(Locale.CHINA, "%.1fMB", bytes / 1048576f);
    }

    private static int dp(Context context, float v) {
        return Math.round(v * context.getResources().getDisplayMetrics().density);
    }

    private static void ensureDownloadChannel(Context context) {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager manager = context.getSystemService(NotificationManager.class);
            NotificationChannel channel = new NotificationChannel(DOWNLOAD_CHANNEL,
                    "应用更新", NotificationManager.IMPORTANCE_LOW);
            channel.setDescription("更新包下载进度");
            manager.createNotificationChannel(channel);
        }
    }

    private static void progressNotification(Context context, int pct, long done, long total) {
        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, DOWNLOAD_CHANNEL)
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle("正在下载更新")
                .setOngoing(true)
                .setOnlyAlertOnce(true);
        if (total > 0) {
            builder.setProgress(100, pct, false)
                    .setContentText(mb(done) + " / " + mb(total) + "（" + pct + "%）");
        } else {
            builder.setProgress(0, 0, true)
                    .setContentText("已下载 " + mb(done));
        }
        NotificationManagerCompat.from(context).notify(NOTIFY_DOWNLOAD_ID, builder.build());
    }

    private static void doneNotification(Context context, File apk) {
        Uri uri = FileProvider.getUriForFile(context,
                context.getPackageName() + ".fileprovider", apk);
        Intent install = new Intent(Intent.ACTION_VIEW);
        install.setDataAndType(uri, "application/vnd.android.package-archive");
        install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        PendingIntent pi = PendingIntent.getActivity(context, 2, install,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, DOWNLOAD_CHANNEL)
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle("更新已下载")
                .setContentText("点击安装新版本")
                .setOngoing(false)
                .setAutoCancel(true)
                .setContentIntent(pi);
        NotificationManagerCompat.from(context).notify(NOTIFY_DOWNLOAD_ID, builder.build());
    }

    private static File apkDir(Context context) {
        File dir = context.getExternalFilesDir("updates");
        if (dir == null) {
            dir = new File(context.getFilesDir(), "updates");
        }
        if (!dir.exists()) {
            dir.mkdirs();
        }
        return dir;
    }

    /** 用户从「安装未知应用」授权页返回后，自动继续安装刚才下载好的 APK。 */
    public static void onResume(Activity activity) {
        SharedPreferences prefs = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        if (!prefs.getBoolean(KEY_PENDING, false)) {
            return;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                && !activity.getPackageManager().canRequestPackageInstalls()) {
            return; // 还没授权，等用户再次返回
        }
        File apk = new File(apkDir(activity), "monitor.apk");
        if (!apk.exists()) {
            prefs.edit().putBoolean(KEY_PENDING, false).apply();
            return;
        }
        android.content.pm.PackageInfo info = activity.getPackageManager()
                .getPackageArchiveInfo(apk.getAbsolutePath(), 0);
        if (info == null || info.versionCode <= BuildConfig.VERSION_CODE) {
            // 已经是当前版本或更新版本（例如从通知栏安装过了），清理掉旧的待安装包
            prefs.edit().putBoolean(KEY_PENDING, false).apply();
            apk.delete();
            return;
        }
        activity.getWindow().getDecorView().post(() -> install(activity, apk));
    }

    /** 必须在 UI 线程调用（涉及 Toast / startActivity）。 */
    private static void install(Activity activity, File apk) {
        SharedPreferences prefs = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                && !activity.getPackageManager().canRequestPackageInstalls()) {
            prefs.edit().putBoolean(KEY_PENDING, true).apply();
            Toast.makeText(activity, "请先允许本应用安装未知应用，返回后将自动继续安装", Toast.LENGTH_LONG).show();
            try {
                Intent settings = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + activity.getPackageName()));
                activity.startActivity(settings);
            } catch (Exception ignored) {
                // 个别 ROM 无此设置页，用户可手动到系统设置授权
            }
            return;
        }
        prefs.edit().putBoolean(KEY_PENDING, false).apply();
        Uri uri = FileProvider.getUriForFile(activity,
                activity.getPackageName() + ".fileprovider", apk);
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(uri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            activity.startActivity(intent);
        } catch (Exception e) {
            Toast.makeText(activity, "下载完成，请点击通知栏的「更新已下载」安装", Toast.LENGTH_LONG).show();
        }
    }
}
