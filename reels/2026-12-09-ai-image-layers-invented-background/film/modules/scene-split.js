const { seg, eo, ei, eio, eob, lerp } = kit;
const KEYS = [
  { t: 0, cx: -620, cy: 960, z: 1.05, r: -4 },
  { t: 0.4, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.6, from: 0.4, cx: 540, cy: 990, z: 1.04, r: 0 },
  { t: 6.0, from: 5.6, cx: 540, cy: 2150, z: 1.0, r: 2, ease: kit.ei },
];
const SH = 'perspective(1800px) rotateX(52deg) rotateZ(-30deg)';
kit.scene('split', {
  init(kit) {
    const sheet = (cls, inner, bg) => '<div class="ly-sht ' + cls + '" style="left:150px;top:850px;width:520px;height:420px;' + (bg ? '' : 'background:none;box-shadow:none;') + 'transform-origin:50% 50%">' + inner + '</div>';
    this.v = UI.build(kit,
      '<div class="ly-tk sp-tk" style="left:240px;width:600px;top:290px"><div class="hd">Shipped · 8 Dec 2026</div><b>Nano Banana 3</b><small>Google’s image model</small></div>' +
      sheet('sp-bg', '<div class="ly-wl" style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 55% at 45% 38%, color-mix(in srgb, var(--accent) 8%, #fbf8f2), color-mix(in srgb, var(--accent) 22%, #ece6dc))"></div><div class="ly-fl" style="position:absolute;left:0;right:0;bottom:0;height:30%;background:linear-gradient(180deg, color-mix(in srgb, var(--second) 26%, #e6ddcf), color-mix(in srgb, var(--second) 38%, #ddd3c2))"></div>', 1) +
      sheet('sp-ob', '<div class="sp-obo" style="position:absolute;inset:0;border:6px dashed var(--accent)"></div>' + UI.bottle('', 'left:205px;top:60px', 110)) +
      sheet('sp-tx', '<div class="sp-txo" style="position:absolute;inset:0;border:6px dashed var(--main)"></div><div style="position:absolute;left:0;right:0;top:40px;text-align:center;font-family:Allenoire-400,serif;font-size:60px;color:var(--main);line-height:1">SUMMER SALE</div>') +
      '<span class="node sp-n1" style="position:absolute;left:620px;top:760px">Text</span>' +
      '<span class="node bl sp-n2" style="position:absolute;left:620px;top:1030px">Objects</span>' +
      '<span class="node pk sp-n3" style="position:absolute;left:520px;top:1290px">Background</span>' +
      '<div class="words" style="left:120px;top:1450px"><span class="sub sp-k">One flat image</span><span class="line sp-h" style="font-size:120px">3 layers</span></div>',
      3400, '', 'soft', UI.ghost('Layers', -60, 1500, 420));
    const q = this.v.q;
    this.tk = q('.sp-tk').style; this.bg = q('.sp-bg').style; this.ob = q('.sp-ob').style; this.tx = q('.sp-tx').style;
    this.obo = q('.sp-obo').style; this.txo = q('.sp-txo').style;
    this.n = ['.sp-n1', '.sp-n2', '.sp-n3'].map(s => q(s).style);
    this.k = q('.sp-k').style; this.h = UI.letters(q('.sp-h'), 12, 3.9, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.card(this.tk, t, 0.3, 99, -2, -160);
    const p = eio(seg(t, 1.6, 2.3));
    this.tx.transform = 'translateY(' + (-260 * p) + 'px) ' + SH;
    this.ob.transform = SH;
    this.bg.transform = 'translateY(' + (260 * p) + 'px) ' + SH;
    this.obo.opacity = this.txo.opacity = p.toFixed(3);
    UI.slam(this.n[0], t, 2.45, 0.2, -2, 1.5);
    UI.slam(this.n[1], t, 2.85, 0.2, 1.5, 1.5);
    UI.slam(this.n[2], t, 3.25, 0.2, -1.5, 1.5);
    this.k.opacity = eo(seg(t, 3.6, 3.9));
    UI.reveal(this.h, t);
    UI.punch(this.v.roll, t, [0.3, 2.45, 2.85, 3.25], 0.04);
  },
});
