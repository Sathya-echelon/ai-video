const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the right: the padlock asks VERIFIED? and the answer is stamped NO; drops away downward
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.6, from: 0.5, cx: 540, cy: 980, z: 1.04, r: 0 },
  { t: 6.0, from: 5.6, cx: 540, cy: 2300, z: 1.04, r: -3, ease: kit.ei },
];
kit.scene('verify', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:330px;width:880px;gap:8px">' +
        '<span class="sub vf-k">An agent can’t verify</span>' +
        '<span class="line pink vf-h" style="font-size:120px">A promise</span>' +
      '</div>' +
      UI.img(kit, 'padlock.webp', 'vf-pl', 'left:390px;top:600px;width:300px') +
      '<div class="words" style="left:96px;top:700px;width:300px"><span class="node vf-q" style="font-size:46px;transform-origin:50% 50%">Verified?</span></div>' +
      '<span class="stamp vf-s" style="left:720px;top:760px;font-size:120px;transform-origin:50% 50%">No</span>' +
      '<div class="words" style="left:90px;top:1150px;width:820px;gap:16px">' +
        '<span class="tag vf-t1">An admin key looks like the goal</span>' +
        '<span class="tape bl vf-t2" style="font-size:56px;transform-origin:0 50%">Game beats real work</span>' +
      '</div>',
      2600, '', 'spot', UI.ghost('Promise', -60, 1340, 440));
    const q = this.v.q;
    this.k = q('.vf-k').style; this.pl = q('.vf-pl').style; this.qq = q('.vf-q').style; this.s = q('.vf-s').style;
    this.t1 = q('.vf-t1').style; this.t2 = q('.vf-t2').style;
    this.hl = UI.letters(q('.vf-h'), 61, 0.45, 0.35);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.reveal(this.hl, t);
    UI.pop(this.pl, t, 0.9, -4, 240);
    // the padlock shakes when it can't answer
    const sh = t > 2.0 ? Math.exp(-(t - 2.0) * 5) : 0;
    if (t >= 1.22) this.pl.transform = 'rotate(' + (-4 + Math.sin(t * 40) * 6 * sh).toFixed(2) + 'deg)';
    UI.slam(this.qq, t, 1.4, 0.22, -3, 1.5);
    UI.slam(this.s, t, 2.0, 0.24, 8, 1.8);
    UI.pop(this.t1, t, 3.0, -1, 80);
    UI.slam(this.t2, t, 3.9, 0.24, -2, 1.6);
    UI.punch(this.v.roll, t, [2.0, 3.9], 0.05);
  },
});
