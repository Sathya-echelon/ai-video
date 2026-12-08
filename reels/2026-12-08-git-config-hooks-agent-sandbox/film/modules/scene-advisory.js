const { seg, eo, ei, eio, eob, lerp } = kit;
// rises from below as the advisories stack, the newest landing hard on top
const KEYS = [
  { t: 0, cx: 540, cy: 2020, z: 1.08, r: 3 },
  { t: 0.5, from: 0, cx: 540, cy: 950, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.5, from: 0.55, cx: 545, cy: 964, z: 1.03, r: 0 },
  { t: 5.0, from: 4.5, cx: 1600, cy: 964, z: 1.06, r: 5, ease: kit.ei },
];
const ADV = (cls, y, n, id) =>
  '<div class="gxadv ' + cls + '" style="left:150px;top:' + y + 'px;width:742px"><small>' + n + '</small><b>' + id + '</b></div>';
kit.scene('advisory', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:152px;top:400px;width:820px;align-items:flex-start"><span class="sub ad-k">The advisory calls it</span></div>' +
      ADV('ad-a1', 1004, '01', 'GHSA-6hqx-gqrx-c5r2') +
      ADV('ad-a2', 874, '02', 'GHSA-pm7p-vphh-2cg7') +
      ADV('ad-a3 p', 744, '03', 'GHSA-j4hr-p3xr-v32q') +
      UI.img(kit, 'stamp.webp', 'ad-sp', 'left:734px;top:1398px;width:232px') +
      '<div class="words" style="left:138px;top:1148px;width:820px;gap:8px;align-items:flex-start">' +
        '<span class="line ad-h" style="font-size:96px">The third key</span>' +
        '<span class="sub ad-k2">past the same override</span>' +
      '</div>' +
      '<div class="words" style="left:152px;top:1414px;width:820px;align-items:flex-start"><span class="tag ad-tg">Patched in 2026.12.5</span></div>',
      2400, '', 'dark', UI.ghost('Third', -60, 1240, 470));
    const q = this.v.q;
    this.k = q('.ad-k').style; this.k2 = q('.ad-k2').style;
    this.a = [1, 2, 3].map(i => q('.ad-a' + i).style);
    this.sp = q('.ad-sp').style; this.tg = q('.ad-tg').style;
    this.h = UI.letters(q('.ad-h'), 71, 2.9, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    const AT = [0.95, 1.5, 2.15];
    for (let i = 0; i < 3; i++) UI.slam(this.a[i], t, AT[i], 0.22, i === 2 ? -2.2 : (i ? 1 : -1), i === 2 ? 1.9 : 1.5);
    UI.reveal(this.h, t);
    this.k2.opacity = eo(seg(t, 3.3, 3.6));
    UI.pop(this.sp, t, 3.05, -5, 230);
    UI.pop(this.tg, t, 3.9, -1, 70);
    UI.punch(this.v.roll, t, AT.concat([2.9]), 0.05);
  },
});
