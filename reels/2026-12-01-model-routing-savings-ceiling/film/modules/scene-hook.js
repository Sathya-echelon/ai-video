const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is already mid-action: the camera is easing out while the parameter count still climbs
const KEYS = [
  { t: 0, cx: 540, cy: 910, z: 1.08, r: -2.4 },
  { t: 0.7, from: 0.05, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.55, from: 0.75, cx: 540, cy: 924, z: 1.03, r: 1 },
  { t: 5.0, from: 4.55, cx: 1660, cy: 924, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px;gap:8px">' +
        '<span class="sub hk-k">A model that refuses</span>' +
        '<span class="line m hk-h1">It never</span>' +
        '<span class="line m pink hk-h2">answers</span>' +
      '</div>' +
      '<div class="clip hk-cd" style="left:120px;top:724px;width:820px;height:282px;gap:14px">' +
        '<span class="lbl">Open model card</span>' +
        '<span class="blk" style="font-size:48px">Nemotron 3.5 Decision</span>' +
        '<div style="display:flex;align-items:flex-end;justify-content:space-between;width:100%">' +
          '<span class="b7 hk-pl" style="font-size:34px;letter-spacing:.1em;text-transform:uppercase;padding-bottom:16px">Parameters</span>' +
          '<span class="num pink hk-n" style="font-size:96px">8 B</span>' +
        '</div>' +
      '</div>' +
      '<span class="stamp hk-s" style="left:520px;top:928px;font-size:66px;transform-origin:50% 50%">On purpose</span>' +
      UI.img(kit, 'computer.webp', 'hk-cp', 'left:120px;top:1090px;width:310px') +
      UI.anim(kit, 'handmouse', 'hk-hm', 'left:560px;top:1200px', 380),
      2600, '', 'window', UI.ghost('Never', -70, 1270, 470));
    const q = this.v.q;
    this.k = q('.hk-k').style; this.h1 = q('.hk-h1'); this.h2 = q('.hk-h2');
    this.cd = q('.hk-cd').style; this.n = q('.hk-n'); this.pl = q('.hk-pl').style;
    this.cp = q('.hk-cp').style; this.hm = q('.hk-hm').style; this.s = q('.hk-s').style;
    this.l1 = UI.letters(this.h1, 31, -0.55, 0.42);
    this.l2 = UI.letters(this.h2, 32, -0.5, 0.42);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.hm, t);
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    this.k.opacity = eo(seg(t, -0.4, 0.2));
    this.cd.opacity = 1;
    this.cd.transform = 'rotate(' + (-0.5 + 0.25 * Math.sin(t * 0.85)).toFixed(3) + 'deg)';
    this.pl.opacity = eo(seg(t, 0.05, 0.4));
    // the count finishes before frame 0: the poster frame is the thumbnail and must read 8 B,
    // never a half-counted figure
    this.n.textContent = Math.round(lerp(1, 8, eo(seg(t, -0.9, -0.05)))) + ' B';
    UI.pop(this.cp, t, 0.95, -6, 250);
    UI.pop(this.hm, t, 1.3, 3, 220);
    UI.slam(this.s, t, 2.5, 0.24, -5, 1.75);
    UI.punch(this.v.roll, t, [2.5], 0.05);
  },
});
