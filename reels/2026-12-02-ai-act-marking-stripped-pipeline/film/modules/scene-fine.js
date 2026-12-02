const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above onto the text exemption, then the ceiling
const KEYS = [
  { t: 0, cx: 540, cy: -340, z: 1.08, r: -4 },
  { t: 0.42, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.5, cx: 540, cy: 956, z: 1.04, r: 1 },
  { t: 5.0, from: 4.6, cx: -680, cy: 956, z: 1.07, r: -5, ease: kit.ei },
];
kit.scene('fine', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:318px;width:900px;align-items:flex-start"><span class="sub fn-k">Text: earn the exemption</span></div>' +
      '<div class="words" style="left:120px;top:392px;width:620px;align-items:flex-start;gap:16px">' +
        '<span class="node fn-n1">Substantive human review</span>' +
        '<span class="node ac-np fn-n2">A named person</span>' +
      '</div>' +
      UI.img(kit, 'redpen.webp', 'fn-rp', 'left:740px;top:530px;width:290px') +
      '<div class="words" style="left:120px;top:600px;width:760px;align-items:flex-start"><span class="tape pk fn-tp">The ceiling</span></div>' +
      '<div class="words" style="left:130px;top:742px;width:760px;align-items:flex-start"><span class="num pink fn-num" style="font-size:230px">15M</span></div>' +
      '<div class="words" style="left:130px;top:986px;width:760px;align-items:flex-start;gap:14px">' +
        '<span class="tag fn-t1">euros, or 3% of turnover</span>' +
        '<span class="tag fn-t2">Article 99 ceiling</span>' +
      '</div>' +
      UI.img(kit, 'scale.webp', 'fn-sc', 'left:760px;top:900px;width:280px'),
      2600, '', 'soft', UI.ghost('Named', -70, 1210, 470));
    const q = this.v.q;
    this.k = q('.fn-k').style; this.n1 = q('.fn-n1').style; this.n2 = q('.fn-n2').style;
    this.rp = q('.fn-rp').style; this.tp = q('.fn-tp').style;
    this.num = q('.fn-num'); this.nums = this.num.style;
    this.t1 = q('.fn-t1').style; this.t2 = q('.fn-t2').style; this.sc = q('.fn-sc').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.18, 0.46));
    UI.slam(this.n1, t, 0.65, 0.2, -1, 1.3);
    UI.slam(this.n2, t, 0.95, 0.2, 1, 1.3);
    UI.pop(this.rp, t, 1.25, 5, 230);
    UI.slam(this.tp, t, 1.95, 0.22, -2, 1.5);
    // the ceiling counts up
    const c = seg(t, 2.25, 3.05);
    const v = Math.round(lerp(0, 15, eo(c)));
    this.num.textContent = v + 'M';
    this.nums.opacity = c > 0 ? 1 : 0;
    this.nums.transform = 'scale(' + lerp(0.78, 1, eob(c, 1.25)).toFixed(3) + ')';
    this.nums.transformOrigin = '0 50%';
    UI.pop(this.sc, t, 2.6, -5, 220);
    UI.pop(this.t1, t, 3.2, 0, -50);
    UI.pop(this.t2, t, 3.55, 0, -50);
    UI.punch(this.v.roll, t, [0.65, 0.95, 1.95, 3.05], 0.045);
  },
});
