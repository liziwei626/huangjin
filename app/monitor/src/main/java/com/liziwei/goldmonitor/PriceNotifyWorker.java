package com.liziwei.goldmonitor;

import android.content.Context;

import androidx.annotation.NonNull;
import androidx.work.Worker;
import androidx.work.WorkerParameters;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/** 每日定时任务：拉取 prices.json，若报价已更新到当天则发送系统通知。 */
public class PriceNotifyWorker extends Worker {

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
            String json = PricesFetcher.fetch(PricesRepository.DATA_URL);
            PricesStore.save(context, json); // 同步小组件缓存
            PricesRepository.PricesData data = PricesRepository.parse(json);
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
            // 源站尚未更新到当天（节假日或延迟）则不打扰
            if (!todayQuoted || text.length() == 0) {
                return Result.success();
            }
            NotificationHelper.show(context,
                    new SimpleDateFormat("M月d日", Locale.CHINA).format(new Date()) + "金价播报",
                    text.toString().trim());
        } catch (Exception ignored) {
            // 网络失败静默，等待下次调度
        }
        return Result.success();
    }
}
