const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the right, holds on READ, then one hard tear into WROTE
const KEYS = [
  { t: 0, cx: 1640, cy: 940, z: 1.06, r: 4 },
  { t: 0.45, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 2.0, from: 0.5, cx: 540, cy: 944, z: 1.01, r: 0 },
  { t: 2.3, from: 2.0, cx: 540, cy: 950, z: 1.07, r: 0, ease: kit.eox },
  { t: 4.6, from: 2.35, cx: 544, cy: 956, z: 1.03, r: 0 },
  { t: 5.0, from: 4.6, cx: 540, cy: -140, z: 1.08, r: -4, ease: kit.ei },
];
const SWAP = 2.06;
kit.scene('read', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:0;top:424px;width:1080px;align-items:center">' +
        '<span class="sub rd-k">You asked it to</span></div>' +
      '<div class="words" style="left:0;top:760px;width:1080px;align-items:center">' +
        '<span class="line rd-w1" style="font-size:224px">Read</span></div>' +
      '<div class="words" style="left:0;top:760px;width:1080px;align-items:center">' +
        '<span class="line pink rd-w2" style="font-size:224px">Wrote</span></div>' +
      '<div class="words" style="left:0;top:1080px;width:1080px;align-items:center">' +
        '<span class="sub rd-k2">Reading wrote the index</span></div>' +
      UI.img(kit, 'redpen.webp', 'rd-pn', 'left:618px;top:1300px;width:300px'),
      2400, '', 'spot', UI.ghost('Index', -70, 1240, 460));
    const q = this.v.q;
    this.k = q('.rd-k').style; this.k2 = q('.rd-k2').style; this.pn = q('.rd-pn').style;
    this.w1 = q('.rd-w1').style; this.w2 = q('.rd-w2').style;
    this.n = kit.vnoise(61);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    // one tear, one swap: the word is displaced for 0.2 s and comes back as the other word
    const d = Math.abs(t - SWAP), tear = d < 0.1 ? 1 - d / 0.1 : 0;
    const dx = tear * this.n(t * 40) * 110, blur = tear * 7;
    const shown = t >= SWAP ? 1 : 0;
    const style = 'translateX(' + dx.toFixed(1) + 'px) skewX(' + (tear * 5).toFixed(2) + 'deg)';
    this.w1.opacity = (t >= 0.55 ? 1 : 0) * (1 - shown);
    this.w2.opacity = shown;
    this.w1.transform = style; this.w2.transform = style;
    this.w1.filter = blur > 0.3 ? 'blur(' + blur.toFixed(1) + 'px)' : 'none';
    this.w2.filter = this.w1.filter;
    this.k2.opacity = eo(seg(t, 2.5, 2.85));
    UI.pop(this.pn, t, 3.2, 4, 230);
    UI.punch(this.v.roll, t, [SWAP, 3.2], 0.05);
  },
});
