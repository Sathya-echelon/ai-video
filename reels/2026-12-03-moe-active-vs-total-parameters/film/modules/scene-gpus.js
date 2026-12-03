const { seg, eo, ei, eio, eob, lerp } = kit;
// carries the whip on from the right, settles on the rack, drops away downward
const KEYS = [
  { t: 0, cx: 1640, cy: 900, z: 1.06, r: 4 },
  { t: 0.42, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.5, from: 0.5, cx: 540, cy: 918, z: 1.035, r: 0 },
  { t: 7.0, from: 6.5, cx: 540, cy: 2020, z: 1.05, r: -3, ease: kit.ei },
];
const BX = 112, BW = 856;
kit.scene('gpus', {
  init(kit) {
    let cards = '';
    for (let i = 0; i < 8; i++) cards += UI.img(kit, 'gpu.webp', 'gp-c', 'left:' + (112 + (i % 4) * 224) + 'px;top:' + (476 + Math.floor(i / 4) * 150) + 'px;width:206px');
    this.v = UI.build(kit,
      '<div class="words" style="left:112px;top:398px;width:820px"><span class="sub gp-k">Eight 80-gigabyte cards</span></div>' +
      cards +
      '<div class="words" style="left:112px;top:790px;width:820px"><span class="tape bl gp-t" style="font-size:66px;transform-origin:0 50%">640 GB in the rack</span></div>' +
      '<div class="mobar gp-b" style="left:' + BX + 'px;top:900px;width:' + BW + 'px;height:112px">' +
        '<div class="mofill gp-f" style="width:0px"></div>' +
        '<div class="mokv gp-k2" style="width:0px"></div>' +
      '</div>' +
      '<div class="words" style="left:' + (BX + 24) + 'px;top:924px;width:520px"><span class="node gp-n1" style="font-size:40px">Weights 550 GB</span></div>' +
      '<div class="words" style="left:112px;top:1002px;width:800px;gap:14px">' +
        '<span class="tag gp-g1">Context draws from the same pool</span>' +
        '<span class="tag gp-g2">A yardstick, not a deployment</span>' +
      '</div>',
      2700, '', 'window', UI.ghost('Full', -60, 1210, 480));
    const q = this.v.q;
    this.k = q('.gp-k').style; this.t = q('.gp-t').style;
    this.c = [...kit.stage.querySelectorAll('.gp-c')].map(e => e.style);
    this.b = q('.gp-b').style; this.f = q('.gp-f').style; this.kv = q('.gp-k2').style;
    this.n1 = q('.gp-n1').style; this.g1 = q('.gp-g1').style; this.g2 = q('.gp-g2').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.12, 0.42));
    this.c.forEach((st, i) => UI.pop(st, t, 0.5 + i * 0.07, i % 2 ? 2 : -2, 180));
    UI.slam(this.t, t, 1.2, 0.22, -1.4, 1.5);
    UI.slam(this.b, t, 1.7, 0.24, 0, 1.25);
    // the weights climb to 550 of the 640, then the KV cache pushes in from the other end
    const fp = eo(seg(t, 2.1, 3.7));
    this.f.width = (BW * 0.859 * fp).toFixed(1) + 'px';
    const kp = eo(seg(t, 4.3, 5.3));
    this.kv.width = (BW * 0.2 * kp).toFixed(1) + 'px';
    UI.slam(this.n1, t, 3.75, 0.2, -1.2, 1.5);
    UI.pop(this.g1, t, 4.45, -0.8, 60);
    UI.pop(this.g2, t, 5.55, 0.8, 60);
    UI.punch(this.v.roll, t, [1.7, 3.75, 4.3], 0.042);
  },
});
