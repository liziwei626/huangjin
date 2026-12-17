package com.liziwei.goldmonitor;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProviderInfo;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.widget.TextView;

import androidx.appcompat.app.AppCompatActivity;

import com.google.android.material.button.MaterialButton;

/** 卡片尺寸选择页：选择 1×1 / 2×2 / 2×4 / 4×4 后请求系统固定卡片，并给出卡片库手动添加指引。 */
public class PinWidgetActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_pin_widget);

        renderDiag();

        String[] sizes = {"1×1", "2×2", "2×4", "4×4"};
        Class<?>[] providers = {
                GoldWidget1x1Provider.class,
                GoldWidget2x2Provider.class,
                GoldWidget2x4Provider.class,
                GoldWidgetProvider.class,
        };
        int[] buttonIds = {R.id.pin_1x1, R.id.pin_2x2, R.id.pin_2x4, R.id.pin_4x4};
        final TextView status = findViewById(R.id.pin_status);

        for (int i = 0; i < buttonIds.length; i++) {
            final String size = sizes[i];
            final Class<?> provider = providers[i];
            MaterialButton button = findViewById(buttonIds[i]);
            button.setOnClickListener(v -> {
                boolean ok = WidgetHelper.pin(this, provider);
                status.setText(getString(ok ? R.string.pin_status_ok : R.string.pin_status_unsupported, size));
                status.setVisibility(View.VISIBLE);
            });
        }
    }

    /** 读取系统实际注册的本应用卡片数量与桌面直加支持情况，帮助定位「卡片库里找不到」。 */
    private void renderDiag() {
        AppWidgetManager manager = AppWidgetManager.getInstance(this);
        int registered = 0;
        for (AppWidgetProviderInfo info : manager.getInstalledProvidersForProfile()) {
            if (getPackageName().equals(info.provider.getPackageName())) {
                registered++;
            }
        }
        boolean pinSupported = manager.isRequestPinAppWidgetSupported();
        TextView diag = findViewById(R.id.diag_text);
        diag.setText(getString(R.string.diag_registered, registered) + "\n"
                + getString(pinSupported ? R.string.diag_pin_ok : R.string.diag_pin_no));
        if (registered == 0) {
            diag.append("\n\n" + getString(R.string.diag_zero_hint));
            diag.setTextColor(Color.parseColor("#D93025"));
        }
    }
}
