package com.liziwei.goldmonitor;

import android.graphics.Color;
import android.os.Bundle;
import android.view.Gravity;
import android.view.LayoutInflater;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.appcompat.app.AppCompatActivity;
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout;

import com.google.android.material.chip.Chip;
import com.google.android.material.chip.ChipGroup;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;

/** 原生主界面：当日报价卡片、上金所参考、近 30 天自绘走势（可切品牌）。 */
public class MainActivity extends AppCompatActivity {

    private SwipeRefreshLayout swipe;
    private TextView updated;
    private LinearLayout brandContainer;
    private ChipGroup chipGroup;
    private LineChartView chart;
    private LineChartView chartSilver;

    private PricesRepository.PricesData data;
    private int selectedBrandIndex = 0;
    private final List<TextView[]> brandRows = new ArrayList<>();

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        swipe = findViewById(R.id.swipe);
        updated = findViewById(R.id.updated);
        brandContainer = findViewById(R.id.brand_container);
        chipGroup = findViewById(R.id.chip_group);
        chart = findViewById(R.id.chart);
        chartSilver = findViewById(R.id.chart_silver);

        swipe.setOnRefreshListener(this::load);
        chipGroup.setOnCheckedStateChangeListener((group, checkedIds) -> {
            if (!checkedIds.isEmpty()) {
                int index = checkedIds.get(0) - 1000;
                if (index >= 0 && index < 5) {
                    selectedBrandIndex = index;
                    renderTrend();
                }
            }
        });
        buildBrandRows();
        findViewById(R.id.open_settings).setOnClickListener(v ->
                startActivity(new android.content.Intent(this, SettingsActivity.class)));
        load();
        // 打开应用时立即刷新桌面卡片（覆盖安装后系统可能延迟触发 onUpdate，导致卡片暂无数据）
        WidgetRefresher.refreshAsync(this);
        NotificationHelper.schedule(this);
        requestNotificationPermission();
        if (getSharedPreferences(SettingsActivity.PREFS, MODE_PRIVATE)
                .getBoolean(SettingsActivity.KEY_AUTO_CHECK, true)) {
            Updater.checkUpdate(this, true, (newVersion, apkUrl, error) -> {
                if (newVersion != null) {
                    showUpdateDialog(newVersion, apkUrl);
                }
            });
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        Updater.onResume(this);
    }

    /** Android 13+ 通知需要运行时授权；拒绝时每日通知将静默失败。 */
    private void requestNotificationPermission() {
        if (android.os.Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)
                != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, 101);
        }
    }

    private void showUpdateDialog(String newVersion, String apkUrl) {
        new com.google.android.material.dialog.MaterialAlertDialogBuilder(this)
                .setTitle("发现新版本 v" + newVersion)
                .setMessage("覆盖安装不会丢失小组件和数据。")
                .setPositiveButton("立即更新", (d, w) -> Updater.download(this, apkUrl))
                .setNegativeButton("暂不", null)
                .show();
    }

    private void buildBrandRows() {
        LayoutInflater inflater = LayoutInflater.from(this);
        for (int i = 0; i < 5; i++) {
            View row = inflater.inflate(R.layout.item_brand, brandContainer, false);
            TextView name = row.findViewById(R.id.brand_name);
            name.setText("—");
            brandContainer.addView(row);
            brandRows.add(new TextView[]{name,
                    row.findViewById(R.id.brand_date),
                    row.findViewById(R.id.brand_change),
                    row.findViewById(R.id.brand_price)});
        }
    }

    private void load() {
        swipe.setRefreshing(true);
        PricesRepository.load(this, (data, error) -> runOnUiThread(() -> {
            swipe.setRefreshing(false);
            if (data == null) {
                SimpleDateFormat fmt = new SimpleDateFormat("HH:mm", Locale.getDefault());
                updated.setText(fmt.format(new Date()) + " 更新失败，请检查网络");
                return;
            }
            this.data = data;
            renderAll();
            // 数据日期提示：源站当天未更新时显著标注，避免误把昨日价格当作当天价
            try {
                String latestDate = null;
                for (PricesRepository.BrandPrice b : data.brands) {
                    if (b.date != null && (latestDate == null || b.date.compareTo(latestDate) > 0)) {
                        latestDate = b.date;
                    }
                }
                String today = new SimpleDateFormat("yyyy-MM-dd", Locale.CHINA).format(new Date());
                if (latestDate != null && !today.equals(latestDate)) {
                    updated.setText("数据日期 " + latestDate.substring(5) + " · 今日未更新 · 下拉刷新");
                    updated.setTextColor(Color.parseColor("#B7791F"));
                } else {
                    updated.setTextColor(Color.parseColor("#8A8A8A"));
                }
            } catch (Exception ignored) {
            }
            // 当天报价已出且尚未推送时补发每日金价通知（覆盖定时任务被 ROM 拦截或 Actions 延迟的场景）
            try {
                PriceNotifyWorker.notifyDailyIfDue(this, data);
            } catch (Exception ignored) {
            }
        }));
    }

    private void renderAll() {
        SimpleDateFormat fmt = new SimpleDateFormat("MM-dd HH:mm", Locale.getDefault());
        try {
            Date t = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm", Locale.CHINA)
                    .parse(data.generatedAt);
            updated.setText("数据更新 " + fmt.format(t) + " · 下拉或等待自动刷新");
        } catch (Exception e) {
            updated.setText("数据更新 " + data.generatedAt);
        }

        renderMarket(0, findViewById(R.id.market1_name), findViewById(R.id.market1_price),
                findViewById(R.id.market1_date));
        renderMarket(1, findViewById(R.id.market2_name), findViewById(R.id.market2_price),
                findViewById(R.id.market2_date));

        for (int i = 0; i < brandRows.size(); i++) {
            PricesRepository.BrandPrice row = i < data.brands.size() ? data.brands.get(i) : null;
            TextView[] views = brandRows.get(i);
            if (row == null || row.price == null) {
                views[0].setText(row != null ? row.brand : "—");
                views[1].setText("");
                views[2].setText("");
                views[3].setText("获取失败");
                views[3].setTextColor(Color.parseColor("#8A8A8A"));
                continue;
            }
            views[0].setText(row.brand);
            views[1].setText(row.date == null ? "" : row.date);
            views[3].setText(String.format(Locale.CHINA, "%.2f", row.price));
            views[3].setTextColor(Color.parseColor("#25261F"));
            TextView change = views[2];
            if (row.change == null) {
                change.setText("");
            } else {
                double pct = Double.parseDouble(row.change.replace("%", "").replace("+", "")) / 100.0;
                boolean up = pct > 0;
                change.setText((up ? "▲" : pct < 0 ? "▼" : "—") + String.format(Locale.CHINA, "%.2f%%", Math.abs(pct) * 100));
                change.setTextColor(Color.parseColor(pct > 0 ? "#D93025" : pct < 0 ? "#1E8E3E" : "#5D6255"));
            }
        }

        buildChips();
        renderTrend();
        renderSilver();
    }

    private void renderMarket(int index, TextView name, TextView price, TextView date) {
        if (index < data.markets.size() && data.markets.get(index).price != null) {
            PricesRepository.BrandPrice m = data.markets.get(index);
            name.setText(m.brand);
            price.setText(String.format(Locale.CHINA, "%.2f", m.price));
            date.setText("交易日 " + m.date);
        } else {
            name.setText(index == 0 ? "上金所 Au99.99" : "上金所 Ag(T+D)");
            price.setText("—");
            date.setText("暂无数据");
        }
    }

    private void buildChips() {
        chipGroup.removeAllViews();
        List<PricesRepository.Series> series = data.goldSeries;
        for (int i = 0; i < series.size(); i++) {
            PricesRepository.Series s = series.get(i);
            if (s.dashed) {
                continue; // Au99.99 作为参照线，不设选项
            }
            Chip chip = new Chip(this);
            chip.setId(1000 + i);
            chip.setText(s.name);
            chip.setCheckable(true);
            chip.setChecked(i == selectedBrandIndex);
            chip.setTextColor(Color.parseColor("#25261F"));
            chipGroup.addView(chip);
        }
    }

    private void renderTrend() {
        List<LineChartView.Line> lines = new ArrayList<>();
        if (selectedBrandIndex < data.goldSeries.size()) {
            lines.add(new LineChartView.Line(data.goldSeries.get(selectedBrandIndex).points, false,
                    Color.parseColor("#755019")));
        }
        for (PricesRepository.Series s : data.goldSeries) {
            if (s.dashed) {
                lines.add(new LineChartView.Line(s.points, true, Color.parseColor("#8A8A8A")));
            }
        }
        chart.setLines(lines, "暂无历史数据");
    }

    private void renderSilver() {
        List<LineChartView.Line> lines = new ArrayList<>();
        for (PricesRepository.Series s : data.silverSeries) {
            lines.add(new LineChartView.Line(s.points, s.dashed, Color.parseColor("#5D7A8C")));
        }
        chartSilver.setLines(lines, "暂无白银数据");
    }
}
