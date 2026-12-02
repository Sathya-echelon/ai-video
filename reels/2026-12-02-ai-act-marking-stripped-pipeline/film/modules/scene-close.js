const { seg, eo, ei, eio, eob, lerp } = kit;
// back on the empty panel, the cursor goes for Verify; pulls back for the end card
const KEYS = [
  { t: 0, cx: 1680, cy: 930, z: 1.07, r: 4 },
  { t: 0.42, from: 0, cx: 540, cy: 930, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.6, from: 0.5, cx: 540, cy: 942, z: 1.04, r: 0 },
  { t: 4.0, from: 3.6, cx: 540, cy: 952, z: 1.22, r: -3, ease: kit.ei },
];
kit.scene('close', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:318px;width:900px;align-items:flex-start;gap:4px">' +
        '<span class="sub cl-k">Tonight</span>' +
        '<span class="line m cl-h1">Check one</span>' +
        '<span class="line s pink cl-h2" style="font-size:96px">published asset</span>' +
      '</div>' +
      '<div class="ac-pan cl-pan" style="left:120px;top:664px;width:800px;height:330px">' +
        '<div class="ac-hd">asset-4417.png</div>' +
        '<div class="ac-none cl-non" style="top:138px">No credentials found</div>' +
        '<div class="ac-btn cl-btn" style="left:506px;top:222px;width:252px;height:72px">Verify</div>' +
      '</div>' +
      UI.img(kit, 'point.webp', 'cl-pt', 'left:296px;top:896px;width:340px') +
      '<div class="words" style="left:120px;top:1056px;width:860px;align-items:flex-start"><span class="tag cl-tg">Find out what your pipeline does</span></div>',
      2600, '', 'dark', UI.ghost('Verify', -80, 1190, 460));
    const q = this.v.q;
    this.k = q('.cl-k').style; this.h1 = q('.cl-h1'); this.h2 = q('.cl-h2');
    this.pan = q('.cl-pan').style; this.non = q('.cl-non').style;
    this.btn = q('.cl-btn').style; this.pt = q('.cl-pt').style; this.tg = q('.cl-tg').style;
    this.l1 = UI.letters(this.h1, 71, 0.42, 0.28);
    this.l2 = UI.letters(this.h2, 72, 0.68, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.16, 0.42));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    const p = seg(t, 1.0, 1.35);
    this.pan.opacity = p > 0 ? 1 : 0;
    this.pan.transform = 'translateY(' + ((1 - eob(p, 1.3)) * 110).toFixed(1) + 'px) rotate(' + lerp(2, -0.5, eo(p)) + 'deg)';
    this.non.opacity = eo(seg(t, 1.3, 1.6)).toFixed(3);
    UI.pop(this.pt, t, 1.85, -4, 220);
    // the button lights up under the cursor
    const hit = seg(t, 2.5, 2.62);
    this.btn.background = hit > 0.5 ? 'var(--main)' : 'var(--accent)';
    this.btn.transform = 'scale(' + (1 - 0.06 * Math.exp(-Math.max(0, t - 2.5) * 9)).toFixed(3) + ')';
    UI.pop(this.tg, t, 2.9, -1, -60);
    UI.punch(this.v.roll, t, [2.5], 0.05);
  },
});
