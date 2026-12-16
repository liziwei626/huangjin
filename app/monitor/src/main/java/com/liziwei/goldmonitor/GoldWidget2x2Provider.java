package com.liziwei.goldmonitor;

import android.content.Context;
import android.widget.RemoteViews;

import org.json.JSONObject;

/** 2×2 方格卡片：五家品牌精简价格列表。 */
public class GoldWidget2x2Provider extends GoldWidgetProvider {

    @Override
    protected int layoutId() {
        return R.layout.widget_gold_2x2;
    }

    @Override
    protected void bind(Context context, RemoteViews views, JSONObject data, String error) {
        boolean loading = data == null && error == null;
        views.setTextViewText(R.id.updated, timeText(error, loading));
        String[][] rows = brandRows(data, false);
        int[] nameIds = {R.id.b1name, R.id.b2name, R.id.b3name, R.id.b4name, R.id.b5name};
        int[] priceIds = {R.id.b1price, R.id.b2price, R.id.b3price, R.id.b4price, R.id.b5price};
        for (int i = 0; i < rows.length; i++) {
            views.setTextViewText(nameIds[i], rows[i][0]);
            views.setTextViewText(priceIds[i], rows[i][1]);
        }
    }
}
