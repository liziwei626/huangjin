package com.liziwei.goldmonitor;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * 金银价格桌面小组件：从 GitHub Pages 的 prices.json 拉取数据，
 * 展示五家品牌当日零售价与上金所参考价；点击组件立即刷新。
 */
public class GoldWidgetProvider extends AppWidgetProvider {

    public static final String ACTION_REFRESH = "com.liziwei.goldmonitor.REFRESH";
    public static final String DATA_URL = "https://liziwei626.github.io/huangjin/prices.json";

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        render(context, manager, ids, PricesStore.load(context), null);
        refresh(context, manager, ids);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (ACTION_REFRESH.equals(intent.getAction())) {
            AppWidgetManager manager = AppWidgetManager.getInstance(context);
            int[] ids = manager.getAppWidgetIds(new ComponentName(context, GoldWidgetProvider.class));
            refresh(context, manager, ids);
        }
    }

    private void refresh(final Context context, final AppWidgetManager manager, final int[] ids) {
        final PendingResult result = goAsync();
        new Thread(() -> {
            String error = null;
            try {
                String json = PricesFetcher.fetch(DATA_URL);
                PricesStore.save(context, json);
                render(context, manager, ids, json, null);
            } catch (Exception e) {
                error = "更新失败，显示缓存";
                render(context, manager, ids, PricesStore.load(context), error);
            } finally {
                result.finish();
            }
        }, "gold-widget-refresh").start();
    }

    private void render(Context context, AppWidgetManager manager, int[] ids,
                        String json, String error) {
        for (int id : ids) {
            manager.updateAppWidget(id, buildViews(context, json, error));
        }
    }

    private RemoteViews buildViews(Context context, String json, String error) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_gold);
        SimpleDateFormat timeFormat = new SimpleDateFormat("HH:mm", Locale.getDefault());
        String subtitle = "更新 " + timeFormat.format(new Date());
        if (error != null) {
            subtitle += " · " + error;
        }
        views.setTextViewText(R.id.updated, subtitle);

        String[][] rows = {{"—", "—"}, {"—", "—"}, {"—", "—"}, {"—", "—"}, {"—", "—"}};
        String marketText = "大盘暂无数据";
        String marketColor = "#8A8A8A";

        if (json != null) {
            try {
                JSONObject data = new JSONObject(json);
                JSONArray gold = data.getJSONArray("gold");
                for (int i = 0; i < Math.min(gold.length(), rows.length); i++) {
                    JSONObject item = gold.getJSONObject(i);
                    String price = item.isNull("price") ? "获取失败" : String.format(Locale.CHINA, "%.2f", item.getDouble("price"));
                    String date = item.isNull("date") ? "" : item.getString("date");
                    rows[i][0] = item.getString("brand");
                    rows[i][1] = price;
                    if (!date.isEmpty()) {
                        rows[i][1] += " (" + date.substring(5) + ")";
                    }
                }
                JSONArray market = data.getJSONArray("market");
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < market.length(); i++) {
                    JSONObject item = market.getJSONObject(i);
                    if (item.isNull("price")) {
                        continue;
                    }
                    if (sb.length() > 0) {
                        sb.append("  ·  ");
                    }
                    sb.append(item.getString("name")).append(' ')
                      .append(String.format(Locale.CHINA, "%.2f", item.getDouble("price")))
                      .append(" (").append(item.getString("date")).append(')');
                }
                if (sb.length() > 0) {
                    marketText = sb.toString();
                    marketColor = "#5D6255";
                }
            } catch (Exception ignored) {
                // 数据异常时保留占位内容
            }
        } else if (error == null) {
            subtitle = "正在获取数据…";
            views.setTextViewText(R.id.updated, subtitle);
        }

        int[] nameIds = {R.id.b1name, R.id.b2name, R.id.b3name, R.id.b4name, R.id.b5name};
        int[] priceIds = {R.id.b1price, R.id.b2price, R.id.b3price, R.id.b4price, R.id.b5price};
        for (int i = 0; i < rows.length; i++) {
            views.setTextViewText(nameIds[i], rows[i][0]);
            views.setTextViewText(priceIds[i], rows[i][1]);
        }
        views.setTextViewText(R.id.market, marketText);
        views.setTextColor(R.id.market, Color.parseColor(marketColor));

        Intent refresh = new Intent(context, GoldWidgetProvider.class);
        refresh.setAction(ACTION_REFRESH);
        PendingIntent pending = PendingIntent.getBroadcast(context, 0, refresh,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        views.setOnClickPendingIntent(R.id.widget_root, pending);
        return views;
    }
}
