package com.liziwei.goldmonitor;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;

import java.util.Calendar;
import java.util.concurrent.TimeUnit;

/** 每日金价通知：渠道管理、调度与展示。国行机型无 GMS，使用 WorkManager 本地定时。 */
public final class NotificationHelper {

    public static final String CHANNEL_ID = "daily_prices";
    public static final String WORK_NAME = "daily_price_notify";
    /** 每日推送时刻（页面约 09:30 更新后）。 */
    public static final int HOUR = 9;
    public static final int MINUTE = 40;

    private NotificationHelper() {
    }

    public static boolean enabled(Context context) {
        return context.getSharedPreferences(SettingsActivity.PREFS, Context.MODE_PRIVATE)
                .getBoolean(SettingsActivity.KEY_DAILY_NOTIFY, true);
    }

    /** 应用启动或开关变化时调用，保证调度与设置一致。 */
    public static void schedule(Context context) {
        if (!enabled(context)) {
            WorkManager.getInstance(context).cancelUniqueWork(WORK_NAME);
            return;
        }
        Calendar now = Calendar.getInstance();
        Calendar target = (Calendar) now.clone();
        target.set(Calendar.HOUR_OF_DAY, HOUR);
        target.set(Calendar.MINUTE, MINUTE);
        target.set(Calendar.SECOND, 0);
        target.set(Calendar.MILLISECOND, 0);
        if (!target.after(now)) {
            target.add(Calendar.DATE, 1);
        }
        PeriodicWorkRequest request = new PeriodicWorkRequest.Builder(
                PriceNotifyWorker.class, 1, TimeUnit.DAYS)
                .setInitialDelay(target.getTimeInMillis() - now.getTimeInMillis(), TimeUnit.MILLISECONDS)
                .build();
        WorkManager.getInstance(context).enqueueUniquePeriodicWork(
                WORK_NAME, ExistingPeriodicWorkPolicy.UPDATE, request);
    }

    public static boolean canNotify(Context context) {
        if (Build.VERSION.SDK_INT >= 33) {
            return context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                    == PackageManager.PERMISSION_GRANTED;
        }
        return NotificationManagerCompat.from(context).areNotificationsEnabled();
    }

    public static void show(Context context, String title, String text) {
        if (!canNotify(context)) {
            return;
        }
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager manager = context.getSystemService(NotificationManager.class);
            NotificationChannel channel = new NotificationChannel(CHANNEL_ID,
                    context.getString(R.string.notify_channel),
                    NotificationManager.IMPORTANCE_DEFAULT);
            channel.setDescription(context.getString(R.string.notify_channel_desc));
            manager.createNotificationChannel(channel);
        }
        Intent open = new Intent(context, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent contentIntent = PendingIntent.getActivity(context, 1, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        android.app.Notification notification = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle(title)
                .setContentText(text.length() > 60 ? text.substring(0, 57) + "…" : text)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
                .setContentIntent(contentIntent)
                .setAutoCancel(true)
                .build();
        NotificationManagerCompat.from(context).notify(1001, notification);
    }
}
