package com.liziwei.goldmonitor;

import android.content.Context;
import android.widget.RemoteViews;

import org.json.JSONObject;

/** 1×1 小方卡：周大福金价 + 涨跌幅。空间有限无刷新按钮，点按卡片打开应用。 */
public class GoldWidget1x1Provider extends GoldWidgetProvider {

    @Override
    protected int layoutId() {
        return R.layout.widget_gold_1x1;
    }

    @Override
    protected boolean hasRefreshButton() {
        return false;
    }

    @Override
    protected void bind(Context context, RemoteViews views, JSONObject data, String error) {
        String[] row = brandRows(data, false)[0];
        views.setTextViewText(R.id.b1name, row[0]);
        views.setTextViewText(R.id.b1price, row[1]);
        views.setTextViewText(R.id.b1chg, row[2]);
        views.setTextColor(R.id.b1chg, changeColor(row[2]));
    }
}
