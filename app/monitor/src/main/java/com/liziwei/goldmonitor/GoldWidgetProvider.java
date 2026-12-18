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
 * 深色主题：涨红跌绿、点按卡片打开应用、右上角 ↻ 立即刷新。
 */
public class GoldWidgetProvider extends AppWidgetProvider {

    public static final String ACTION_REFRESH = "com.liziwei.goldmonitor.REFRESH";
    public static final String DATA_URL = "https://liziwei626.github.io/huangjin/prices.json";

    static final int[] NAME_IDS = {R.id.b1name, R.id.b2name, R.id.b3name, R.id.b4name, R.id.b5name};
    static final int[] CHG_IDS = {R.id.b1chg, R.id.b2chg, R.id.b3chg, R.id.b4chg, R.id.b5chg};
    static final int[] PRICE_IDS = {R.id.b1price, R.id.b2price, R.id.b3price, R.id.b4price, R.id.b5price};
    /** 仅 4×4 布局包含日期行。 */
    static final int[] DATE_IDS = {R.id.b1date, R.id.b2date, R.id.b3date, R.id.b4date, R.id.b5date};

    protected int layoutId() {
        return R.layout.widget_gold;
    }

    /** 1×1 空间有限不放刷新按钮，其余尺寸右上角 ↻ 立即刷新。 */
    protected boolean hasRefreshButton() {
        return true;
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        String cached = PricesStore.load(context);
        for (int id : ids) {
            try {
                manager.updateAppWidget(id, buildViews(context, cached, null));
            } catch (Exception ignored) {
                // 单个实例绑定异常不影响其他实例
            }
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
        try {
            bind(context, views, data, error);
        } catch (Exception ignored) {
            // 绑定异常时保留布局默认文本，避免桌面显示「载入出现问题」
        }
        // 点按卡片打开应用
        Intent open = new Intent(context, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        views.setOnClickPendingIntent(R.id.widget_root,
                PendingIntent.getActivity(context, 11, open,
                        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        // ↻ 立即刷新
        if (hasRefreshButton()) {
            Intent refresh = new Intent(context, getClass());
            refresh.setAction(ACTION_REFRESH);
            views.setOnClickPendingIntent(R.id.refresh,
                    PendingIntent.getBroadcast(context, 12, refresh,
                            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        }
        return views;
    }

    /** 4×4 布局绑定：五品牌（品牌+报价日期 | 价格+涨跌幅）+ 大盘。 */
    protected void bind(Context context, RemoteViews views, JSONObject data, String error) {
        views.setTextViewText(R.id.updated, statusText(error, data == null && error == null, data));
        bindBrandRows(views, brandRows(data, true), true);
        List<String> parts = marketParts(data);
        if (parts.isEmpty()) {
            views.setTextViewText(R.id.market, "上金所大盘暂无数据");
            views.setTextColor(R.id.market, Color.parseColor("#A89C89"));
        } else {
            views.setTextViewText(R.id.market, "上金所昨收\n" + join(parts, "\n"));
            views.setTextColor(R.id.market, Color.parseColor("#B7AA96"));
        }
    }

    /** 统一绑定五行品牌报价；includeDate 时同步填写报价日期行（仅 4×4 布局）。 */
    protected static void bindBrandRows(RemoteViews views, String[][] rows, boolean includeDate) {
        for (int i = 0; i < rows.length; i++) {
            views.setTextViewText(NAME_IDS[i], rows[i][0]);
            views.setTextViewText(PRICE_IDS[i], rows[i][1]);
            views.setTextViewText(CHG_IDS[i], rows[i][2]);
            views.setTextColor(CHG_IDS[i], changeColor(rows[i][2]));
            if (includeDate) {
                views.setTextViewText(DATE_IDS[i], rows[i][3]);
            }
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

    /** 数据里最新报价日期（yyyy-MM-dd）；无数据返回 null。 */
    static String latestDataDate(JSONObject data) {
        if (data == null) {
            return null;
        }
        try {
            JSONArray gold = data.getJSONArray("gold");
            String latest = null;
            for (int i = 0; i < gold.length(); i++) {
                String date = gold.getJSONObject(i).isNull("date") ? null : gold.getJSONObject(i).getString("date");
                if (date != null && (latest == null || date.compareTo(latest) > 0)) {
                    latest = date;
                }
            }
            return latest;
        } catch (Exception ignored) {
            return null;
        }
    }

    /**
     * 卡片状态行：更新时间 + 数据日期提示。源站当天未更新（如采集延迟）时，
     * 显著标注「数据MM-dd · 今日未更新」，避免把昨天的价格误当作当天价。
     */
    static String statusText(String error, boolean loading, JSONObject data) {
        String subtitle = timeText(error, loading);
        if (loading) {
            return subtitle;
        }
        String latest = latestDataDate(data);
        String today = new SimpleDateFormat("yyyy-MM-dd", Locale.CHINA).format(new Date());
        if (latest != null && !today.equals(latest)) {
            subtitle = "数据" + latest.substring(5) + " · 今日未更新 · " + subtitle;
        }
        return subtitle;
    }

    /** 五家品牌报价：rows[i] = {品牌名, 价格文本, 涨跌幅文本, 报价日期(MM-DD)}。 */
    static String[][] brandRows(JSONObject data, boolean withDate) {
        String[][] rows = {
                {"周大福", "—", "", ""}, {"老凤祥", "—", "", ""}, {"中国黄金", "—", "", ""},
                {"周生生", "—", "", ""}, {"六福珠宝", "—", "", ""},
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
                rows[i][1] = withDate
                        ? String.format(Locale.CHINA, "%.2f", item.getDouble("price"))
                        : priceText(item.getDouble("price"));
                String date = item.isNull("date") ? "" : item.optString("date");
                if (withDate && date.length() >= 5) {
                    rows[i][3] = date.substring(5) + " 报价";
                }
                rows[i][2] = changeText(item.optString("change", ""));
            }
        } catch (Exception ignored) {
            // 结构异常时保留占位
        }
        return rows;
    }

    /** 涨跌幅文本：原样显示（如 +0.35%），无数据返回空串。 */
    static String changeText(String change) {
        return change == null ? "" : change.trim();
    }

    /** 涨跌幅颜色：涨红、跌绿、无数据灰。 */
    static int changeColor(String change) {
        if (change == null || change.isEmpty()) {
            return Color.parseColor("#A89C89");
        }
        if (change.startsWith("+")) {
            return Color.parseColor("#FF8A73");
        }
        if (change.startsWith("-")) {
            return Color.parseColor("#7DD3A0");
        }
        return Color.parseColor("#A89C89");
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
                String date = item.getString("date");
                parts.add(name + " " + String.format(Locale.CHINA, "%.2f", item.getDouble("price"))
                        + " (" + (date.length() >= 5 ? date.substring(5) : date) + ")");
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

    /** 去掉多余的 ".00"，让小卡片更紧凑。 */
    static String priceText(double value) {
        if (Math.abs(value - Math.rint(value)) < 0.005) {
            return String.format(Locale.CHINA, "%.0f", value);
        }
        return String.format(Locale.CHINA, "%.2f", value);
    }
}
