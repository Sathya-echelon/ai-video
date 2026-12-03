const { seg, eo, ei, eio, eob, lerp } = kit;
// carries the whip on from the right, lands on the grid, drops out downward
const KEYS = [
  { t: 0, cx: 1620, cy: 980, z: 1.06, r: 4 },
  { t: 0.4, from: 0, cx: 540, cy: 980, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.48, cx: 540, cy: 1000, z: 1.035, r: 0 },
  { t: 5.0, from: 4.6, cx: 540, cy: 2060, z: 1.05, r: -3, ease: kit.ei },
];
const GX = 127, GY = 640, CS = 46, GP = 6;
const PICKS = [37, 59, 84, 121, 150, 178, 203, 231];
const SHARED = 136;
const cx = i => GX + (i % 16) * (CS + GP), cy = i => GY + Math.floor(i / 16) * (CS + GP);
kit.scene('experts', {
  init(kit) {
    let cells = '';
    for (let i = 0; i < 256; i++) cells += '<div class="mocell xp-c" style="left:' + cx(i) + 'px;top:' + cy(i) + 'px;width:' + CS + 'px;height:' + CS + 'px"></div>';
    this.v = UI.build(kit,
      '<div class="words" style="left:127px;top:404px;width:830px;gap:8px">' +
        '<span class="sub xp-k">Not one block of weights</span>' +
        '<span class="tape pk xp-t" style="font-size:76px;transform-origin:0 50%">256 experts</span>' +
      '</div>' +
      '<div class="mogrid">' + cells + '</div>' +
      '<div class="motk xp-tk" style="left:0;top:0"></div>' +
      '<div class="words" style="left:127px;top:1510px;width:760px;gap:16px">' +
        '<span class="node xp-n1" style="align-self:flex-start;background:var(--main);font-size:38px">Router picks 8 per token</span>' +
        '<span class="node xp-n2" style="align-self:flex-start;background:var(--accent);font-size:38px">Plus 1 shared, every time</span>' +
      '</div>',
      2600, '', 'spot', UI.ghost('Router', -60, 1210, 440));
    const q = this.v.q;
    this.k = q('.xp-k').style; this.t = q('.xp-t').style;
    this.c = [...kit.stage.querySelectorAll('.xp-c')].map(e => e.style);
    this.tk = q('.xp-tk').style;
    this.n1 = q('.xp-n1').style; this.n2 = q('.xp-n2').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.12, 0.42));
    UI.slam(this.t, t, 0.5, 0.22, -1.6, 1.5);
    // the grid draws itself in, row by row
    for (let i = 0; i < 256; i++) {
      const a = 0.75 + Math.floor(i / 16) * 0.022 + (i % 16) * 0.004;
      const p = seg(t, a, a + 0.16);
      const st = this.c[i];
      st.opacity = p;
      st.transform = 'scale(' + (0.4 + 0.6 * eo(p)).toFixed(3) + ')';
      st.background = 'color-mix(in srgb, var(--ground) 34%, #fff)';
      st.borderColor = 'color-mix(in srgb, var(--second) 26%, var(--ground))';
    }
    // one token arrives, eight experts fire, a ninth is always on
    const fly = seg(t, 1.9, 2.3);
    this.tk.opacity = fly > 0 && t < 4.9 ? 1 : 0;
    this.tk.left = lerp(-60, cx(PICKS[0]) + CS / 2, eo(fly)).toFixed(1) + 'px';
    this.tk.top = lerp(980, cy(PICKS[0]) + CS / 2, eo(fly)).toFixed(1) + 'px';
    PICKS.forEach((i, n) => {
      const a = 2.32 + n * 0.075, p = seg(t, a, a + 0.14), st = this.c[i];
      if (p <= 0) return;
      st.background = 'var(--main)'; st.borderColor = 'var(--main)';
      st.opacity = 1;
      st.transform = 'scale(' + (1 + 0.5 * (1 - eo(p))).toFixed(3) + ')';
    });
    const sp = seg(t, 3.25, 3.45), ss = this.c[SHARED];
    if (sp > 0) {
      ss.background = 'var(--accent)'; ss.borderColor = 'var(--accent)';
      ss.opacity = 1;
      ss.transform = 'scale(' + (1 + 0.7 * (1 - eob(sp, 1.5))).toFixed(3) + ')';
    }
    UI.pop(this.n1, t, 2.3, -0.8, 70);
    UI.pop(this.n2, t, 3.3, 0.8, 70);
    UI.punch(this.v.roll, t, [2.32, 3.25], 0.04);
  },
});
