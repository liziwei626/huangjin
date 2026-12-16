package com.liziwei.goldmonitor;

import android.content.SharedPreferences;
import android.os.Bundle;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

import com.google.android.material.dialog.MaterialAlertDialogBuilder;
import com.google.android.material.switchmaterial.SwitchMaterial;

/** 设置中心：版本信息、手动检查更新、自动更新开关、小组件使用说明。 */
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

        findViewById(R.id.pin_widget).setOnClickListener(v -> {
            if (!WidgetHelper.pin(this)) {
                new MaterialAlertDialogBuilder(this)
                        .setTitle(R.string.pin_unsupported_title)
                        .setMessage(R.string.pin_unsupported_message)
                        .setPositiveButton("知道了", null)
                        .show();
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
    }

    @Override
    protected void onResume() {
        super.onResume();
        Updater.onResume(this);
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
