const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left onto the number, holds, drops away downwards
const KEYS = [
  { t: 0, cx: -560, cy: 910, z: 1.06, r: 4 },
  { t: 0.46, from: 0, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.5, from: 0.54, cx: 540, cy: 924, z: 1.03, r: 0 },
  { t: 7.0, from: 6.5, cx: 540, cy: 2260, z: 1.06, r: -3, ease: kit.ei },
];
kit.scene('ratio', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px"><span class="sub ra-k">RouteLLM research</span></div>' +
      '<div class="words" style="left:120px;top:392px;width:840px"><span class="num pink ra-n" style="font-size:210px">3.66x</span></div>' +
      '<div class="words" style="left:120px;top:632px;width:840px"><span class="sub ra-k2">cheaper per request</span></div>' +
      '<svg class="art ra-sv"><ellipse class="pk-line ra-el" cx="420" cy="486" rx="330" ry="120" transform="rotate(-4 420 486)"/></svg>' +
      '<div class="rtrow ra-r0" style="left:120px;top:800px;width:800px;height:88px">' +
        '<span class="rtmono">Quality held vs GPT-4</span><span class="blk ra-v0" style="font-size:42px">95%</span>' +
      '</div>' +
      '<div class="rtrow ra-r1" style="left:120px;top:904px;width:800px;height:88px">' +
        '<span class="rtmono">Measured on</span><span class="blk" style="font-size:42px">MT-Bench</span>' +
      '</div>' +
      '<div class="words" style="left:120px;top:1030px;width:700px"><span class="tag ra-tg">Table 6 ' + '·' + ' arXiv 2406.18665</span></div>' +
      '<div class="words" style="left:120px;top:1420px;width:700px"><span class="tag ra-tg2">Benchmark traffic, not yours</span></div>' +
      UI.anim(kit, 'pen', 'ra-pn', 'left:600px;top:1180px', 330),
      2520, '', 'soft', UI.ghost('Ratio', -70, 1290, 460));
    const q = this.v.q;
    this.k = q('.ra-k').style; this.k2 = q('.ra-k2').style;
    this.n = q('.ra-n'); this.el = UI.draw(q('.ra-el'));
    this.r = [0, 1].map(i => q('.ra-r' + i).style);
    this.tg = q('.ra-tg').style; this.tg2 = q('.ra-tg2').style; this.pn = q('.ra-pn').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.pn, t);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    // the ratio counts up, then gets ringed in pink
    const c = eo(seg(t, 0.45, 2.1));
    this.n.textContent = lerp(1.0, 3.66, c).toFixed(2) + 'x';
    this.n.style.opacity = eo(seg(t, 0.3, 0.55));
    this.k2.opacity = eo(seg(t, 2.1, 2.4));
    this.el(eo(seg(t, 2.35, 3.0)));
    UI.slam(this.r[0], t, 3.3, 0.22, -0.8, 1.45);
    UI.slam(this.r[1], t, 3.85, 0.22, 0.8, 1.45);
    UI.pop(this.tg, t, 4.4, -1, -70);
    UI.pop(this.pn, t, 4.9, 5, 230);
    UI.pop(this.tg2, t, 5.5, -1, 70);
    UI.punch(this.v.roll, t, [3.3, 3.85], 0.045);
  },
});
