const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above: seven anonymous models wire into one deliberately weak test account; two hours each; whips out right
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.06, r: 3 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.5, cx: 540, cy: 980, z: 1.03, r: 0 },
  { t: 5.0, from: 4.6, cx: 1680, cy: 980, z: 1.06, r: 5, ease: kit.ei },
];
const TL = [[100, 390], [324, 390], [548, 390], [772, 390], [212, 530], [436, 530], [660, 530]];
kit.scene('seven', {
  init(kit) {
    const tiles = TL.map((p, i) => '<div class="gmtile sv-t ' + (i % 2 ? 'b' : '') + '" style="left:' + p[0] + 'px;top:' + p[1] + 'px"><i>Model</i>0' + (i + 1) + '</div>').join('');
    const wires = TL.map((p, i) => '<path class="cvwire sv-w" d="M' + (p[0] + 98) + ' ' + (p[1] + 104) + ' C ' + (p[0] + 98) + ' ' + (p[1] + 220) + ', 540 ' + (700) + ', 540 ' + 790 + '"/>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:296px;width:880px"><span class="sub sv-k">Seven AI models attack</span></div>' +
      '<svg style="position:absolute;left:0;top:0;width:1080px;height:1400px;overflow:visible" viewBox="0 0 1080 1400">' + wires + '</svg>' +
      tiles +
      UI.img(kit, 'datacenter.webp', 'sv-dc', 'left:250px;top:720px;width:580px') +
      '<div class="words" style="left:90px;top:1180px;width:800px;gap:16px">' +
        '<span class="node sv-n1" style="font-size:44px">Test account · AWS</span>' +
        '<span class="tag sv-n2">Built to be vulnerable</span>' +
        '<span class="tape pk sv-n3" style="font-size:68px;transform-origin:0 50%">2 hours each</span>' +
      '</div>' +
      UI.anim(kit, 'stopwatch', 'sv-sw', 'left:780px;top:1150px', 210),
      2600, '', 'spot', UI.ghost('Seven', -40, 1300, 480));
    const q = this.v.q;
    this.k = q('.sv-k').style; this.dc = q('.sv-dc').style; this.sw = q('.sv-sw').style;
    this.n1 = q('.sv-n1').style; this.n2 = q('.sv-n2').style; this.n3 = q('.sv-n3').style;
    this.t = [...kit.stage.querySelectorAll('.sv-t')].map(e => e.style);
    this.w = [...kit.stage.querySelectorAll('.sv-w')].map(e => UI.draw(e));
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    this.t.forEach((st, i) => UI.slam(st, t, 0.35 + i * 0.12, 0.2, (i % 2 ? 2 : -2), 1.5));
    UI.pop(this.dc, t, 1.3, 0, 260);
    this.w.forEach((d, i) => d(eio(seg(t, 1.55 + i * 0.05, 2.15 + i * 0.05))));
    UI.slam(this.n1, t, 2.3, 0.22, -1.5, 1.5);
    UI.pop(this.n2, t, 2.75, -1, 80);
    UI.pop(this.sw, t, 3.2, 6, 220); UI.frame(this.sw, t);
    UI.slam(this.n3, t, 3.45, 0.24, -2, 1.7);
    UI.punch(this.v.roll, t, [1.3, 2.3, 3.45], 0.04);
  },
});
