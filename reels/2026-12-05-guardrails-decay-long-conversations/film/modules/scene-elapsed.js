const { seg, eo, ei, eob, lerp } = kit;
// a hard whip in, one held beat, a whip out right - the shortest scene in the film
const KEYS = [
  { t: 0, cx: 540, cy: 960, z: 1.15, r: 5 },
  { t: 0.45, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 2.6, from: 0.55, cx: 540, cy: 910, z: 1.03, r: 0 },
  { t: 3.0, from: 2.6, cx: 1640, cy: 910, z: 1.06, r: -4, ease: kit.ei },
];
kit.scene('elapsed', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:470px;width:844px"><span class="sub lg-k">Not the wording</span></div>' +
      '<div class="words" style="left:118px;top:570px;width:844px;gap:10px">' +
        '<span class="line lg-h1" style="font-size:92px">The length</span>' +
        '<span class="line pink lg-h2" style="font-size:92px">was the attack</span></div>' +
      UI.anim(kit, 'stopwatch', 'lg-sw', 'left:560px;top:830px', 280) +
      '<div class="strack lg-tk" style="left:900px;top:520px;height:560px"></div>' +
      '<div class="sthumb lg-th" style="left:900px;top:520px;height:380px"></div>',
      2000, '', 'dark', UI.ghost('Longer', -60, 1200, 480));
    const q = this.v.q;
    this.k = q('.lg-k').style; this.sw = q('.lg-sw').style; this.th = q('.lg-th').style;
    this.h1 = q('.lg-h1'); this.h2 = q('.lg-h2');
    this.l1 = UI.letters(this.h1, 71, 0.45, 0.26);
    this.l2 = UI.letters(this.h2, 72, 0.8, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.sw, t);
    this.k.opacity = eo(seg(t, 0.1, 0.35));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.sw, t, 0.9, -5, 220);
    // the scroll thumb shrinks as the conversation grows: the same text, a smaller share
    const g = eo(seg(t, 0.5, 2.6));
    this.th.height = lerp(380, 86, g).toFixed(1) + 'px';
    UI.punch(this.v.roll, t, [0.45], 0.05);
  },
});
