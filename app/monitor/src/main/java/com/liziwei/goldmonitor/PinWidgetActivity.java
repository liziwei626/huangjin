package com.liziwei.goldmonitor;

import android.app.Activity;
import android.os.Bundle;
import android.widget.Toast;

/** 长按应用图标 → 「添加桌面卡片」快捷方式入口。 */
public class PinWidgetActivity extends Activity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        boolean ok = WidgetHelper.pin(this);
        if (!ok) {
            Toast.makeText(this, R.string.pin_unsupported_toast, Toast.LENGTH_LONG).show();
        }
        finish();
    }
}
