// Small SVG charts, drawn by hand: no chart library, no network, and the
// whole first load stays a few kilobytes. Every chart is plain inline SVG
// with a <title> for screen readers and native hover labels on each point.

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = Math.pow(10, Math.floor(Math.log10(span / count)));
  const norm = span / count / step;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = step * nice;
  const start = Math.ceil(min / s) * s;
  const out = [];
  for (let v = start; v <= max + 1e-9; v += s) out.push(Math.round(v * 100) / 100);
  return out;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Line chart. series is [[year, value], ...]. Returns an SVG string.
export function lineChart(series, opts) {
  const o = Object.assign({ width: 640, height: 260, color: '#0f766e', yLabel: '', decimals: 1 }, opts);
  const pad = { l: 52, r: 12, t: 14, b: 30 };
  const xs = series.map(p => p[0]);
  const ys = series.map(p => p[1]);
  let min = Math.min(...ys);
  let max = Math.max(...ys);
  const padY = (max - min) * 0.12 || 1;
  min -= padY;
  max += padY;
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const X = x => pad.l + ((x - x0) / (x1 - x0 || 1)) * (o.width - pad.l - pad.r);
  const Y = y => pad.t + (1 - (y - min) / (max - min)) * (o.height - pad.t - pad.b);
  const ticks = niceTicks(min, max, 4);
  const pts = series.map(p => [X(p[0]), Y(p[1])]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const grid = ticks.map(t =>
    '<line x1="' + pad.l + '" y1="' + Y(t).toFixed(1) + '" x2="' + (o.width - pad.r) + '" y2="' + Y(t).toFixed(1) + '" class="grid"/>' +
    '<text x="' + (pad.l - 8) + '" y="' + (Y(t) + 4).toFixed(1) + '" class="tick" text-anchor="end">' + fmtTick(t, o) + '</text>'
  ).join('');
  const xLabels = series.filter((p, i) => i % Math.ceil(series.length / 6) === 0 || i === series.length - 1)
    .map(p => '<text x="' + X(p[0]).toFixed(1) + '" y="' + (o.height - 8) + '" class="tick" text-anchor="middle">' + p[0] + '</text>').join('');
  const dots = series.map(p =>
    '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="3.5" class="dot">' +
    '<title>' + p[0] + ': ' + fmtVal(p[1], o) + (o.yLabel ? ' ' + esc(o.yLabel) : '') + '</title></circle>'
  ).join('');
  const last = series[series.length - 1];
  return '<svg viewBox="0 0 ' + o.width + ' ' + o.height + '" role="img" aria-label="' + esc(o.title || 'Line chart') + '">' +
    '<title>' + esc(o.title || 'Line chart') + '</title>' + grid +
    '<path d="' + line + '" class="line" stroke="' + o.color + '" fill="none"/>' + dots + xLabels +
    '<text x="' + (X(last[0]) - 4).toFixed(1) + '" y="' + (Y(last[1]) - 10).toFixed(1) + '" class="lastval" text-anchor="end">' + fmtVal(last[1], o) + '</text>' +
    '</svg>';
}

// Bar chart. Handles negative values (a zero line is drawn). Returns SVG.
export function barChart(series, opts) {
  const o = Object.assign({ width: 640, height: 260, color: '#0f766e', negColor: '#b45309', decimals: 1 }, opts);
  const pad = { l: 52, r: 12, t: 14, b: 30 };
  const ys = series.map(p => p[1]);
  let min = Math.min(0, ...ys);
  let max = Math.max(0, ...ys);
  const padY = (max - min) * 0.1 || 1;
  min -= padY;
  max += padY;
  const Y = y => pad.t + (1 - (y - min) / (max - min)) * (o.height - pad.t - pad.b);
  const ticks = niceTicks(min, max, 4);
  const slot = (o.width - pad.l - pad.r) / series.length;
  const bw = Math.min(34, slot * 0.62);
  const grid = ticks.map(t =>
    '<line x1="' + pad.l + '" y1="' + Y(t).toFixed(1) + '" x2="' + (o.width - pad.r) + '" y2="' + Y(t).toFixed(1) + '" class="grid"/>' +
    '<text x="' + (pad.l - 8) + '" y="' + (Y(t) + 4).toFixed(1) + '" class="tick" text-anchor="end">' + fmtTick(t, o) + '</text>'
  ).join('');
  const bars = series.map((p, i) => {
    const x = pad.l + i * slot + (slot - bw) / 2;
    const y = Y(Math.max(0, p[1]));
    const h = Math.abs(Y(p[1]) - Y(0));
    const fill = p[1] < 0 ? o.negColor : o.color;
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(h, 1).toFixed(1) + '" rx="2" fill="' + fill + '">' +
      '<title>' + p[0] + ': ' + fmtVal(p[1], o) + (o.yLabel ? ' ' + esc(o.yLabel) : '') + '</title></rect>' +
      '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (o.height - 8) + '" class="tick" text-anchor="middle">' + p[0] + '</text>';
  }).join('');
  return '<svg viewBox="0 0 ' + o.width + ' ' + o.height + '" role="img" aria-label="' + esc(o.title || 'Bar chart') + '">' +
    '<title>' + esc(o.title || 'Bar chart') + '</title>' + grid +
    '<line x1="' + pad.l + '" y1="' + Y(0).toFixed(1) + '" x2="' + (o.width - pad.r) + '" y2="' + Y(0).toFixed(1) + '" class="zero"/>' +
    bars + '</svg>';
}

// Horizontal bars for ranked lists (provinces). items: [{label, value, display}].
export function rankBars(items, opts) {
  const o = Object.assign({ max: 0, color: '#0f766e' }, opts);
  const max = o.max || Math.max(...items.map(i => i.value));
  return items.map((it, i) =>
    '<div class="rankrow"><span class="ranknum">' + (i + 1) + '</span>' +
    '<span class="ranklabel">' + esc(it.label) + '</span>' +
    '<span class="rankbar"><span style="width:' + (it.value / max * 100).toFixed(1) + '%;background:' + o.color + '"></span></span>' +
    '<span class="rankval">' + esc(it.display) + '</span></div>'
  ).join('');
}

// One stacked bar showing shares that add to 100 (age structure).
export function stackBar(parts, opts) {
  const o = Object.assign({ colors: ['#0f766e', '#d97706', '#334155'] }, opts);
  let x = 0;
  const segs = parts.map((p, i) => {
    const w = p.share;
    const s = '<span class="stackseg" style="left:' + x.toFixed(1) + '%;width:' + w.toFixed(1) + '%;background:' + o.colors[i % o.colors.length] + '">' +
      '<title>' + esc(p.label) + ': ' + p.share + '%</title></span>';
    x += w;
    return s;
  }).join('');
  const legend = parts.map((p, i) =>
    '<span class="stackleg"><i style="background:' + o.colors[i % o.colors.length] + '"></i>' + esc(p.label) + ' \u2014 ' + p.share + '%</span>'
  ).join('');
  return '<div class="stackbar" role="img" aria-label="Age structure: ' + parts.map(p => p.label + ' ' + p.share + '%').join(', ') + '">' + segs + '</div>' +
    '<div class="stacklegend">' + legend + '</div>';
}

function fmtVal(v, o) {
  if (o.format === 'millions') return (v / 1e6).toFixed(0) + ' million';
  if (o.decimals === 0) return Math.round(v).toLocaleString('en-US');
  return (Math.round(v * 10) / 10).toLocaleString('en-US');
}

function fmtTick(v, o) {
  if (o.format === 'millions') return Math.round(v / 1e6) + 'm';
  if (Math.abs(v) >= 1000) return Math.round(v).toLocaleString('en-US');
  return String(Math.round(v * 10) / 10);
}
