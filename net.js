// IA-FL course kit: drawing helpers shared by the lessons (load after ../lib/engine.js).
// Colours that mean the same thing in every lesson, value boxes, address bits, network devices and packets.
'use strict';
// network portion, host portion, broadcast, multicast, devices, mask
const C_NET = COL.whole, C_HOST = COL.int, C_BC = COL.rat, C_MC = COL.irr, C_DEV = COL.nat, C_MASK = COL.real;
const C_DATA = C_HOST, C_FLAG = C_MC, C_ALU = C_DEV;
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';

const rect = (p, x, y, w, h, c, { fill, sw = 2.5, rx = 10, o } = {}) => {
  const r = mk('rect', { x, y, width: w, height: h, rx, fill: fill ?? mix(COL.board, c, .14), stroke: c, 'stroke-width': sw }, p);
  if (o !== undefined) put(r, { o });
  return r;
};
const lbl = (p, str, x, y, { size = 30, fill = COL.chalk, anchor = 'middle', weight = 600, font, o = 1 } = {}) =>
  T(p, str, { x, y, size, fill, anchor, weight, font, o });
const mono = (p, str, x, y, opts = {}) => lbl(p, str, x, y, { font: MONO, ...opts });
const appear = (p, t0, d = .5) => { const g = G(p, { o: 0 }); show(g, t0, d); return g; };
const showAt = (e, t0, d = .4) => { put(e, { o: 0 }); show(e, t0, d); return e; };

// A line with an arrowhead, drawn on from (x1,y1) to (x2,y2).
function pointer(p, x1, y1, x2, y2, c, t0, { w = 3.5, dur = .5 } = {}) {
  const g = G(p);
  draw(path(g, `M${x1} ${y1}L${x2} ${y2}`, { stroke: c, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round' }, { d: 0 }), t0, dur);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 16, s = .5;
  const hx = k => x2 - L * Math.cos(a + k * s), hy = k => y2 - L * Math.sin(a + k * s);
  show(path(g, `M${hx(1)} ${hy(1)}L${x2} ${y2}L${hx(-1)} ${hy(-1)}`, { stroke: c, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, { o: 0 }), t0 + dur - .1, .2);
  return g;
}

// A register: name on the left, a box whose value changes over the beat. r.set(value, t0, colour?) swaps the value in.
function reg(p, name, x, y, w, c = C_DATA, { h = 76, size = 40, nameSize = 30, t0 = 0, value = '', label = 'left' } = {}) {
  const g = G(p, { o: 0 });
  show(g, t0, .4);
  const box = rect(g, x, y, w, h, c, { rx: 10 });
  if (label === 'left') mono(g, name, x - 18, y + h / 2 + nameSize * .36, { size: nameSize, fill: c, anchor: 'end', weight: 700 });
  else mono(g, name, x + w / 2, y - 14, { size: nameSize * .85, fill: c, weight: 700 });
  let cur = value === '' ? null : mono(g, value, x + w / 2, y + h / 2 + size * .36, { size, weight: 700 });
  const r = { g, box, x, y, w, h, c,
    set(v, at, colr = COL.chalk) {
      const e = mono(g, v, x + w / 2, y + h / 2 + size * .36, { size, weight: 700, fill: colr, o: 0 });
      if (cur) hide(cur, at, .2);
      show(e, at + .05, .3);
      tw(box, { c_fill: mix(COL.board, COL.task, .35) }, at, .15);
      tw(box, { c_fill: mix(COL.board, c, .14) }, at + .35, .5);
      cur = e;
      return r;
    } };
  return r;
}

// A code listing in monospace. lines: [[code, comment?], ...]. c.hl(i, t0) moves the highlight bar to line i;
// c.y(i) is line i's baseline. Comments are dim.
function code(p, lines, x, y, { size = 30, lh = 52, w = 620, t0 = 0, commentX = null } = {}) {
  const g = G(p, { o: 0 });
  show(g, t0, .5);
  const bar = rect(g, x - 16, y - size * .95, w, lh * .92, COL.task, { fill: mix(COL.board, COL.task, .22), sw: 0, rx: 8, o: 0 });
  const cx = commentX ?? x + w * .5;
  const rows = lines.map(([c, cm], i) => {
    const t = mono(g, c, x, y + i * lh, { size, anchor: 'start', weight: 600 });
    if (cm) mono(g, cm, cx, y + i * lh, { size: size * .8, anchor: 'start', weight: 500, fill: COL.dim });
    return t;
  });
  let on = false;
  return { g, rows, y: i => y + i * lh,
    hl(i, at) { if (!on) { put(bar, { y: i * lh }); show(bar, at, .25); on = true; } else tw(bar, { y: i * lh }, at, .35, io); },
    off(at) { hide(bar, at, .3); on = false; } };
}

// One flag bit: a labelled cell whose 0 or 1 lights up.
function bitCell(p, x, y, name, c = C_FLAG, size = 90) {
  const g = G(p, { x, y });
  const r = rect(g, -size / 2, -size / 2, size, size, COL.faint, { fill: mix(COL.board, COL.faint, .15), rx: 12 });
  if (name) mono(g, name, 0, -size / 2 - 14, { size: 26, fill: c, weight: 600 });
  const zero = T(g, '0', { x: 0, y: size * .18, size: size * .55, fill: COL.dim, font: MONO, weight: 700, anchor: 'middle', o: 0 });
  const one = T(g, '1', { x: 0, y: size * .18, size: size * .55, fill: COL.board, font: MONO, weight: 700, anchor: 'middle', o: 0 });
  return { g, r, zero, one, c };
}
function setBit(cell, v, t0) {
  if (v) { hide(cell.zero, t0, .2); show(cell.one, t0, .25); tw(cell.r, { c_fill: cell.c, c_stroke: cell.c }, t0, .3); pop(cell.g, t0); }
  else { hide(cell.one, t0, .2); show(cell.zero, t0, .25); tw(cell.r, { c_fill: mix(COL.board, COL.faint, .15), c_stroke: COL.faint }, t0, .3); }
}

// A byte or word drawn bit by bit: bits is a string like '0100 1111'. Returns the digit texts (spaces skipped).
function bitRow(p, bits, x, y, { size = 40, gap = 30, fill = COL.chalk, t0 = 0, top = null } = {}) {
  const out = [];
  let k = 0;
  [...bits].forEach((ch, i) => {
    if (ch === ' ') return;
    const e = mono(p, ch, x + i * gap, y, { size, weight: 700, fill: k === 0 && top ? top : fill, o: 0 });
    show(e, t0 + k++ * .03, .2);
    out.push(e);
  });
  return out;
}

// A small numbered list for the summary beat.
function summary(p, items, m) {
  items.forEach(([str, mark, c], i) => {
    const g = G(p, { x: -16, y: 210 + i * 125, o: 0 });
    mk('circle', { cx: 210, cy: -12, r: 28, fill: c }, g);
    T(g, String(i + 1), { x: 210, y: -1, size: 30, fill: COL.board, weight: 700, anchor: 'middle' });
    T(g, str, { x: 270, size: 34, weight: 600 });
    tw(g, { o: 1, x: 0 }, m(mark), .6);
  });
}
// A chapter title card.
function titleCard(p, kicker, title, sub, tSub) {
  const t = appear(p, .2, .9);
  lbl(t, kicker, 800, 250, { size: 28, fill: COL.dim, weight: 500 });
  lbl(t, title, 800, 350, { size: 80 });
  lbl(t, 'Prepared by Dr. Hussein Taleb', 800, 425, { size: 30, fill: COL.task, weight: 600 });
  if (sub) show(lbl(p, sub, 800, 470, { size: 32, fill: COL.dim, weight: 500, o: 0 }), tSub);
}

// ---------- networking pictures ----------
// A device icon centred at (x, y): 'pc', 'printer', 'server', 'switch', 'router', 'cloud'. Returns its group.
function device(p, kind, x, y, label, { c = C_DEV, t0 = 0, sub = '', s = 1 } = {}) {
  const g = G(p, { x, y, o: 0, s });
  show(g, t0, .4);
  const st = { stroke: c, 'stroke-width': 3, fill: mix(COL.board, c, .14), 'stroke-linejoin': 'round' };
  if (kind === 'pc') { mk('rect', { x: -34, y: -40, width: 68, height: 48, rx: 6, ...st }, g); path(g, 'M-12 8L-16 24H16L12 8M-24 24H24', { stroke: c, 'stroke-width': 3, fill: 'none' }); }
  else if (kind === 'printer') { mk('rect', { x: -36, y: -20, width: 72, height: 36, rx: 6, ...st }, g); path(g, 'M-22 -20V-38H22V-20M-22 16V30H22V16', { stroke: c, 'stroke-width': 3, fill: 'none' }); }
  else if (kind === 'server') { mk('rect', { x: -26, y: -44, width: 52, height: 80, rx: 6, ...st }, g); path(g, 'M-16 -26H16M-16 -10H16M-16 6H16', { stroke: c, 'stroke-width': 3 }); }
  else if (kind === 'switch') { mk('rect', { x: -50, y: -22, width: 100, height: 44, rx: 8, ...st }, g); path(g, 'M-30 -6H26M18 -12L26 -6L18 0M30 6H-26M-18 0L-26 6L-18 12', { stroke: c, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); }
  else if (kind === 'router') { mk('ellipse', { cx: 0, cy: 0, rx: 46, ry: 30, ...st }, g); path(g, 'M-26 -8L-8 -8M-14 -14L-8 -8L-14 -2M26 8L8 8M14 2L8 8L14 14M-6 -20V-4M6 20V4', { stroke: c, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); }
  else if (kind === 'cloud') { path(g, 'M-60 20C-90 20 -90 -20 -58 -18C-56 -50 -10 -54 0 -30C14 -56 64 -46 58 -16C90 -14 88 20 60 20Z', st); }
  if (label) lbl(g, label, 0, kind === 'cloud' ? 6 : 66, { size: 24, font: MONO, weight: 600, fill: kind === 'cloud' ? COL.chalk : c });
  if (sub) lbl(g, sub, 0, 92, { size: 20, fill: COL.dim, weight: 500 });
  return g;
}
// A cable between two points, drawn on at t0.
function wire(p, x1, y1, x2, y2, t0, { c = COL.faint, w = 3 } = {}) {
  draw(path(p, `M${x1} ${y1}L${x2} ${y2}`, { stroke: c, 'stroke-width': w, fill: 'none' }, { d: 0 }), t0, .4);
}
// A packet that travels along points [[x,y], ...] starting at t0, dur seconds per leg. Returns the dot.
function packet(p, pts, t0, { c = C_HOST, dur = .6, r = 12, keep = false } = {}) {
  const d = mk('circle', { cx: 0, cy: 0, r, fill: c, stroke: COL.board, 'stroke-width': 2 }, p);
  put(d, { x: pts[0][0], y: pts[0][1], o: 0 });
  show(d, t0, .15);
  pts.slice(1).forEach(([x, y], i) => tw(d, { x, y }, t0 + i * dur, dur, io));
  if (!keep) hide(d, t0 + (pts.length - 1) * dur, .2);
  return d;
}
// Four octets of an address, each above its 8 bits, from x0 with 'w' per octet. split = prefix length colours the bits
// (network blue, host yellow). Returns { dec:[texts], bits:[[texts]] } with everything shown at t0.
function octets(p, addr, x0, y, t0, { w = 300, split = null, size = 44, bitSize = 26, showBits = true, showDec = true, gap = 33 } = {}) {
  const parts = addr.split('.').map(Number), dec = [], bits = [];
  parts.forEach((v, i) => {
    const cx = x0 + i * w + w / 2;
    if (showDec) dec.push(showAt(mono(p, String(v), cx, y, { size, weight: 700 }), t0 + i * .05));
    if (showDec && i < 3) showAt(mono(p, '.', x0 + (i + 1) * w, y, { size, weight: 700, fill: COL.dim }), t0);
    if (showBits) {
      const b = v.toString(2).padStart(8, '0');
      bits.push([...b].map((ch, k) => {
        const n = i * 8 + k, col = split == null ? COL.chalk : n < split ? C_NET : C_HOST;
        return showAt(mono(p, ch, cx + (k - 3.5) * gap, y + 56, { size: bitSize, weight: 600, fill: col }), t0 + .2 + n * .01);
      }));
    }
  });
  return { dec, bits };
}
