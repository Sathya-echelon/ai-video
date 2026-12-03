const { seg, eo, ei, eio, eob, lerp } = kit;
// comes in from the left on the whip, holds over the grid, lifts away upward
const KEYS = [
  { t: 0, cx: -560, cy: 940, z: 1.06, r: -4 },
  { t: 0.42, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 7.45, from: 0.5, cx: 540, cy: 958, z: 1.035, r: 0 },
  { t: 8.0, from: 7.45, cx: 540, cy: -180, z: 1.05, r: 3, ease: kit.ei },
];
const GX = 112, GY = 700, CS = 40, GP = 5;
const cxOf = i => GX + (i % 16) * (CS + GP), cyOf = i => GY + Math.floor(i / 16) * (CS + GP);
kit.scene('router', {
  init(kit) {
    let cells = '';
    for (let i = 0; i < 256; i++) cells += '<div class="mocell rt-c" style="left:' + cxOf(i) + 'px;top:' + cyOf(i) + 'px;width:' + CS + 'px;height:' + CS + 'px;border-width:1px"></div>';
    const r = kit.rng(913);
    this.hops = Array.from({ length: 14 }, () => Math.floor(r() * 256));
    this.v = UI.build(kit,
      '<div class="words" style="left:112px;top:404px;width:660px;gap:10px">' +
        '<span class="sub rt-k">The next token can go</span>' +
        '<span class="line rt-h" style="font-size:132px">Anywhere</span>' +
      '</div>' +
      UI.img(kit, 'server.webp', 'rt-sv', 'left:850px;top:1150px;width:210px') +
      '<div class="mogrid">' + cells + '</div>' +
      '<div class="moring rt-rg" style="left:0;top:0;width:64px;height:64px;margin:-32px 0 0 -32px"></div>' +
      '<div class="motk rt-tk" style="left:0;top:0"></div>' +
      '<div class="words" style="left:112px;top:1424px;width:720px;gap:16px">' +
        '<span class="node rt-n" style="align-self:flex-start;background:var(--accent);font-size:38px">None of them can sit on disk</span>' +
      '</div>' +
      '<div class="words" style="left:112px;top:1506px;width:860px">' +
        '<span class="stamp rt-s" style="position:relative;align-self:flex-start;font-size:48px;transform-origin:0 50%">All 256 stay loaded</span>' +
      '</div>',
      2600, '', 'dark', UI.ghost('Loaded', -60, 1270, 420));
    const q = this.v.q;
    this.k = q('.rt-k').style; this.h = q('.rt-h'); this.sv = q('.rt-sv').style;
    this.c = [...kit.stage.querySelectorAll('.rt-c')].map(e => e.style);
    this.rg = q('.rt-rg').style; this.tk = q('.rt-tk').style;
    this.n = q('.rt-n').style; this.s = q('.rt-s').style;
    this.hl = UI.letters(this.h, 47, 0.52, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.14, 0.44));
    UI.reveal(this.hl, t);
    UI.pop(this.sv, t, 0.9, 3, 200);
    // every cell warms to blue: loaded, waiting, whether or not it is used
    for (let i = 0; i < 256; i++) {
      const a = 1.15 + (Math.floor(i / 16) + (i % 16)) * 0.028, p = seg(t, a, a + 0.26), st = this.c[i];
      st.opacity = 1;
      st.background = 'color-mix(in srgb, var(--accent) ' + (p * (22 + 12 * Math.sin(t * 2 + i * 0.4))).toFixed(1) + '%, #fff)';
      st.borderColor = 'color-mix(in srgb, var(--accent) ' + (18 + 44 * p).toFixed(0) + '%, var(--ground))';
      st.transform = 'none';
    }
    // the token hops at random; wherever it lands, that expert was already in memory
    const h0 = 2.05, step = 0.42, n = Math.floor(seg(t, h0, h0 + step * this.hops.length) * this.hops.length);
    const on = t >= h0 && t < 6.6;
    const i = this.hops[Math.min(this.hops.length - 1, Math.max(0, n))];
    const px = cxOf(i) + CS / 2, py = cyOf(i) + CS / 2;
    this.tk.opacity = on ? 1 : 0; this.rg.opacity = on ? 1 : 0;
    this.tk.left = px + 'px'; this.tk.top = py + 'px';
    this.rg.left = px + 'px'; this.rg.top = py + 'px';
    const f = ((t - h0) % step) / step;
    this.rg.transform = 'scale(' + (1 + 0.8 * Math.exp(-f * 7)).toFixed(3) + ')';
    this.tk.transform = 'scale(' + (1 + 0.5 * Math.exp(-f * 9)).toFixed(3) + ')';
    UI.pop(this.n, t, 5.1, -0.8, 60);
    UI.slam(this.s, t, 6.0, 0.26, -3, 1.7);
    UI.punch(this.v.roll, t, [6.0], 0.05);
  },
});
