const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in on the first card, walks down the stack, then pulls back to hold all three
const KEYS = [
  { t: 0, cx: 540, cy: -340, z: 1.08, r: 3 },
  { t: 0.45, from: 0, cx: 540, cy: 760, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.9, from: 0.55, cx: 540, cy: 778, z: 1.02, r: 0 },
  { t: 4.5, from: 3.9, cx: 540, cy: 1200, z: 1.0, r: -1 },
  { t: 6.9, from: 4.6, cx: 540, cy: 1216, z: 1.02, r: 0 },
  { t: 7.5, from: 6.9, cx: 540, cy: 1640, z: 1.0, r: 1 },
  { t: 9.6, from: 7.6, cx: 540, cy: 1654, z: 1.02, r: 0 },
  { t: 10.4, from: 9.6, cx: 540, cy: 1400, z: 0.78, r: 0, ease: kit.eox },
  { t: 11.6, from: 10.5, cx: 540, cy: 1400, z: 0.79, r: 0 },
  { t: 12.0, from: 11.6, cx: 1820, cy: 1400, z: 0.84, r: 5, ease: kit.ei },
];
const card = (cls, n, head, note, extra, art, top) =>
  '<div class="ag-card ' + cls + '" style="left:110px;top:' + top + 'px;width:860px;height:300px">' +
    '<div class="ag-no" style="left:-44px;top:-44px">' + n + '</div>' +
    '<div class="words" style="left:46px;top:84px;width:600px;gap:12px">' +
      '<span class="blk" style="font-size:44px">' + head + '</span>' +
      '<span class="tag" style="font-size:30px">' + note + '</span>' +
    '</div>' + extra + art +
  '</div>';
kit.scene('breaks', {
  init(kit) {
    const c1 = card('bk-c1', '1', 'You can’t scope it down', 'Its grant is your grant',
      '<div class="ag-sld" style="left:46px;top:226px;width:380px"><i style="width:100%"></i></div>' +
      '<div class="ag-knob bk-kn" style="left:362px;top:208px"></div>',
      UI.img(kit, 'toggle.webp', 'bk-a1', 'left:648px;top:26px;width:190px'), 900);
    const c2 = card('bk-c2', '2', 'One name in every row', 'Actor column reads a person',
      '<span class="chip bk-p1" style="position:absolute;left:46px;top:222px">A. Mendis</span>' +
      '<span class="chip bk-p2" style="position:absolute;left:290px;top:222px">A. Mendis</span>',
      UI.img(kit, 'masks.webp', 'bk-a2', 'left:616px;top:34px;width:228px'), 1340);
    const c3 = card('bk-c3', '3', 'Revoking it revokes you', 'One credential, one switch',
      '<span class="chip bk-p3" style="position:absolute;left:46px;top:222px">One kill switch</span>',
      UI.img(kit, 'plug.webp', 'bk-a3', 'left:614px;top:36px;width:230px'), 1780);
    this.v = UI.build(kit,
      '<div class="words" style="left:130px;top:560px;width:900px"><span class="tape pk bk-tp" style="font-size:72px">Three things break</span></div>' +
      c1 + c2 + c3 +
      '<div class="words" style="left:170px;top:2160px;width:860px"><span class="stamp bk-s" style="position:relative;font-size:70px;transform-origin:0 50%">No second identity</span></div>',
      2800, '', 'window', UI.ghost('Breaks', -70, 1180, 420));
    const q = this.v.q;
    this.tp = q('.bk-tp').style; this.s = q('.bk-s').style; this.kn = q('.bk-kn').style;
    this.c = ['bk-c1', 'bk-c2', 'bk-c3'].map(c => q('.' + c).style);
    this.p = ['bk-p1', 'bk-p2', 'bk-p3'].map(c => q('.' + c).style);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.slam(this.tp, t, 0.3, 0.24, -1.5, 1.5);
    const AT = [1.3, 4.8, 7.8];
    this.c.forEach((st, i) => UI.slam(st, t, AT[i], 0.26, i === 1 ? 1.2 : -1.2, 1.4));
    // the permission slider is already pinned at the top of its travel, and will not move
    this.kn.transform = 'translateX(' + (Math.sin(t * 9) * 2.2 * Math.exp(-Math.max(0, t - 2.4) * 2.6) * (t > 2.4 ? 1 : 0)).toFixed(2) + 'px)';
    UI.slam(this.p[0], t, 5.6, 0.2, -2, 1.4);
    UI.slam(this.p[1], t, 5.9, 0.2, 2, 1.4);
    UI.slam(this.p[2], t, 8.6, 0.2, -2, 1.4);
    UI.slam(this.s, t, 10.6, 0.28, -3, 1.75);
    UI.punch(this.v.roll, t, [1.3, 4.8, 7.8, 10.6], 0.05);
  },
});
