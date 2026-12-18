package com.liziwei.goldmonitor;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.annotation.NonNull;
import androidx.work.ExistingWorkPolicy;
import androidx.work.OneTimeWorkRequest;
import androidx.work.WorkManager;
import androidx.work.Worker;
import androidx.work.WorkerParameters;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.TimeUnit;

/**
 * 每日定时任务：拉取 prices.json，若当天报价已更新则发送通知。
 * GitHub Actions 的定时可能延迟数小时，因此当数据未更新到当天时自动追加 30 分钟间隔的重试（最多 12 次）；
 * 打开应用时也会通过 notifyDailyIfDue 补推，确保每天都能收到一次当日金价（当天只推一次）。
 */
public class PriceNotifyWorker extends Worker {

    public static final int MAX_ATTEMPTS = 12;

    private static final String PREF_NOTIFY = "notify";
    private static final String KEY_LAST_NOTIFIED = "last_notified_date";

    public PriceNotifyWorker(@NonNull Context context, @NonNull WorkerParameters params) {
        super(context, params);
    }

    @NonNull
    @Override
    public Result doWork() {
        Context context = getApplicationContext();
        if (!NotificationHelper.enabled(context)) {
            return Result.success();
        }
        try {
            String json = PricesRepository.fetchFirstAvailable();
            if (json == null) {
                throw new IllegalStateException("所有数据源均不可达");
            }
            PricesStore.save(context, json); // 同步小组件缓存
            notifyDailyIfDue(context, PricesRepository.parse(json));
        } catch (Exception ignored) {
            // 网络失败静默，等待下次调度
        }
        if (!notifiedToday(context) && getInputData().getInt("attempt", 0) < MAX_ATTEMPTS) {
            // 数据尚未更新到当天：30 分钟后重试，直到拿到当日数据或达到上限
            OneTimeWorkRequest retry = new OneTimeWorkRequest.Builder(PriceNotifyWorker.class)
                    .setInitialDelay(30, TimeUnit.MINUTES)
                    .setInputData(new androidx.work.Data.Builder()
                            .putInt("attempt", getInputData().getInt("attempt", 0) + 1).build())
                    .build();
            WorkManager.getInstance(context).enqueueUniqueWork("daily_price_notify_retry",
                    ExistingWorkPolicy.REPLACE, retry);
        }
        return Result.success();
    }

    private static boolean notifiedToday(Context context) {
        String today = new SimpleDateFormat("yyyy-MM-dd", Locale.CHINA).format(new Date());
        return today.equals(context.getSharedPreferences(PREF_NOTIFY, Context.MODE_PRIVATE)
                .getString(KEY_LAST_NOTIFIED, null));
    }

    /**
     * 当天报价已出且今天尚未推送时发送通知；供定时任务与打开应用补推共用。
     *
     * @return 是否实际发送
     */
    public static boolean notifyDailyIfDue(Context context, PricesRepository.PricesData data) {
        if (!NotificationHelper.enabled(context) || !NotificationHelper.canNotify(context)) {
            return false;
        }
        if (notifiedToday(context)) {
            return false;
        }
        // 只在白天推送/补推，避免半夜弹通知
        int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        if (hour < 9 || hour >= 23) {
            return false;
        }
        String today = new SimpleDateFormat("yyyy-MM-dd", Locale.CHINA).format(new Date());
        StringBuilder text = new StringBuilder();
        boolean todayQuoted = false;
        for (PricesRepository.BrandPrice brand : data.brands) {
            if (brand.price == null) {
                continue;
            }
            if (today.equals(brand.date)) {
                todayQuoted = true;
            }
            text.append(brand.brand).append(' ')
                    .append(String.format(Locale.CHINA, "%.0f", brand.price))
                    .append("元/克\n");
        }
        if (!data.markets.isEmpty() && data.markets.get(0).price != null) {
            PricesRepository.BrandPrice au = data.markets.get(0);
            text.append(au.brand).append(' ')
                    .append(String.format(Locale.CHINA, "%.2f", au.price))
                    .append("元/克（").append(au.date).append("）");
        }
        if (!todayQuoted || text.length() == 0) {
            return false; // 源站尚未更新到当天（节假日或数据源延迟）则不打扰
        }
        NotificationHelper.show(context,
                new SimpleDateFormat("M月d日", Locale.CHINA).format(new Date()) + "金价播报",
                text.toString().trim());
        context.getSharedPreferences(PREF_NOTIFY, Context.MODE_PRIVATE)
                .edit().putString(KEY_LAST_NOTIFIED, today).apply();
        return true;
    }
}
