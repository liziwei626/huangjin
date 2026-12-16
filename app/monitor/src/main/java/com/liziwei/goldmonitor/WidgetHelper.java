package com.liziwei.goldmonitor;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.os.Build;

/** 请求桌面把小组件（卡片）直接固定到桌面：绕开各 ROM 卡片库不展示第三方卡片的问题。 */
public final class WidgetHelper {

    private WidgetHelper() {
    }

    /**
     * 调起系统「添加卡片到桌面」确认框。
     *
     * @return true 表示系统桌面已支持并弹出了确认框；false 表示当前桌面不支持，需要引导用户手动添加。
     */
    public static boolean pin(Activity activity) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            AppWidgetManager manager = AppWidgetManager.getInstance(activity);
            if (manager.isRequestPinAppWidgetSupported()) {
                ComponentName provider = new ComponentName(activity, GoldWidgetProvider.class);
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
