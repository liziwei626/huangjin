package com.liziwei.goldmonitor;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.DashPathEffect;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Shader;
import android.util.AttributeSet;
import android.view.MotionEvent;
import android.view.View;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/** 零依赖自绘折线图：支持多系列、虚线参照、渐变填充与触点查看。 */
public class LineChartView extends View {

    private static final int COLOR_MAIN = 0xFF755019;
    private static final int COLOR_REF = 0xFF8A8A8A;
    private static final int COLOR_GRID = 0x33DED9CB;
    private static final int COLOR_TEXT = 0xFF5D6255;
    private static final int COLOR_FILL_TOP = 0x2E755019;
    private static final int COLOR_FILL_BOTTOM = 0x00755019;
    private static final int COLOR_HIGHLIGHT = 0xFFD93025;

    public static final class Line {
        public final List<PricesRepository.Point> points;
        public final boolean dashed;
        public final int color;

        public Line(List<PricesRepository.Point> points, boolean dashed, int color) {
            this.points = points;
            this.dashed = dashed;
            this.color = color;
        }
    }

    private final Paint linePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint gridPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint textPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint dotPaint = new Paint(Paint.ANTI_ALIAS_FLAG);

    private final List<Line> lines = new ArrayList<>();
    private long minDay;
    private long maxDay;
    private boolean hasSpan;
    private int highlightIndex = -1;   // 触摸选中的主系列点索引
    private List<PricesRepository.Point> mainPoints;
    private String emptyText = "暂无数据";

    public LineChartView(Context context, AttributeSet attrs) {
        super(context, attrs);
        gridPaint.setStyle(Paint.Style.STROKE);
        gridPaint.setStrokeWidth(dp(1));
        gridPaint.setColor(COLOR_GRID);
        textPaint.setColor(COLOR_TEXT);
        textPaint.setTextSize(sp(11));
        dotPaint.setStyle(Paint.Style.FILL);
    }

    public void setLines(List<Line> newLines, String emptyHint) {
        lines.clear();
        lines.addAll(newLines);
        emptyText = emptyHint == null ? "暂无数据" : emptyHint;
        mainPoints = null;
        highlightIndex = -1;
        for (Line line : lines) {
            if (!line.dashed && !line.points.isEmpty()) {
                mainPoints = line.points;
                break;
            }
        }
        minDay = 0;
        maxDay = 0;
        hasSpan = false;
        for (Line line : lines) {
            for (PricesRepository.Point p : line.points) {
                if (!hasSpan) {
                    minDay = maxDay = p.day;
                    hasSpan = true;
                } else {
                    minDay = Math.min(minDay, p.day);
                    maxDay = Math.max(maxDay, p.day);
                }
            }
        }
        invalidate();
    }

    private float dp(float v) {
        return v * getResources().getDisplayMetrics().density;
    }

    private float sp(float v) {
        return v * getResources().getDisplayMetrics().scaledDensity;
    }

    @Override
    protected void onDraw(Canvas canvas) {
        super.onDraw(canvas);
        float left = dp(40);
        float top = dp(18);
        float right = getWidth() - dp(14);
        float bottom = getHeight() - dp(26);

        boolean anyData = false;
        for (Line line : lines) {
            anyData |= !line.points.isEmpty();
        }
        if (!hasSpan || !anyData) {
            textPaint.setTextAlign(Paint.Align.CENTER);
            canvas.drawText(emptyText, getWidth() / 2f, getHeight() / 2f, textPaint);
            textPaint.setTextAlign(Paint.Align.LEFT);
            return;
        }

        float min = Float.MAX_VALUE;
        float max = -Float.MAX_VALUE;
        for (Line line : lines) {
            for (PricesRepository.Point p : line.points) {
                min = Math.min(min, p.value);
                max = Math.max(max, p.value);
            }
        }
        float pad = (max - min) * 0.12f;
        if (pad <= 0) {
            pad = Math.max(1f, max * 0.02f);
        }
        min -= pad;
        max += pad;

        // 网格与 y 轴标签
        textPaint.setTextAlign(Paint.Align.LEFT);
        int rows = 4;
        for (int i = 0; i <= rows; i++) {
            float frac = i / (float) rows;
            float y = top + (bottom - top) * frac;
            canvas.drawLine(left, y, right, y, gridPaint);
            float value = max - (max - min) * frac;
            canvas.drawText(trim(value), dp(4), y + sp(4), textPaint);
        }

        // x 轴日期
        for (int i = 0; i <= 2; i++) {
            long day = minDay + Math.round((maxDay - minDay) * i / 2.0);
            float x = xOf(day, left, right);
            canvas.drawText(formatDay(day), clamp(x, left, right - sp(30)), bottom + sp(15), textPaint);
        }

        // 各系列
        for (Line line : lines) {
            if (line.points.isEmpty()) {
                continue;
            }
            linePaint.setStyle(Paint.Style.STROKE);
            linePaint.setStrokeWidth(dp(2.2f));
            linePaint.setColor(line.color);
            linePaint.setPathEffect(line.dashed ? new DashPathEffect(new float[]{dp(5), dp(4)}, 0) : null);

            Path path = new Path();
            for (int i = 0; i < line.points.size(); i++) {
                PricesRepository.Point p = line.points.get(i);
                float x = xOf(p.day, left, right);
                float y = yOf(p.value, top, bottom, min, max);
                if (i == 0) {
                    path.moveTo(x, y);
                } else {
                    path.lineTo(x, y);
                }
            }
            canvas.drawPath(path, linePaint);
            linePaint.setPathEffect(null);

            if (!line.dashed && line.points.size() > 1) {
                Path area = new Path(path);
                PricesRepository.Point first = line.points.get(0);
                PricesRepository.Point last = line.points.get(line.points.size() - 1);
                area.lineTo(xOf(last.day, left, right), bottom);
                area.lineTo(xOf(first.day, left, right), bottom);
                area.close();
                fillPaint.setShader(new LinearGradient(0, top, 0, bottom,
                        COLOR_FILL_TOP, COLOR_FILL_BOTTOM, Shader.TileMode.CLAMP));
                fillPaint.setStyle(Paint.Style.FILL);
                canvas.drawPath(area, fillPaint);
                fillPaint.setShader(null);
            }

            // 最新点
            PricesRepository.Point latest = line.points.get(line.points.size() - 1);
            dotPaint.setColor(line.color);
            canvas.drawCircle(xOf(latest.day, left, right),
                    yOf(latest.value, top, bottom, min, max), dp(3.5f), dotPaint);
        }

        // 触摸高亮
        if (highlightIndex >= 0 && mainPoints != null && highlightIndex < mainPoints.size()) {
            PricesRepository.Point p = mainPoints.get(highlightIndex);
            float x = xOf(p.day, left, right);
            float y = yOf(p.value, top, bottom, min, max);
            linePaint.setStyle(Paint.Style.STROKE);
            linePaint.setStrokeWidth(dp(1));
            linePaint.setColor(COLOR_GRID);
            canvas.drawLine(x, top, x, bottom, linePaint);
            dotPaint.setColor(COLOR_HIGHLIGHT);
            canvas.drawCircle(x, y, dp(4.5f), dotPaint);
            textPaint.setTextAlign(Paint.Align.CENTER);
            textPaint.setColor(COLOR_HIGHLIGHT);
            canvas.drawText(formatDay(p.day) + "  " + trim(p.value),
                    clamp(x, left + sp(36), right - sp(36)), Math.max(top + sp(12), y - dp(10)), textPaint);
            textPaint.setColor(COLOR_TEXT);
            textPaint.setTextAlign(Paint.Align.LEFT);
        }
    }

    @Override
    public boolean onTouchEvent(MotionEvent event) {
        if (mainPoints == null || mainPoints.isEmpty()) {
            return false;
        }
        if (event.getAction() == MotionEvent.ACTION_UP) {
            highlightIndex = -1;
            invalidate();
            return true;
        }
        if (event.getAction() == MotionEvent.ACTION_DOWN
                || event.getAction() == MotionEvent.ACTION_MOVE) {
            float left = dp(40);
            float right = getWidth() - dp(14);
            long day = dayAt(event.getX(), left, right);
            int best = -1;
            long bestDist = Long.MAX_VALUE;
            for (int i = 0; i < mainPoints.size(); i++) {
                long d = Math.abs(mainPoints.get(i).day - day);
                if (d < bestDist) {
                    bestDist = d;
                    best = i;
                }
            }
            if (best != highlightIndex) {
                highlightIndex = best;
                invalidate();
            }
            return true;
        }
        return super.onTouchEvent(event);
    }

    private float xOf(long day, float left, float right) {
        if (maxDay == minDay) {
            return (left + right) / 2f;
        }
        return left + (right - left) * (day - minDay) / (float) (maxDay - minDay);
    }

    private long dayAt(float x, float left, float right) {
        if (maxDay == minDay) {
            return minDay;
        }
        float frac = (x - left) / (right - left);
        frac = Math.max(0f, Math.min(1f, frac));
        return Math.round(minDay + (maxDay - minDay) * frac);
    }

    private float yOf(float value, float top, float bottom, float min, float max) {
        if (max == min) {
            return (top + bottom) / 2f;
        }
        return bottom - (bottom - top) * (value - min) / (max - min);
    }

    private float clamp(float v, float min, float max) {
        return Math.max(min, Math.min(max, v));
    }

    private String trim(float value) {
        if (value >= 1000) {
            return String.format(Locale.CHINA, "%.0f", value);
        }
        return String.format(Locale.CHINA, "%.2f", value);
    }

    private String formatDay(long epochDay) {
        java.util.Calendar c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone("UTC"));
        c.clear();
        c.setTimeInMillis(epochDay * 86400000L);
        return String.format(Locale.CHINA, "%d-%02d-%02d",
                c.get(java.util.Calendar.YEAR),
                c.get(java.util.Calendar.MONTH) + 1,
                c.get(java.util.Calendar.DAY_OF_MONTH));
    }
}
