package com.liziwei.goldmonitor;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.os.Build;

/** 请求桌面把指定尺寸的小组件（卡片）直接固定到桌面。 */
public final class WidgetHelper {

    private WidgetHelper() {
    }

    /**
     * 调起系统「添加卡片到桌面」确认框。
     *
     * @param providerClass 要添加的小组件提供者（GoldWidget1x1Provider / 2x2 / 2x4 / GoldWidgetProvider）
     * @return true 表示系统桌面支持并已发起请求；false 表示当前桌面不支持，需要引导用户手动添加。
     */
    public static boolean pin(Activity activity, Class<?> providerClass) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            AppWidgetManager manager = AppWidgetManager.getInstance(activity);
            if (manager.isRequestPinAppWidgetSupported()) {
                ComponentName provider = new ComponentName(activity, providerClass);
                try {
                    return manager.requestPinAppWidget(provider, null, null);
                } catch (Exception ignored) {
                    return false;
                }
            }
        }
        return false;
    }
}
