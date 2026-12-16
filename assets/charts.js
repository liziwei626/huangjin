// 金银价格日报走势图：读取页面内嵌 JSON，用 ECharts 渲染交互曲线。
(function () {
  var node = document.getElementById('chart-data');
  if (!node || typeof echarts === 'undefined') return;
  var data = JSON.parse(node.textContent);
  var css = getComputedStyle(document.documentElement);
  function cssColor(name) { return css.getPropertyValue(name).trim(); }
  var palette = ['--c1', '--c2', '--c3', '--c4', '--c5'].map(cssColor);
  var accent = cssColor('--accent');
  var muted = cssColor('--muted');
  var rule = cssColor('--rule');

  function formatYuan(value) {
    return value == null ? '—' : Number(value).toFixed(2) + ' 元/克';
  }

  function buildSeries(series) {
    return series.map(function (item, index) {
      return {
        name: item.name,
        type: 'line',
        data: item.values,
        showSymbol: item.values.length <= 40,
        symbolSize: 6,
        connectNulls: false,
        lineStyle: { width: 2.5, type: item.dashed ? 'dashed' : 'solid' },
        itemStyle: { color: item.dashed ? accent : palette[index % palette.length] }
      };
    });
  }

  function buildOption(chart) {
    var hasData = chart.series.some(function (item) { return item.values.length > 0; });
    if (!hasData) {
      return {
        title: { text: '暂无数据', left: 'center', top: 'middle', textStyle: { color: muted, fontSize: 16 } },
        xAxis: { show: false }, yAxis: { show: false }
      };
    }
    return {
      animation: false,
      color: palette.concat([accent]),
      tooltip: {
        trigger: 'axis',
        appendToBody: true,
        valueFormatter: formatYuan
      },
      legend: { top: 0, textStyle: { color: muted } },
      grid: { left: 64, right: 24, top: 44, bottom: 44 },
      xAxis: {
        type: 'time',
        axisLabel: {
          color: muted,
          formatter: function (value) {
            var d = new Date(value);
            return (d.getMonth() + 1) + '-' + String(d.getDate()).padStart(2, '0');
          }
        },
        axisLine: { lineStyle: { color: rule } }
      },
      yAxis: {
        type: 'value',
        scale: true,
        name: '元/克',
        nameTextStyle: { color: muted },
        axisLabel: { color: muted, formatter: function (v) { return Number(v).toFixed(0); } },
        splitLine: { lineStyle: { color: rule } }
      },
      series: buildSeries(chart.series)
    };
  }

  [['chart-gold', data.gold], ['chart-silver', data.silver]].forEach(function (pair) {
    var el = document.getElementById(pair[0]);
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption(buildOption(pair[1]));
    window.addEventListener('resize', function () { chart.resize(); });
  });
})();
