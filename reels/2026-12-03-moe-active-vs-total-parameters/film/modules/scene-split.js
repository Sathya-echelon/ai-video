const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above onto the two panels, pushes in slowly, whips out to the left
const KEYS = [
  { t: 0, cx: 540, cy: -160, z: 1.05, r: 3 },
  { t: 0.44, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 7.5, from: 0.52, cx: 540, cy: 918, z: 1.035, r: 0 },
  { t: 8.0, from: 7.5, cx: -560, cy: 918, z: 1.06, r: -4, ease: kit.ei },
];
const LX = 96, RX = 568, PY = 530, PW = 416;
kit.scene('split', {
  init(kit) {
    let lit = '';
    for (let i = 0; i < 9; i++) lit += '<div class="mocell sl-l" style="left:' + (LX + 34 + (i % 3) * 124) + 'px;top:' + (PY + 34 + Math.floor(i / 3) * 124) + 'px;width:100px;height:100px"></div>';
    let dim = '';
    for (let i = 0; i < 256; i++) dim += '<div class="mocell sl-d" style="left:' + (RX + 26 + (i % 16) * 23) + 'px;top:' + (PY + 26 + Math.floor(i / 16) * 23) + 'px;width:20px;height:20px;border-width:1px"></div>';
    this.v = UI.build(kit,
      '<div class="words" style="left:96px;top:356px;width:888px;gap:8px">' +
        '<span class="sub sl-k">One model, two bills</span>' +
        '<span class="tape sl-t" style="font-size:72px;transform-origin:0 50%">Which weights count</span>' +
      '</div>' +
      '<div class="mopan sl-pl" style="left:' + LX + 'px;top:' + PY + 'px;width:' + PW + 'px;height:' + PW + 'px"></div>' +
      '<div class="mopan sl-pr" style="left:' + RX + 'px;top:' + PY + 'px;width:' + PW + 'px;height:' + PW + 'px;border-color:var(--accent)"></div>' +
      lit + dim +
      '<div class="words" style="left:' + LX + 'px;top:980px;width:' + PW + 'px;align-items:center"><span class="node sl-n1" style="background:var(--main);font-size:40px">Compute bill</span></div>' +
      '<div class="words" style="left:' + RX + 'px;top:980px;width:' + PW + 'px;align-items:center"><span class="node sl-n2" style="background:var(--accent);font-size:40px">Memory bill</span></div>' +
      '<div class="words" style="left:' + LX + 'px;top:1046px;width:' + PW + 'px;align-items:center"><span class="num pink sl-v1" style="font-size:104px">55B</span></div>' +
      '<div class="words" style="left:' + RX + 'px;top:1046px;width:' + PW + 'px;align-items:center"><span class="num bluet sl-v2" style="font-size:104px">1.1T</span></div>' +
      '<div class="words" style="left:112px;top:1200px;width:700px;gap:14px">' +
        '<span class="tag sl-g1">Only the weights that fire</span>' +
        '<span class="tag sl-g2">All of them, loaded all the time</span>' +
      '</div>',
      2600, '', 'window', UI.ghost('Billed', -60, 1250, 460));
    const q = this.v.q;
    this.k = q('.sl-k').style; this.t = q('.sl-t').style;
    this.pl = q('.sl-pl').style; this.pr = q('.sl-pr').style;
    this.l = [...kit.stage.querySelectorAll('.sl-l')].map(e => e.style);
    this.d = [...kit.stage.querySelectorAll('.sl-d')].map(e => e.style);
    this.n1 = q('.sl-n1').style; this.n2 = q('.sl-n2').style;
    this.v1 = q('.sl-v1'); this.v2 = q('.sl-v2');
    this.g1 = q('.sl-g1').style; this.g2 = q('.sl-g2').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.14, 0.44));
    UI.slam(this.t, t, 0.52, 0.22, -1.2, 1.5);
    UI.slam(this.pl, t, 1.0, 0.26, -0.6, 1.3);
    UI.slam(this.pr, t, 1.2, 0.26, 0.6, 1.3);
    // nine lit experts on the left: they pulse, because they are the ones doing the arithmetic
    this.l.forEach((st, i) => {
      const a = 1.35 + i * 0.045, p = seg(t, a, a + 0.14);
      st.opacity = p;
      st.background = p > 0 ? 'var(--main)' : 'transparent';
      st.borderColor = 'var(--main)';
      const b = p >= 1 ? 1 + 0.06 * Math.sin(t * 5 + i * 0.7) : 0.5 + 0.5 * eob(p, 1.5);
      st.transform = 'scale(' + b.toFixed(3) + ')';
    });
    // every one of the 256 on the right stays warm, because the next token could land anywhere
    this.d.forEach((st, i) => {
      const a = 2.9 + (i % 16) * 0.012 + Math.floor(i / 16) * 0.03, p = seg(t, a, a + 0.2);
      st.opacity = p;
      st.background = 'color-mix(in srgb, var(--accent) ' + Math.round(26 + 16 * Math.sin(t * 2.2 + i * 0.35)) + '%, #fff)';
      st.borderColor = 'color-mix(in srgb, var(--accent) 55%, var(--ground))';
      st.transform = 'scale(' + (0.4 + 0.6 * eo(p)).toFixed(3) + ')';
    });
    UI.slam(this.n1, t, 1.9, 0.2, -1.2, 1.5);
    UI.slam(this.n2, t, 4.2, 0.2, 1.2, 1.5);
    this.v1.style.opacity = eo(seg(t, 2.0, 2.2));
    this.v2.style.opacity = eo(seg(t, 4.3, 4.5));
    UI.pop(this.g1, t, 2.45, -0.8, 60);
    UI.pop(this.g2, t, 5.1, 0.8, 60);
    UI.punch(this.v.roll, t, [1.0, 1.9, 4.2], 0.042);
  },
});
