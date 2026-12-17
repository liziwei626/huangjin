package com.liziwei.goldmonitor;

import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.provider.Settings;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

import com.google.android.material.dialog.MaterialAlertDialogBuilder;
import com.google.android.material.switchmaterial.SwitchMaterial;

/** 设置中心：版本信息、手动检查更新、自动更新开关、通知自检、小组件使用说明。 */
public class SettingsActivity extends AppCompatActivity {

    public static final String PREFS = "settings";
    public static final String KEY_AUTO_CHECK = "auto_check";
    public static final String KEY_DAILY_NOTIFY = "daily_notify";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_settings);

        TextView currentVersion = findViewById(R.id.current_version);
        currentVersion.setText(getString(R.string.version_label, BuildConfig.VERSION_NAME));

        SharedPreferences prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        SwitchMaterial autoCheck = findViewById(R.id.auto_check);
        autoCheck.setChecked(prefs.getBoolean(KEY_AUTO_CHECK, true));
        autoCheck.setOnCheckedChangeListener((button, checked) ->
                prefs.edit().putBoolean(KEY_AUTO_CHECK, checked).apply());

        SwitchMaterial dailyNotify = findViewById(R.id.daily_notify);
        dailyNotify.setChecked(prefs.getBoolean(KEY_DAILY_NOTIFY, true));
        dailyNotify.setOnCheckedChangeListener((button, checked) -> {
            prefs.edit().putBoolean(KEY_DAILY_NOTIFY, checked).apply();
            NotificationHelper.schedule(this);
        });

        findViewById(R.id.pin_widget).setOnClickListener(v ->
                startActivity(new Intent(this, PinWidgetActivity.class)));

        findViewById(R.id.notify_test).setOnClickListener(v -> {
            if (!NotificationHelper.canNotify(this)) {
                Toast.makeText(this, R.string.notify_test_blocked, Toast.LENGTH_LONG).show();
                return;
            }
            NotificationHelper.show(this, "通知测试",
                    "收到这条说明通知通道正常，每天上午 9:40 左右会推送当日金价。");
            Toast.makeText(this, R.string.notify_test_sent, Toast.LENGTH_SHORT).show();
        });

        findViewById(R.id.notify_open).setOnClickListener(v -> {
            try {
                if (Build.VERSION.SDK_INT >= 26) {
                    Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                    i.putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
                    startActivity(i);
                } else {
                    startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                            Uri.fromParts("package", getPackageName(), null)));
                }
            } catch (Exception ignored) {
                Toast.makeText(this, "打开设置失败，请手动到系统设置开启通知", Toast.LENGTH_SHORT).show();
            }
        });

        findViewById(R.id.notify_battery).setOnClickListener(v -> {
            if (Build.VERSION.SDK_INT < 23) {
                return;
            }
            PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
            if (pm.isIgnoringBatteryOptimizations(getPackageName())) {
                Toast.makeText(this, R.string.battery_already, Toast.LENGTH_SHORT).show();
                return;
            }
            try {
                startActivity(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                        Uri.parse("package:" + getPackageName())));
            } catch (Exception ignored) {
                Toast.makeText(this, "打开失败，请到系统设置 → 电池 → 允许本应用后台运行", Toast.LENGTH_LONG).show();
            }
        });

        findViewById(R.id.check_update_row).setOnClickListener(v -> {
            Toast.makeText(this, R.string.checking, Toast.LENGTH_SHORT).show();
            Updater.checkUpdate(this, false, (newVersion, apkUrl, error) -> {
                if (newVersion != null) {
                    showUpdateDialog(newVersion, apkUrl);
                } else if (error != null) {
                    Toast.makeText(this, "检查更新失败，请检查网络", Toast.LENGTH_SHORT).show();
                } else {
                    Toast.makeText(this, getString(R.string.already_latest, BuildConfig.VERSION_NAME),
                            Toast.LENGTH_SHORT).show();
                }
            });
        });

        renderNotifyStatus();
    }

    @Override
    protected void onResume() {
        super.onResume();
        Updater.onResume(this);
        renderNotifyStatus();
    }

    /** 显示通知权限与电池优化状态，便于排查「收不到通知」。 */
    private void renderNotifyStatus() {
        boolean notifyOn = NotificationHelper.canNotify(this);
        boolean batteryOk = true;
        if (Build.VERSION.SDK_INT >= 23) {
            PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
            batteryOk = pm.isIgnoringBatteryOptimizations(getPackageName());
        }
        TextView status = findViewById(R.id.notify_status);
        status.setText(getString(R.string.notify_status_line,
                getString(notifyOn ? R.string.notify_on : R.string.notify_off),
                getString(batteryOk ? R.string.battery_ok : R.string.battery_off)));
        status.setTextColor(Color.parseColor(notifyOn ? "#1E8E3E" : "#D93025"));
    }

    private void showUpdateDialog(String newVersion, String apkUrl) {
        new MaterialAlertDialogBuilder(this)
                .setTitle("发现新版本 v" + newVersion)
                .setMessage("覆盖安装不会丢失小组件和数据。")
                .setPositiveButton("立即更新", (d, w) -> Updater.download(this, apkUrl))
                .setNegativeButton("暂不", null)
                .show();
    }
}
