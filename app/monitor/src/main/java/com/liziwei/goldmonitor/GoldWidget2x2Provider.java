package com.liziwei.goldmonitor;

import android.content.Context;
import android.widget.RemoteViews;

import org.json.JSONObject;

/** 2×2 方格卡片：五家品牌价格 + 涨跌幅。 */
public class GoldWidget2x2Provider extends GoldWidgetProvider {

    @Override
    protected int layoutId() {
        return R.layout.widget_gold_2x2;
    }

    @Override
    protected void bind(Context context, RemoteViews views, JSONObject data, String error) {
        boolean loading = data == null && error == null;
        views.setTextViewText(R.id.updated, timeText(error, loading));
        bindBrandRows(views, brandRows(data, false), false);
    }
}
