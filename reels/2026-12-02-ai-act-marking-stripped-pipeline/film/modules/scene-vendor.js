const { seg, eo, ei, eio, eob, lerp } = kit;
// slides in from the left, the drawer swallows the obligation, whips out right
const KEYS = [
  { t: 0, cx: -620, cy: 940, z: 1.06, r: -4 },
  { t: 0.42, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.5, cx: 540, cy: 950, z: 1.03, r: 1 },
  { t: 5.0, from: 4.6, cx: 1660, cy: 950, z: 1.07, r: 5, ease: kit.ei },
];
kit.scene('vendor', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:318px;width:880px;align-items:flex-start;gap:8px">' +
        '<span class="sub vd-k">What most teams did</span>' +
        '<span class="line m vd-h1">Vendor</span>' +
        '<span class="line m pink vd-h2">Problem</span>' +
      '</div>' +
      UI.anim(kit, 'cabinet', 'vd-cb', 'left:566px;top:700px', 390) +
      '<div class="words" style="left:160px;top:826px;width:380px;align-items:flex-start;gap:16px">' +
        '<span class="node vd-c1">Marking</span>' +
        '<span class="node ac-nb vd-c2">Detection</span>' +
      '</div>' +
      '<div class="words" style="left:160px;top:1046px;width:420px;align-items:flex-start"><span class="tag vd-tg">Someone else ships it</span></div>' +
      '<div class="words" style="left:150px;top:1226px;width:620px;align-items:flex-start"><span class="stamp vd-s" style="position:relative;font-size:84px;transform-origin:0 50%">Filed</span></div>',
      2600, '', 'soft', UI.ghost('Filed', -60, 1200, 480));
    const q = this.v.q;
    this.k = q('.vd-k').style; this.h1 = q('.vd-h1'); this.h2 = q('.vd-h2');
    this.cb = q('.vd-cb').style; this.c1 = q('.vd-c1').style; this.c2 = q('.vd-c2').style;
    this.tg = q('.vd-tg').style; this.s = q('.vd-s').style;
    this.l1 = UI.letters(this.h1, 43, 0.45, 0.3);
    this.l2 = UI.letters(this.h2, 44, 0.78, 0.32);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.cb, t);
    this.k.opacity = eo(seg(t, 0.18, 0.46));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.cb, t, 1.35, 4, 250);
    // the two cards fly right and drop into the drawer
    const i1 = seg(t, 1.05, 1.3), i2 = seg(t, 1.3, 1.55);
    const f1 = seg(t, 2.0, 2.5), f2 = seg(t, 2.25, 2.75);
    this.c1.opacity = (i1 * (1 - seg(t, 2.38, 2.52))).toFixed(3);
    this.c2.opacity = (i2 * (1 - seg(t, 2.63, 2.77))).toFixed(3);
    this.c1.transform = 'translate(' + (eo(f1) * 430).toFixed(1) + 'px,' + ((eo(f1) * 60) + (1 - eob(i1, 1.4)) * 90).toFixed(1) + 'px) rotate(' + (f1 * 12).toFixed(1) + 'deg) scale(' + (lerp(0.7, 1, eob(i1, 1.5)) - 0.3 * f1).toFixed(3) + ')';
    this.c2.transform = 'translate(' + (eo(f2) * 400).toFixed(1) + 'px,' + ((eo(f2) * 40) + (1 - eob(i2, 1.4)) * 90).toFixed(1) + 'px) rotate(' + (f2 * -10).toFixed(1) + 'deg) scale(' + (lerp(0.7, 1, eob(i2, 1.5)) - 0.3 * f2).toFixed(3) + ')';
    UI.pop(this.tg, t, 2.95, -1, -60);
    UI.slam(this.s, t, 3.55, 0.24, -5, 1.8);
    UI.punch(this.v.roll, t, [2.45, 2.7, 3.55], 0.05);
  },
});
