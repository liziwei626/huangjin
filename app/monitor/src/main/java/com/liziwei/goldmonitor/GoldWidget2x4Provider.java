package com.liziwei.goldmonitor;

import android.content.Context;
import android.graphics.Color;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.util.List;

/** 2×4 竖长卡片：五家品牌价格 + 涨跌幅 + 上金所参考。 */
public class GoldWidget2x4Provider extends GoldWidgetProvider {

    @Override
    protected int layoutId() {
        return R.layout.widget_gold_2x4;
    }

    @Override
    protected void bind(Context context, RemoteViews views, JSONObject data, String error) {
        boolean loading = data == null && error == null;
        views.setTextViewText(R.id.updated, statusText(error, loading, data));
        bindBrandRows(views, brandRows(data, false), false);
        List<String> parts = marketParts(data);
        if (parts.isEmpty()) {
            views.setTextViewText(R.id.market, "上金所大盘暂无数据");
            views.setTextColor(R.id.market, Color.parseColor("#A89C89"));
        } else {
            views.setTextViewText(R.id.market, join(parts, "\n"));
            views.setTextColor(R.id.market, Color.parseColor("#B7AA96"));
        }
    }
}
