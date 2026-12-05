const { seg, eo, ei, eob, lerp } = kit;
// one long slow pull back as the transcript grows under the same hundred dots
const KEYS = [
  { t: 0, cx: 1620, cy: 880, z: 1.06, r: -4 },
  { t: 0.45, from: 0, cx: 540, cy: 880, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.55, cx: 540, cy: 898, z: 1.035, r: 0 },
  { t: 5.0, from: 4.6, cx: 540, cy: -180, z: 1.06, r: 3, ease: kit.ei },
];
const ROWS = 14, RY = 420, RH = 46, RG = 58, DOTS = 100, RISK = 2;
kit.scene('dilute', {
  init(kit) {
    const rows = Array.from({ length: ROWS }, (_, i) =>
      '<div class="trow dl-r' + (i === RISK ? ' risk' : '') + '" style="left:118px;top:' + (RY + i * RG) + 'px;width:470px;height:' + RH + 'px"></div>').join('');
    const dots = Array.from({ length: DOTS }, () => '<div class="adot dl-d"></div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:330px;width:844px"><span class="sub dl-k">The transcript grows</span></div>' +
      rows + dots +
      '<span class="chip2 pk dl-c" style="left:626px;top:' + (RY + RISK * RG) + 'px"></span>' +
      '<div class="words" style="left:118px;top:1250px;width:844px;gap:10px">' +
        '<span class="line dl-h1" style="font-size:92px">Same words</span>' +
        '<span class="line pink dl-h2" style="font-size:92px">Less attention</span></div>',
      2600, '', 'soft', UI.ghost('Thinner', -70, 1540, 440));
    const q = this.v.q;
    this.k = q('.dl-k').style; this.c = q('.dl-c');
    this.rows = [...kit.stage.querySelectorAll('.dl-r')].map(e => e.style);
    this.dots = [...kit.stage.querySelectorAll('.dl-d')].map(e => e.style);
    this.h1 = q('.dl-h1'); this.h2 = q('.dl-h2');
    this.l1 = UI.letters(this.h1, 91, 3.0, 0.28);
    this.l2 = UI.letters(this.h2, 92, 3.4, 0.32);
    const r = kit.rng(717);
    this.pts = Array.from({ length: DOTS }, () => ({ u: r(), v: r(), j: r() }));
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    // rows 0-3 are there from the start; the rest arrive, so the same dots must cover more text
    const grow = eo(seg(t, 0.5, 3.6));
    const shown = Math.max(4, Math.round(lerp(4, ROWS, grow)));
    this.rows.forEach((st, i) => {
      const on = i < shown;
      st.opacity = on ? 1 : 0;
      st.transform = 'translateX(' + (on ? 0 : -50) + 'px)';
    });
    const top = RY, bot = RY + (shown - 1) * RG + RH;
    const rTop = RY + RISK * RG, rBot = rTop + RH;
    let onRisk = 0;
    this.dots.forEach((st, i) => {
      const P = this.pts[i];
      const x = 140 + P.u * 430, y = top + P.v * (bot - top) + Math.sin(t * 1.3 + P.j * 7) * 3;
      st.left = x.toFixed(1) + 'px'; st.top = y.toFixed(1) + 'px';
      st.opacity = 0.95; st.transform = 'scale(1)';
      if (y >= rTop && y <= rBot) onRisk++;
    });
    this.c.textContent = onRisk + ' of 100';
    this.c.style.opacity = eo(seg(t, 0.8, 1.1));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.punch(this.v.roll, t, [3.0], 0.04);
  },
});
