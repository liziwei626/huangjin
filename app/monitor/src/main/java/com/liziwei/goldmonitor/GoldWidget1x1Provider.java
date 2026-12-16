package com.liziwei.goldmonitor;

import android.content.Context;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

/** 1×1 小方卡：显示周大福黄金零售价。 */
public class GoldWidget1x1Provider extends GoldWidgetProvider {

    @Override
    protected int layoutId() {
        return R.layout.widget_gold_1x1;
    }

    @Override
    protected void bind(Context context, RemoteViews views, JSONObject data, String error) {
        String name = "周大福";
        String price = "—";
        if (data != null) {
            JSONArray gold = data.optJSONArray("gold");
            if (gold != null && gold.length() > 0) {
                JSONObject item = gold.optJSONObject(0);
                if (item != null) {
                    name = item.optString("brand", name);
                    if (!item.isNull("price")) {
                        price = priceText(item.optDouble("price"));
                    }
                }
            }
        }
        views.setTextViewText(R.id.b1name, name);
        views.setTextViewText(R.id.b1price, price);
    }
}
