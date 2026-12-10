const { seg, eo, ei, eio, eob, lerp } = kit;
// sweeps in from the left onto the joint statement, tilts down to what it said, drops out below
const KEYS = [
  { t: 0, cx: -560, cy: 960, z: 1.06, r: -5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.0, from: 0.42, cx: 540, cy: 965, z: 1.03, r: 0 },
  { t: 4.5, from: 4.0, cx: 540, cy: 1960, z: 1.0, r: 1 },
  { t: 8.6, from: 4.5, cx: 540, cy: 1965, z: 1.03, r: 0 },
  { t: 9.0, from: 8.6, cx: 540, cy: 3200, z: 1.05, r: -4, ease: kit.ei },
];
kit.scene('statement', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="lt st-lt" style="left:100px;top:350px"><b>Joint statement</b><span>5 Dec 2026</span></div>' +
      '<div class="hn-w st-doc" style="left:320px;top:560px;width:440px">' + UI.img(kit, 'statement.webp', '', 'width:440px') + '</div>' +
      '<div class="words" style="left:110px;top:720px"><span class="tape bl st-a" style="font-size:72px;transform-origin:50% 50%">Anthropic</span></div>' +
      '<div class="words" style="left:540px;top:900px"><span class="tape pk st-o" style="font-size:72px;transform-origin:50% 50%">OpenAI</span></div>' +
      '<div class="words" style="left:100px;top:1390px;width:900px;gap:14px">' +
        '<span class="sub st-k1" style="font-size:40px">Testing unreleased models</span>' +
        '<span class="line pink st-h" style="font-size:130px">Weak spots</span>' +
        '<span class="sub st-k2" style="font-size:40px">in some internet crypto</span>' +
      '</div>' +
      '<div class="words" style="left:0;top:1790px;width:1080px;align-items:center"><span class="stamp st-s" style="position:relative;font-size:78px;text-align:center;transform-origin:50% 50%">Algorithms<br>not disclosed</span></div>' +
      '<div class="words" style="left:130px;top:2090px"><span class="tag st-tg" style="font-size:36px">No immediate threat, they say</span></div>',
      3400, '', 'spot', UI.ghost('Statement', -60, 1100, 380));
    const q = this.v.q;
    this.lt = q('.st-lt').style; this.doc = q('.st-doc').style; this.a = q('.st-a').style; this.o = q('.st-o').style;
    this.k1 = q('.st-k1').style; this.k2 = q('.st-k2').style; this.s = q('.st-s').style; this.tg = q('.st-tg').style;
    this.hl = UI.letters(q('.st-h'), 31, 4.75, 0.45);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.card(this.lt, t, 0.45, 99, -2, -160);
    UI.pop(this.doc, t, 0.75, -4, 280);
    UI.slam(this.a, t, 1.45, 0.22, -6, 1.7);
    UI.slam(this.o, t, 1.95, 0.22, 4, 1.7);
    this.k1.opacity = eo(seg(t, 4.5, 4.8));
    UI.reveal(this.hl, t);
    this.k2.opacity = eo(seg(t, 5.3, 5.6));
    UI.slam(this.s, t, 6.2, 0.24, -5, 1.8);
    UI.pop(this.tg, t, 7.25, -1, 90);
    UI.punch(this.v.roll, t, [1.45, 1.95, 6.2], 0.045);
  },
});
