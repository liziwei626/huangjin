package com.liziwei.goldmonitor;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;

/** 统一刷新所有尺寸的小组件：一次网络请求更新全部卡片实例。 */
public final class WidgetRefresher {

    private static boolean running;

    private WidgetRefresher() {
    }

    public static void refreshAsync(Context context) {
        final Context app = context.getApplicationContext();
        synchronized (WidgetRefresher.class) {
            if (running) {
                return;
            }
            running = true;
        }
        new Thread(() -> {
            try {
                String json;
                String error = null;
                try {
                    json = PricesRepository.fetchFirstAvailable();
                    if (json == null) {
                        throw new IllegalStateException("所有数据源均不可达");
                    }
                    PricesStore.save(app, json);
                } catch (Exception e) {
                    error = "更新失败，显示缓存";
                    json = PricesStore.load(app);
                }
                AppWidgetManager manager = AppWidgetManager.getInstance(app);
                render(app, manager, new GoldWidgetProvider(), json, error);
                render(app, manager, new GoldWidget1x1Provider(), json, error);
                render(app, manager, new GoldWidget2x2Provider(), json, error);
                render(app, manager, new GoldWidget2x4Provider(), json, error);
            } finally {
                synchronized (WidgetRefresher.class) {
                    running = false;
                }
            }
        }, "gold-widget-refresh").start();
    }

    private static void render(Context app, AppWidgetManager manager,
                               GoldWidgetProvider provider, String json, String error) {
        int[] ids = manager.getAppWidgetIds(new ComponentName(app, provider.getClass()));
        if (ids.length == 0) {
            return;
        }
        for (int id : ids) {
            manager.updateAppWidget(id, provider.buildViews(app, json, error));
        }
    }
}
