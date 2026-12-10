const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the left: two locks, classic + ML-KEM, give one session key; the hammer fails on each
const KEYS = [
  { t: 0, cx: -560, cy: 960, z: 1.06, r: -5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.6, from: 0.42, cx: 540, cy: 975, z: 1.04, r: 0 },
  { t: 7.0, from: 6.6, cx: 540, cy: 2300, z: 1.05, r: 3, ease: kit.ei },
];
kit.scene('hybrid', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:330px;gap:12px">' +
        '<span class="sub hy-k">The fix</span>' +
        '<span class="line pink hy-h1" style="font-size:110px">Hybrid</span>' +
        '<span class="line hy-h2" style="font-size:110px">key exchange</span>' +
      '</div>' +
      '<div class="hn-w hy-l1" style="left:170px;top:660px;width:190px">' + UI.img(kit, 'padlock.webp', '', 'width:190px') + '</div>' +
      '<div class="hn-w hy-l2" style="left:720px;top:660px;width:190px">' + UI.img(kit, 'padlock.webp', '', 'width:190px') + '</div>' +
      '<div class="words" style="left:120px;top:990px"><span class="tape bl hy-t1" style="font-size:52px;transform-origin:50% 50%">Classic</span></div>' +
      '<div class="words" style="left:680px;top:990px"><span class="tape pk hy-t2" style="font-size:52px;transform-origin:50% 50%">ML-KEM</span></div>' +
      '<span class="hn-plus hy-pl" style="left:500px;top:740px">+</span>' +
      UI.anim(kit, 'hammer', 'hy-hm', 'left:0;top:0', 300) +
      '<div class="words" style="left:0;top:680px;width:1080px;align-items:center"><span class="stamp solid hy-s" style="position:relative;font-size:80px;transform-origin:50% 50%">Must break both</span></div>' +
      '<div class="words" style="left:100px;top:1110px"><span class="tag hy-tg" style="font-size:32px">ML-KEM · NIST standard, 2024</span></div>',
      2600, '', 'spot', UI.ghost('Hybrid', -60, 1400, 460));
    const q = this.v.q;
    this.k = q('.hy-k').style; this.l1 = q('.hy-l1').style; this.l2 = q('.hy-l2').style;
    this.t1 = q('.hy-t1').style; this.t2 = q('.hy-t2').style; this.pl = q('.hy-pl').style;
    this.hm = q('.hy-hm').style; this.s = q('.hy-s').style; this.tg = q('.hy-tg').style;
    this.h1 = UI.letters(q('.hy-h1'), 91, 0.35, 0.3); this.h2 = UI.letters(q('.hy-h2'), 92, 0.6, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    // the locks land, then lean in towards each other
    const lean = eio(seg(t, 2.3, 2.7));
    const p1 = UI.pop(this.l1, t, 1.1, -4, 260), p2 = UI.pop(this.l2, t, 1.3, 4, 260);
    if (p1 >= 1) this.l1.transform = 'translateX(' + (lean * 70).toFixed(1) + 'px) rotate(' + (-4 + lean * 4) + 'deg)';
    if (p2 >= 1) this.l2.transform = 'translateX(' + (-lean * 70).toFixed(1) + 'px) rotate(' + (4 - lean * 4) + 'deg)';
    UI.slam(this.t1, t, 1.5, 0.22, -4, 1.6);
    UI.slam(this.t2, t, 1.7, 0.22, 3, 1.6);
    UI.slam(this.pl, t, 2.7, 0.22, 0, 1.8);
    UI.pop(this.tg, t, 2.1, -1, 80);
    // the hammer tries the left lock, then the right; neither gives
    const hits = [3.5, 4.3];
    const on = t >= 3.2 && t < 4.9;
    this.hm.opacity = on ? 1 - seg(t, 4.7, 4.9) : 0;
    const side = t < 3.95 ? 0 : 1, x = side ? 760 : 200, h = hits[side];
    const sw = t < h ? -40 + 50 * ei(seg(t, h - 0.3, h)) : 10 - 20 * eo(seg(t, h, h + 0.3));
    this.hm.transform = 'translate(' + x + 'px,600px) rotate(' + sw.toFixed(1) + 'deg)';
    UI.frame(this.hm, t);
    const jol = (st, a, base) => { const d = t - a; if (d > 0 && d < 0.3) st.transform = 'translateX(' + base + 'px) translate(' + (Math.sin(d * 90) * 10 * (1 - d / 0.3)).toFixed(1) + 'px,0)'; };
    jol(this.l1, hits[0], (lean * 70).toFixed(1)); jol(this.l2, hits[1], (-lean * 70).toFixed(1));
    UI.slam(this.s, t, 5.0, 0.24, -5, 1.8);
    UI.punch(this.v.roll, t, [2.7, hits[0], hits[1], 5.0], 0.045);
  },
});
