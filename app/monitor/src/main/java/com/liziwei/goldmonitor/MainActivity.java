package com.liziwei.goldmonitor;

import android.app.Activity;
import android.os.Bundle;
import android.view.Menu;
import android.view.MenuItem;
import android.webkit.WebSettings;
import android.webkit.WebView;

/** 主界面：直接展示网页端日报，同时预取 prices.json 供小组件缓存。 */
public class MainActivity extends Activity {

    public static final String SITE_URL = "https://liziwei626.github.io/huangjin/";
    public static final String DATA_URL = "https://liziwei626.github.io/huangjin/prices.json";

    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        setContentView(webView);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        webView.setWebViewClient(new android.webkit.WebViewClient());
        webView.loadUrl(SITE_URL);
        prefetch();
    }

    private void prefetch() {
        new Thread(() -> {
            try {
                PricesStore.save(this, PricesFetcher.fetch(DATA_URL));
            } catch (Exception ignored) {
                // 小组件稍后会自行重试
            }
        }, "gold-prefetch").start();
    }

    @Override
    public boolean onCreateOptionsMenu(Menu menu) {
        menu.add(Menu.NONE, 1, Menu.NONE, R.string.refresh).setShowAsAction(MenuItem.SHOW_AS_ACTION_ALWAYS);
        return true;
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        if (item.getItemId() == 1) {
            webView.reload();
            prefetch();
            return true;
        }
        return super.onOptionsItemSelected(item);
    }

    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
