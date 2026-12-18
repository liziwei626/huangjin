package com.liziwei.goldmonitor;

import android.content.Context;
import android.graphics.Color;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.util.List;

/** 2×2 方格卡片：五家品牌价格 + 涨跌幅 + 上金所金价。 */
public class GoldWidget2x2Provider extends GoldWidgetProvider {

    @Override
    protected int layoutId() {
        return R.layout.widget_gold_2x2;
    }

    @Override
    protected void bind(Context context, RemoteViews views, JSONObject data, String error) {
        boolean loading = data == null && error == null;
        views.setTextViewText(R.id.updated, statusText(error, loading, data));
        bindBrandRows(views, brandRows(data, false), false);
        List<String> parts = marketParts(data);
        if (parts.isEmpty()) {
            views.setViewVisibility(R.id.market, View.GONE);
        } else {
            views.setViewVisibility(R.id.market, View.VISIBLE);
            views.setTextViewText(R.id.market, "上金所 " + parts.get(0));
            views.setTextColor(R.id.market, Color.parseColor("#B7AA96"));
        }
    }
}
