const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the left onto the appeals court; tilt down to what the publishers allege
const KEYS = [
  { t: 0, cx: -560, cy: 960, z: 1.06, r: -5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.42, cx: 540, cy: 966, z: 1.03, r: 0 },
  { t: 5.05, from: 4.6, cx: 540, cy: 1960, z: 1.0, r: 1 },
  { t: 9.6, from: 5.05, cx: 540, cy: 1966, z: 1.03, r: 0 },
  { t: 10.0, from: 9.6, cx: 540, cy: 3200, z: 1.05, r: -4, ease: kit.ei },
];
kit.scene('court', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="lt ct-lt" style="left:90px;top:330px"><b>US appeals court · 2nd Cir.</b><span>4 Dec 2026 · 2-1 vote</span></div>' +
      '<div class="cl-w ct-ch" style="left:110px;top:560px;width:860px">' + UI.img(kit, 'bank.webp', '', 'width:860px') + '</div>' +
      '<div class="cl-w ct-gv" style="left:700px;top:820px;width:300px">' + UI.anim(kit, 'gavel', '', 'position:relative', 300) + '</div>' +
      '<div class="words" style="left:90px;top:1100px"><span class="tape bl ct-a" style="font-size:54px;transform-origin:50% 50%">Raw Story + AlterNet</span></div>' +
      '<div class="words" style="left:300px;top:1200px"><span class="tape ct-o" style="font-size:54px;transform-origin:50% 50%">v. OpenAI</span></div>' +
      '<div class="words" style="left:0;top:770px;width:1080px;align-items:center"><span class="stamp solid ct-rv" style="position:relative;font-size:84px;transform-origin:50% 50%">Lawsuit revived</span></div>' +
      '<div class="words" style="left:90px;top:1330px;gap:12px">' +
        '<span class="sub ct-k" style="font-size:40px">The publishers allege</span>' +
        '<span class="line ct-h1" style="font-size:140px">Bylines</span>' +
        '<span class="line pink ct-h2" style="font-size:140px">stripped</span>' +
        '<span class="sub ct-k2" style="font-size:36px">+ copyright notices</span>' +
      '</div>' +
      '<div class="words" style="left:0;top:1880px;width:1080px;align-items:center"><span class="stamp ct-s" style="position:relative;font-size:78px;text-align:center;transform-origin:50% 50%">Alleged -<br>not decided</span></div>' +
      '<div class="words" style="left:110px;top:2180px"><span class="tag ct-tg" style="font-size:36px">Nothing is proven yet</span></div>',
      3400, '', 'spot', UI.ghost('Court', -60, 1060, 440));
    const q = this.v.q;
    this.lt = q('.ct-lt').style; this.ch = q('.ct-ch').style; this.gv = q('.ct-gv').style; this.gs = q('.ct-gv .spr').style;
    this.a = q('.ct-a').style; this.o = q('.ct-o').style; this.rv = q('.ct-rv').style;
    this.k = q('.ct-k').style; this.k2 = q('.ct-k2').style; this.s = q('.ct-s').style; this.tg = q('.ct-tg').style;
    this.h1 = UI.letters(q('.ct-h1'), 21, 5.35, 0.35); this.h2 = UI.letters(q('.ct-h2'), 22, 5.75, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.card(this.lt, t, 0.45, 99, -2, -160);
    UI.pop(this.ch, t, 0.7, -1, 300);
    UI.pop(this.gv, t, 1.2, 4, 240); UI.frame(this.gs, t);
    UI.slam(this.a, t, 1.9, 0.22, -4, 1.7);
    UI.slam(this.o, t, 2.4, 0.22, 3, 1.7);
    UI.slam(this.rv, t, 3.2, 0.24, -5, 1.8);
    this.k.opacity = eo(seg(t, 5.05, 5.3));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    this.k2.opacity = eo(seg(t, 6.4, 6.7));
    UI.slam(this.s, t, 7.3, 0.24, -4, 1.8);
    UI.pop(this.tg, t, 8.2, -1, 90);
    for (const st of [this.lt, this.ch, this.gv, this.a, this.o, this.rv]) UI.out(st, t, 4.6, 0.3);
    UI.punch(this.v.roll, t, [1.9, 2.4, 3.2, 7.3], 0.045);
  },
});
