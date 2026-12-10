const { seg, eo, ei, eio, eob, lerp } = kit;
// sweeps in from the left: two laptops swap numbers in the open and both end up holding the same key
const KEYS = [
  { t: 0, cx: -560, cy: 960, z: 1.06, r: -5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.6, from: 0.42, cx: 540, cy: 975, z: 1.04, r: 0 },
  { t: 6.0, from: 5.6, cx: 540, cy: 2300, z: 1.05, r: -3, ease: kit.ei },
];
kit.scene('exchange', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:340px;gap:14px">' +
        '<span class="sub ex-k" style="font-size:38px">Every connection starts with</span>' +
        '<span class="line ex-h" style="font-size:96px">A key exchange</span>' +
      '</div>' +
      '<div class="hn-w ex-l1" style="left:40px;top:640px;width:400px">' + UI.img(kit, 'laptop.webp', '', 'width:400px') + '</div>' +
      '<div class="hn-w ex-l2" style="left:640px;top:640px;width:400px">' + UI.img(kit, 'laptop.webp', 'hn-mir', 'width:400px') + '</div>' +
      '<span class="hn-pk ex-n1" style="left:0;top:0">4821</span>' +
      '<span class="hn-pk p ex-n2" style="left:0;top:0">9377</span>' +
      '<div class="words" style="left:0;top:560px;width:1080px;align-items:center"><span class="tag ex-tg" style="position:relative;font-size:34px;align-self:center">Public math</span></div>' +
      '<div class="hn-w ex-k1" style="left:170px;top:1010px;width:120px">' + UI.img(kit, 'key.webp', '', 'width:120px') + '</div>' +
      '<div class="hn-w ex-k2" style="left:790px;top:1010px;width:120px">' + UI.img(kit, 'key.webp', '', 'width:120px') + '</div>' +
      '<svg class="art" viewBox="0 0 1080 2600" preserveAspectRatio="none"><path class="pk-line ex-w" d="M300 1130 C420 1230 660 1230 780 1130"/></svg>' +
      '<div class="words" style="left:0;top:1270px;width:1080px;align-items:center"><span class="stamp ex-s" style="position:relative;font-size:70px;transform-origin:50% 50%">One secret key</span></div>',
      2600, '', 'soft', UI.ghost('Exchange', -60, 1500, 400));
    const q = this.v.q;
    this.k = q('.ex-k').style; this.l1 = q('.ex-l1').style; this.l2 = q('.ex-l2').style;
    this.n1 = q('.ex-n1').style; this.n2 = q('.ex-n2').style; this.tg = q('.ex-tg').style;
    this.k1 = q('.ex-k1').style; this.k2 = q('.ex-k2').style; this.s = q('.ex-s').style;
    this.w = UI.draw(q('.ex-w'));
    this.hl = UI.letters(q('.ex-h'), 51, 0.45, 0.45);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45));
    UI.reveal(this.hl, t);
    UI.pop(this.l1, t, 0.6, -3, 260);
    UI.pop(this.l2, t, 0.8, 3, 260);
    // numbers cross in the open, each ends on the other laptop
    const travel = (st, a, x0, x1, y) => {
      const p = eio(seg(t, a, a + 0.9));
      st.opacity = t >= a ? 1 - seg(t, 3.1, 3.3) : 0;
      st.transform = 'translate(' + lerp(x0, x1, p).toFixed(1) + 'px,' + (y - Math.sin(p * Math.PI) * 120).toFixed(1) + 'px) rotate(' + (Math.sin(p * Math.PI) * 6).toFixed(2) + 'deg)';
    };
    travel(this.n1, 1.35, 170, 800, 760);
    travel(this.n2, 1.55, 800, 170, 820);
    UI.pop(this.tg, t, 1.7, -2, -80);
    UI.pop(this.k1, t, 2.75, -10, 220);
    UI.pop(this.k2, t, 2.95, 10, 220);
    this.w(eo(seg(t, 3.25, 3.7)));
    UI.slam(this.s, t, 3.85, 0.24, -4, 1.75);
    UI.punch(this.v.roll, t, [2.75, 2.95, 3.85], 0.04);
  },
});
