const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is already mid-action: the total is on the wall and the camera is pulling out of it
const KEYS = [
  { t: 0, cx: 540, cy: 700, z: 1.12, r: -2 },
  { t: 0.6, from: 0, cx: 540, cy: 858, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.65, cx: 540, cy: 876, z: 1.03, r: 0 },
  { t: 5.0, from: 4.6, cx: -540, cy: 876, z: 1.06, r: -5, ease: kit.ei },
];
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:0;top:404px;width:1080px;align-items:center;gap:6px">' +
        '<span class="sub hk-k">Shipped free to download</span>' +
        '<span class="num hk-n1" style="font-size:84px">1,100,000,000,000</span>' +
        '<span class="tape hk-t1" style="align-self:center;font-size:46px;transform-origin:50% 50%">Total parameters</span>' +
      '</div>' +
      '<div class="morule hk-ul" style="left:324px;top:714px;width:432px;height:11px;background:var(--main)"></div>' +
      '<div class="words" style="left:0;top:742px;width:1080px;align-items:center;gap:6px">' +
        '<span class="num pink hk-n2" style="font-size:104px">55,000,000,000</span>' +
        '<span class="tape pk hk-t2" style="align-self:center;font-size:46px;transform-origin:50% 50%">Only these run</span>' +
      '</div>' +
      '<div class="words" style="left:0;top:1192px;width:1080px;align-items:center">' +
        '<span class="stamp hk-s" style="position:relative;font-size:66px;transform-origin:50% 50%">5% of it runs</span>' +
      '</div>' +
      UI.img(kit, 'page.webp', 'hk-pg', 'left:632px;top:1372px;width:330px') +
      '<div class="words" style="left:110px;top:1452px;width:480px"><span class="tag hk-tg">From the model card</span></div>',
      2500, '', 'window', UI.ghost('Free', -50, 1230, 520));
    const q = this.v.q;
    this.k = q('.hk-k').style; this.n1 = q('.hk-n1'); this.t1 = q('.hk-t1').style;
    this.n2 = q('.hk-n2'); this.t2 = q('.hk-t2').style; this.s = q('.hk-s').style;
    this.pg = q('.hk-pg').style; this.tg = q('.hk-tg').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    // the total is already counting at frame 0 and settles almost at once
    this.n1.textContent = UI.num(lerp(1088000000000, 1100000000000, eo(seg(t, -0.85, -0.02))));
    this.k.opacity = eo(seg(t, -0.45, 0.1));
    UI.slam(this.t1, t, -0.12, 0.2, -1.4, 1.5);
    // the active count drops in beneath it
    const p2 = seg(t, 1.25, 1.6);
    this.n2.style.opacity = p2 > 0 ? 1 : 0;
    this.n2.style.transform = 'translateY(' + ((1 - eob(p2, 1.5)) * -180).toFixed(1) + 'px)';
    this.n2.textContent = UI.num(lerp(0, 55000000000, eo(seg(t, 1.35, 2.15))));
    UI.slam(this.t2, t, 2.2, 0.2, 1.4, 1.5);
    UI.slam(this.s, t, 2.95, 0.24, -4, 1.75);
    UI.pop(this.pg, t, 3.5, 5, 240);
    UI.pop(this.tg, t, 3.9, -1, 70);
    UI.punch(this.v.roll, t, [1.25, 2.95], 0.05);
  },
});
