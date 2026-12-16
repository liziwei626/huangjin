package com.liziwei.goldmonitor;

import android.content.Context;
import android.content.SharedPreferences;

/** 小组件缓存：保存最近一次成功获取的 prices.json 原文。 */
public final class PricesStore {

    private static final String PREFS = "prices";
    private static final String KEY_JSON = "json";

    private PricesStore() {
    }

    public static void save(Context context, String json) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .edit().putString(KEY_JSON, json).apply();
    }

    public static String load(Context context) {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .getString(KEY_JSON, null);
    }
}
