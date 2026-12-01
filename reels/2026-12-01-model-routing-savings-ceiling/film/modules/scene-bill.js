const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above on the stack, tilts down to the formula, whips out right
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.07, r: -3 },
  { t: 0.46, from: 0, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.9, from: 0.54, cx: 540, cy: 924, z: 1.03, r: 0 },
  { t: 4.55, from: 3.9, cx: 540, cy: 2410, z: 1.0, r: 1 },
  { t: 8.5, from: 4.65, cx: 540, cy: 2424, z: 1.03, r: 0 },
  { t: 9.0, from: 8.5, cx: 1700, cy: 2424, z: 1.06, r: 5, ease: kit.ei },
];
const EQ = 'position:absolute;text-transform:uppercase;letter-spacing:.04em;transform-origin:0 50%';
kit.scene('bill', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px;gap:8px">' +
        '<span class="sub bi-k">Your bill stops being</span>' +
        '<span class="line s bi-h1">A weighted</span>' +
        '<span class="line s pink bi-h2">average</span>' +
      '</div>' +
      UI.anim(kit, 'books', 'bi-bk', 'left:560px;top:860px', 360) +
      '<div class="words" style="left:120px;top:900px;width:700px"><span class="tag bi-tg">Two rates, one bill</span></div>' +
      '<span class="stamp bi-s2" style="left:130px;top:1100px;font-size:64px;transform-origin:50% 50%">Not one price</span>' +
      '<div class="words" style="left:120px;top:1940px;width:840px"><span class="sub bi-k2">Cost per request</span></div>' +
      '<span class="line s bi-e0" style="position:absolute;left:120px;top:2012px;transform-origin:0 50%">Bill =</span>' +
      '<div class="rtrow bi-e1" style="left:120px;top:2180px;width:800px;height:100px;font-size:36px">' +
        '<span class="rtmono">Cheap rate</span><span class="kc bi-x1" style="font-size:34px">x</span>' +
        '<span class="node bl" style="font-size:32px">Easy share</span></div>' +
      '<span class="eq bi-pl" style="' + EQ + ';left:130px;top:2296px;font-size:66px">+</span>' +
      '<div class="rtrow bi-e2" style="left:120px;top:2376px;width:800px;height:100px;font-size:36px">' +
        '<span class="rtmono">Premium rate</span><span class="kc bi-x2" style="font-size:34px">x</span>' +
        '<span class="node pk" style="font-size:32px">Hard share</span></div>' +
      '<span class="stamp bi-s" style="left:130px;top:2566px;font-size:66px;transform-origin:50% 50%">The mix decides</span>' +
      UI.anim(kit, 'rulebook', 'bi-rb', 'left:620px;top:2556px', 290),
      3900, '', 'window', UI.ghost('Average', -80, 1270, 380));
    const q = this.v.q;
    this.k = q('.bi-k').style; this.h1 = q('.bi-h1'); this.h2 = q('.bi-h2');
    this.bk = q('.bi-bk').style; this.tg = q('.bi-tg').style; this.s2 = q('.bi-s2').style;
    this.k2 = q('.bi-k2').style; this.rb = q('.bi-rb').style;
    this.e = [0, 1, 2].map(i => q('.bi-e' + i).style);
    this.pl = q('.bi-pl').style;
    this.s = q('.bi-s').style;
    this.l1 = UI.letters(this.h1, 61, 0.32, 0.36);
    this.l2 = UI.letters(this.h2, 62, 0.6, 0.32);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.bk, t); UI.frame(this.rb, t + 0.3);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.bk, t, 1.15, 3, 240);
    UI.pop(this.tg, t, 1.95, -1, -70);
    UI.slam(this.s2, t, 2.65, 0.24, -4, 1.7);
    this.k2.opacity = eo(seg(t, 4.8, 5.1));
    // the formula builds a term at a time
    UI.slam(this.e[0], t, 5.2, 0.22, 0, 1.5);
    UI.slam(this.e[1], t, 5.95, 0.22, -0.8, 1.4);
    UI.slam(this.pl, t, 6.45, 0.2, 0, 1.6);
    UI.slam(this.e[2], t, 6.7, 0.22, 0.8, 1.4);
    UI.pop(this.rb, t, 7.3, 4, 220);
    UI.slam(this.s, t, 7.55, 0.24, -4, 1.7);
    UI.punch(this.v.roll, t, [2.65, 5.2, 5.95, 6.7, 7.55], 0.045);
  },
});
