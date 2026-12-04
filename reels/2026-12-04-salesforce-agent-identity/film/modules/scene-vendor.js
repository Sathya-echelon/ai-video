const { seg, eo, ei, eio, eob, lerp } = kit;
// starts tight on the one governed vault and pulls back to the systems around it
const KEYS = [
  { t: 0, cx: 540, cy: 1030, z: 1.75, r: -3 },
  { t: 0.55, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 2.6, from: 0.6, cx: 540, cy: 968, z: 1.02, r: 0 },
  { t: 3.0, from: 2.6, cx: 540, cy: 2300, z: 1.06, r: 2, ease: kit.ei },
];
const SX = [90, 320, 560, 800], SY = [1280, 1340, 1300, 1360];
kit.scene('vendor', {
  init(kit) {
    const svs = SX.map((x, i) => UI.img(kit, 'server.webp', 'vd-s' + i, 'left:' + x + 'px;top:' + SY[i] + 'px;width:170px')).join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:130px;top:300px;width:900px">' +
        '<span class="sub vd-k">And that ceiling covers</span>' +
        '<span class="line vd-h" style="font-size:110px">One vendor</span>' +
      '</div>' +
      UI.img(kit, 'vault.webp', 'vd-vt', 'left:390px;top:720px;width:300px') +
      '<div class="words" style="left:360px;top:1100px;width:600px"><span class="tape bl vd-t" style="font-size:64px">Salesforce</span></div>' +
      svs +
      '<div class="ag-q vd-q1" style="left:140px;top:1170px">?</div>' +
      '<div class="ag-q vd-q2" style="left:610px;top:1190px">?</div>' +
      '<div class="words" style="left:130px;top:1560px;width:800px"><span class="tag vd-g">Everywhere else, one login</span></div>',
      2600, '', 'dark', UI.ghost('Only one', -70, 1250, 400));
    const q = this.v.q;
    this.k = q('.vd-k').style; this.vt = q('.vd-vt').style; this.t = q('.vd-t').style;
    this.g = q('.vd-g').style;
    this.sv = SX.map((x, i) => q('.vd-s' + i).style);
    this.q1 = q('.vd-q1').style; this.q2 = q('.vd-q2').style;
    this.hl = UI.letters(q('.vd-h'), 101, 0.5, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.25, 0.55));
    UI.reveal(this.hl, t);
    this.vt.opacity = 1;
    this.vt.transform = 'rotate(' + (Math.sin(t * 0.9) * 0.7).toFixed(2) + 'deg)';
    UI.slam(this.t, t, 0.9, 0.24, -2, 1.6);
    this.sv.forEach((st, i) => UI.pop(st, t, 1.3 + i * 0.09, i % 2 ? 3 : -3, 180));
    UI.slam(this.q1, t, 1.5, 0.24, -4, 1.6);
    UI.slam(this.q2, t, 1.65, 0.24, 4, 1.6);
    UI.pop(this.g, t, 2.0, -1, -60);
    UI.punch(this.v.roll, t, [0.9, 1.5], 0.05);
  },
});
