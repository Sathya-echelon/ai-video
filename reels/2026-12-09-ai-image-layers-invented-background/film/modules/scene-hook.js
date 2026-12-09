const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is mid-action: the product is already lifting off its photo, the headline already on the wall
const KEYS = [
  { t: 0, cx: 540, cy: 975, z: 1.03, r: -1.5 },
  { t: 0.9, from: 0.0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.9, cx: 542, cy: 968, z: 1.03, r: 1 },
  { t: 5.0, from: 4.6, cx: 1650, cy: 968, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:330px;gap:6px;align-items:flex-start">' +
        '<span class="line hk-h1" style="font-size:150px">This wall</span>' +
        '<span class="line pink hk-h2" style="font-size:150px">isn’t real</span></div>' +
      UI.print('hk-ph', 160, 600, 760, 740,
        '<div class="ly-sh hk-sh" style="left:240px;top:600px;width:280px;height:56px"></div>' +
        '<div class="ly-ho hk-ho" style="left:292px;top:240px;width:176px;height:388px"></div>') +
      UI.bottle('hk-bt', 'left:440px;top:800px', 200) +
      '<div class="stamp hk-st" style="left:270px;top:990px;transform-origin:50% 50%">Invented</div>' +
      '<div class="words" style="left:120px;top:1400px"><span class="tag hk-tg">Google lifted it off the photo</span></div>',
      2400, '', 'window', UI.ghost('Wall', -40, 1420, 460));
    const q = this.v.q;
    this.h1 = q('.hk-h1').style; this.h2 = q('.hk-h2').style;
    this.bt = q('.hk-bt').style; this.sh = q('.hk-sh').style; this.ho = q('.hk-ho').style;
    this.st = q('.hk-st').style; this.tg = q('.hk-tg').style; this.ph = q('.hk-ph').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    // headline is there at frame 0 (thumbnail), settling slightly
    this.h1.opacity = 1; this.h2.opacity = 1;
    this.h1.transform = 'scale(' + lerp(1.04, 1, eo(seg(t, 0, 0.6))) + ')'; this.h1.transformOrigin = '0 50%';
    this.h2.transform = 'scale(' + lerp(1.04, 1, eo(seg(t, 0, 0.6))) + ')'; this.h2.transformOrigin = '0 50%';
    this.ph.transform = 'rotate(' + (-1.6 + 0.3 * Math.sin(t * 0.8)).toFixed(3) + 'deg)';
    // the bottle is already hovering at frame 0, then flies up and off
    const p = ei(seg(t, 0.15, 1.7));
    const hov = Math.sin(t * 4) * 6;
    this.bt.opacity = p < 0.995 ? 1 : 0;
    this.bt.transform = 'translate(' + lerp(0, 520, p).toFixed(1) + 'px,' + (-46 + hov - 1300 * p).toFixed(1) + 'px) rotate(' + lerp(-4, 22, p).toFixed(2) + 'deg)';
    this.sh.opacity = (0.75 * (1 - eo(seg(t, 0.1, 0.9)))).toFixed(3);
    // where it stood: a seamless wall, outlined
    const h = eob(seg(t, 1.25, 1.6), 1.5);
    this.ho.opacity = seg(t, 1.25, 1.3) > 0 ? 1 : 0;
    this.ho.transform = 'scale(' + lerp(1.25, 1, h) + ')';
    UI.slam(this.st, t, 2.1, 0.22, -8, 1.7);
    UI.slam(this.tg, t, 2.8, 0.22, -1.5, 1.4);
    UI.punch(this.v.roll, t, [1.3, 2.1, 2.8], 0.045);
  },
});
