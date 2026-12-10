const { seg, eo, ei, eio, eob, lerp } = kit;
// rises in from below: the deadline is how long the data must stay secret
const KEYS = [
  { t: 0, cx: 540, cy: 2300, z: 1.06, r: 3 },
  { t: 0.4, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 2.6, from: 0.4, cx: 540, cy: 968, z: 1.03, r: 0 },
  { t: 3.0, from: 2.6, cx: 1640, cy: 968, z: 1.06, r: 5, ease: kit.ei },
];
const BARS = [['M&amp;A · 3 yrs', 380, 'var(--accent)'], ['Contracts · 7 yrs', 600, 'var(--main)'], ['Health · 20+ yrs', 860, 'var(--second)']];
kit.scene('lifetime', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:330px;gap:14px">' +
        '<span class="sub lf-k">Your deadline =</span>' +
        '<span class="line pink lf-h" style="font-size:110px">data lifetime</span>' +
      '</div>' +
      BARS.map((b, i) => '<div class="hn-bar lf-b" style="left:100px;top:' + (600 + i * 120) + 'px;width:' + b[1] + 'px;background:' + b[2] + '">' + b[0] + '</div>').join('') +
      '<div class="words" style="left:100px;top:980px"><span class="tag lf-tg" style="font-size:32px">Examples · how long it must stay secret</span></div>' +
      UI.anim(kit, 'stopwatch', 'lf-sw', 'left:620px;top:1080px', 300),
      2600, '', 'soft', UI.ghost('Deadline', -60, 1520, 400));
    const q = this.v.q;
    this.k = q('.lf-k').style; this.b = [...kit.stage.querySelectorAll('.lf-b')].map(e => e.style);
    this.tg = q('.lf-tg').style; this.sw = q('.lf-sw').style;
    this.hl = UI.letters(q('.lf-h'), 81, 0.3, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.15, 0.35));
    UI.reveal(this.hl, t);
    this.b.forEach((st, i) => { const p = seg(t, 0.8 + i * 0.22, 1.2 + i * 0.22); st.opacity = p > 0 ? 1 : 0; st.transform = 'scaleX(' + eob(p, 1.2).toFixed(3) + ')'; });
    UI.pop(this.tg, t, 1.6, -1, 80);
    UI.frame(this.sw, t);
    UI.pop(this.sw, t, 1.3, 4, 240);
    UI.punch(this.v.roll, t, [0.8, 1.02, 1.24], 0.03);
  },
});
