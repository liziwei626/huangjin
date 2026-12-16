package com.liziwei.goldmonitor;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;

/**
 * 金银价格桌面小组件基类（默认实现为 4×4 大卡片）。
 * 1×1 / 2×2 / 2×4 通过子类覆盖 layoutId() 与 bind() 复用刷新逻辑。
 */
public class GoldWidgetProvider extends AppWidgetProvider {

    public static final String ACTION_REFRESH = "com.liziwei.goldmonitor.REFRESH";
    public static final String DATA_URL = "https://liziwei626.github.io/huangjin/prices.json";

    protected int layoutId() {
        return R.layout.widget_gold;
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        String cached = PricesStore.load(context);
        for (int id : ids) {
            manager.updateAppWidget(id, buildViews(context, cached, null));
        }
        WidgetRefresher.refreshAsync(context);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (ACTION_REFRESH.equals(intent.getAction())) {
            WidgetRefresher.refreshAsync(context);
        }
    }

    protected RemoteViews buildViews(Context context, String json, String error) {
        RemoteViews views = new RemoteViews(context.getPackageName(), layoutId());
        JSONObject data = null;
        if (json != null) {
            try {
                data = new JSONObject(json);
            } catch (Exception ignored) {
                // 缓存损坏时按无数据处理
            }
        }
        bind(context, views, data, error);
        Intent refresh = new Intent(context, GoldWidgetProvider.class);
        refresh.setAction(ACTION_REFRESH);
        PendingIntent pending = PendingIntent.getBroadcast(context, 0, refresh,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        views.setOnClickPendingIntent(R.id.widget_root, pending);
        return views;
    }

    /** 4×4 布局绑定：五品牌 + 大盘。 */
    protected void bind(Context context, RemoteViews views, JSONObject data, String error) {
        views.setTextViewText(R.id.updated, timeText(error, data == null && error == null));
        String[][] rows = brandRows(data, true);
        int[] nameIds = {R.id.b1name, R.id.b2name, R.id.b3name, R.id.b4name, R.id.b5name};
        int[] priceIds = {R.id.b1price, R.id.b2price, R.id.b3price, R.id.b4price, R.id.b5price};
        for (int i = 0; i < rows.length; i++) {
            views.setTextViewText(nameIds[i], rows[i][0]);
            views.setTextViewText(priceIds[i], rows[i][1]);
        }
        List<String> parts = marketParts(data);
        if (parts.isEmpty()) {
            views.setTextViewText(R.id.market, "大盘暂无数据");
            views.setTextColor(R.id.market, Color.parseColor("#8A8A8A"));
        } else {
            views.setTextViewText(R.id.market, join(parts, "  ·  "));
            views.setTextColor(R.id.market, Color.parseColor("#5D6255"));
        }
    }

    static String timeText(String error, boolean loading) {
        if (loading) {
            return "正在获取数据…";
        }
        String subtitle = "更新 " + new SimpleDateFormat("HH:mm", Locale.getDefault()).format(new Date());
        if (error != null) {
            subtitle += " · " + error;
        }
        return subtitle;
    }

    /** 五家品牌报价：rows[i][0]=品牌名，rows[i][1]=价格（可选附带报价日期）。 */
    static String[][] brandRows(JSONObject data, boolean withDate) {
        String[][] rows = {
                {"周大福", "—"}, {"老凤祥", "—"}, {"中国黄金", "—"}, {"周生生", "—"}, {"六福珠宝", "—"},
        };
        if (data == null) {
            return rows;
        }
        try {
            JSONArray gold = data.getJSONArray("gold");
            for (int i = 0; i < Math.min(gold.length(), rows.length); i++) {
                JSONObject item = gold.getJSONObject(i);
                rows[i][0] = item.optString("brand", rows[i][0]);
                if (item.isNull("price")) {
                    rows[i][1] = "获取失败";
                    continue;
                }
                String price = withDate
                        ? String.format(Locale.CHINA, "%.2f", item.getDouble("price"))
                        : priceText(item.getDouble("price"));
                String date = item.isNull("date") ? "" : item.optString("date");
                if (withDate && !date.isEmpty()) {
                    price += " (" + date.substring(5) + ")";
                }
                rows[i][1] = price;
            }
        } catch (Exception ignored) {
            // 结构异常时保留占位
        }
        return rows;
    }

    /** 上金所收盘价：如 ["Au99.99 797.51 (2026-12-14)", "Ag(T+D) 10.18 (2026-12-14)"]。 */
    static List<String> marketParts(JSONObject data) {
        List<String> parts = new ArrayList<>();
        if (data == null) {
            return parts;
        }
        try {
            JSONArray market = data.getJSONArray("market");
            for (int i = 0; i < market.length(); i++) {
                JSONObject item = market.getJSONObject(i);
                if (item.isNull("price")) {
                    continue;
                }
                String name = item.getString("name").replace("上金所 ", "");
                parts.add(name + " " + String.format(Locale.CHINA, "%.2f", item.getDouble("price"))
                        + " (" + item.getString("date") + ")");
            }
        } catch (Exception ignored) {
            // 结构异常时忽略
        }
        return parts;
    }

    static String join(List<String> parts, String sep) {
        StringBuilder sb = new StringBuilder();
        for (String part : parts) {
            if (sb.length() > 0) {
                sb.append(sep);
            }
            sb.append(part);
        }
        return sb.toString();
    }

    /** 去掉多余的 ".00"，让 1×1 / 2×2 的小卡片更紧凑。 */
    static String priceText(double value) {
        if (Math.abs(value - Math.rint(value)) < 0.005) {
            return String.format(Locale.CHINA, "%.0f", value);
        }
        return String.format(Locale.CHINA, "%.2f", value);
    }
}
