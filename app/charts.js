// Indonesia in Numbers — chart builders. Each function returns an SVG string drawn
// from plain data: vertical bars, horizontal bars, a line chart and a donut.
// No library, no canvas: the same SVG prints at phone and desktop sizes.

(function () {
  const NS = 'http://www.w3.org/2000/svg';

  function esc(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }

  // Vertical bar chart for a series of {label, value} points.
  function barChart(points, options) {
    const width = options.width || 720;
    const height = options.height || 300;
    const padLeft = 44, padRight = 8, padTop = 26, padBottom = 34;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;
    const max = options.max || Math.max.apply(null, points.map((p) => p.value)) * 1.12;
    const slot = plotW / points.length;
    const barW = Math.min(64, slot * 0.62);
    let out = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + esc(options.title) + '">';
    out += '<title>' + esc(options.title) + '</title>';
    // gridlines at 0, 1/2 and full height
    [0, 0.5, 1].forEach(function (frac) {
      const y = padTop + plotH * (1 - frac);
      const v = (max * frac).toFixed(0);
      out += '<line x1="' + padLeft + '" y1="' + y + '" x2="' + (width - padRight) + '" y2="' + y + '" class="grid"/>';
      out += '<text x="' + (padLeft - 6) + '" y="' + (y + 4) + '" class="axis-num" text-anchor="end">' + v + '</text>';
    });
    points.forEach(function (p, i) {
      const h = (p.value / max) * plotH;
      const x = padLeft + slot * i + (slot - barW) / 2;
      const y = padTop + plotH - h;
      const cls = p.kind === 'projection' ? 'bar bar-proj' : 'bar';
      out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3" class="' + cls + '"/>';
      out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 7).toFixed(1) + '" class="bar-num" text-anchor="middle">' + options.format(p.value) + '</text>';
      out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (padTop + plotH + 20) + '" class="axis-num" text-anchor="middle">' + esc(p.label) + '</text>';
    });
    out += '</svg>';
    return out;
  }

  // Horizontal bars for ranked categories: {label, value} with the value at the end.
  function hBarChart(points, options) {
    const width = options.width || 720;
    const rowH = options.rowH || 30;
    const labelW = options.labelW || 218;
    const height = points.length * rowH + 8;
    const max = Math.max.apply(null, points.map((p) => p.value));
    const plotW = width - labelW - 64;
    let out = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + esc(options.title) + '">';
    out += '<title>' + esc(options.title) + '</title>';
    points.forEach(function (p, i) {
      const y = i * rowH + 4;
      const w = Math.max(2, (p.value / max) * plotW);
      out += '<text x="0" y="' + (y + rowH / 2 + 4) + '" class="row-label">' + esc(p.label) + '</text>';
      out += '<rect x="' + labelW + '" y="' + (y + 4) + '" width="' + w.toFixed(1) + '" height="' + (rowH - 9) + '" rx="3" class="bar"/>';
      out += '<text x="' + (labelW + w + 7).toFixed(1) + '" y="' + (y + rowH / 2 + 4) + '" class="bar-num">' + options.format(p.value) + '</text>';
    });
    out += '</svg>';
    return out;
  }

  // Line chart with dots and value labels; supports negative values (a zero line is drawn).
  function lineChart(points, options) {
    const width = options.width || 720;
    const height = options.height || 300;
    const padLeft = 44, padRight = 14, padTop = 26, padBottom = 34;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;
    const values = points.map((p) => p.value);
    let min = Math.min.apply(null, values.concat([0]));
    let max = Math.max.apply(null, values);
    const span = (max - min) || 1;
    min -= span * 0.12;
    max += span * 0.18;
    function X(i) { return padLeft + (plotW * i) / (points.length - 1); }
    function Y(v) { return padTop + plotH * (1 - (v - min) / (max - min)); }
    let out = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + esc(options.title) + '">';
    out += '<title>' + esc(options.title) + '</title>';
    if (min < 0) {
      out += '<line x1="' + padLeft + '" y1="' + Y(0) + '" x2="' + (width - padRight) + '" y2="' + Y(0) + '" class="zero"/>';
    }
    [min + (max - min) * 0.02, max - (max - min) * 0.05].forEach(function (v) {
      out += '<text x="' + (padLeft - 6) + '" y="' + (Y(v) + 4) + '" class="axis-num" text-anchor="end">' + options.format(v) + '</text>';
    });
    let d = '';
    points.forEach(function (p, i) { d += (i === 0 ? 'M' : 'L') + X(i).toFixed(1) + ' ' + Y(p.value).toFixed(1) + ' '; });
    out += '<path d="' + d + '" class="line"/>';
    points.forEach(function (p, i) {
      out += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(p.value).toFixed(1) + '" r="4" class="dot"/>';
      out += '<text x="' + X(i).toFixed(1) + '" y="' + (Y(p.value) - 10).toFixed(1) + '" class="bar-num" text-anchor="middle">' + options.format(p.value) + '</text>';
      out += '<text x="' + X(i).toFixed(1) + '" y="' + (padTop + plotH + 20) + '" class="axis-num" text-anchor="middle">' + esc(p.label) + '</text>';
    });
    out += '</svg>';
    return out;
  }

  // Donut of shares that add to about 100, with a legend rendered by the caller.
  function donutChart(parts, options) {
    const size = options.size || 240;
    const cx = size / 2, cy = size / 2;
    const rOuter = size / 2 - 4, rInner = rOuter * 0.62;
    const colours = ['#0e7c66', '#e0a100', '#b3402a', '#35618e', '#7a5ea8'];
    let angle = -Math.PI / 2;
    let out = '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(options.title) + '">';
    out += '<title>' + esc(options.title) + '</title>';
    parts.forEach(function (p, i) {
      const sweep = (p.share / 100) * Math.PI * 2;
      const a0 = angle, a1 = angle + sweep;
      const large = sweep > Math.PI ? 1 : 0;
      const x0 = cx + rOuter * Math.cos(a0), y0 = cy + rOuter * Math.sin(a0);
      const x1 = cx + rOuter * Math.cos(a1), y1 = cy + rOuter * Math.sin(a1);
      const x2 = cx + rInner * Math.cos(a1), y2 = cy + rInner * Math.sin(a1);
      const x3 = cx + rInner * Math.cos(a0), y3 = cy + rInner * Math.sin(a0);
      out += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
        ' A' + rOuter + ' ' + rOuter + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
        ' A' + rInner + ' ' + rInner + ' 0 ' + large + ' 0 ' + x3.toFixed(1) + ' ' + y3.toFixed(1) + ' Z"' +
        ' fill="' + colours[i % colours.length] + '"/>';
      angle = a1;
    });
    out += '<text x="' + cx + '" y="' + (cy - 2) + '" class="donut-mid" text-anchor="middle">' + esc(options.centreTop) + '</text>';
    out += '<text x="' + cx + '" y="' + (cy + 18) + '" class="donut-sub" text-anchor="middle">' + esc(options.centreBottom) + '</text>';
    out += '</svg>';
    return out;
  }

  window.IDN_CHARTS = { barChart: barChart, hBarChart: hBarChart, lineChart: lineChart, donutChart: donutChart, NS: NS };
})();
