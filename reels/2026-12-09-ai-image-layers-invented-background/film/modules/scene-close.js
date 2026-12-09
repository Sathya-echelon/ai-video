const { seg, eo, ei, eio, eob, lerp } = kit;
const KEYS = [
  { t: 0, cx: 1720, cy: 960, z: 1.05, r: 4 },
  { t: 0.4, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.55, from: 0.4, cx: 540, cy: 972, z: 1.04, r: 0 },
  { t: 7.0, from: 6.55, cx: 540, cy: 960, z: 1.6, r: -3, ease: kit.ei },
];
kit.scene('close', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="tape cl-t1" style="position:absolute;left:100px;top:320px;font-size:72px">Hide.</div>' +
      '<div class="tape bl cl-t2" style="position:absolute;left:430px;top:320px;font-size:72px">Check.</div>' +
      '<div class="tape pk cl-t3" style="position:absolute;left:100px;top:430px;font-size:72px">Then ship.</div>' +
      UI.print('cl-ph', 200, 560, 680, 640,
        UI.bottle('cl-bt', 'left:270px;top:150px', 140) +
        '<div class="cl-tx" style="position:absolute;left:0;right:0;top:60px;text-align:center;font-family:Allenoire-400,serif;font-size:70px;color:var(--main);line-height:1">SUMMER SALE</div>' +
        '<div class="ly-ho cl-ho" style="left:262px;top:140px;width:156px;height:340px"></div>' +
        '<div class="stamp cl-st" style="left:150px;top:230px;font-size:120px;transform-origin:50% 50%">Draft</div>') +
      UI.anim(kit, 'crackloupe', 'cl-lp', 'left:560px;top:880px', 300) +
      UI.img(kit, 'stamp.webp', 'cl-hd', 'left:480px;top:380px;width:420px') +
      '<div class="words" style="left:120px;top:1290px;gap:8px"><span class="sub cl-k" style="font-size:38px">That wall was never</span><span class="line pink cl-h" style="font-size:84px">photographed</span></div>',
      2400, '', 'window', UI.ghost('Draft', -40, 1360, 440));
    const q = this.v.q;
    this.t1 = q('.cl-t1').style; this.t2 = q('.cl-t2').style; this.t3 = q('.cl-t3').style;
    this.ph = q('.cl-ph').style; this.bt = q('.cl-bt').style; this.tx = q('.cl-tx').style; this.ho = q('.cl-ho').style; this.st = q('.cl-st').style;
    this.lp = q('.cl-lp').style; this.hd = q('.cl-hd').style; this.k = q('.cl-k').style;
    this.h = UI.letters(q('.cl-h'), 101, 5.0, 0.42);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.card(this.ph, t, 0.15, 99, -1.5, 200);
    UI.slam(this.t1, t, 0.6, 0.22, -2, 1.5);
    // hide every foreground layer: the text goes, then the product
    const a = seg(t, 1.0, 1.25), b = seg(t, 1.5, 1.75);
    this.tx.opacity = (1 - a).toFixed(3); this.tx.transform = 'translateY(' + (-30 * a).toFixed(1) + 'px)';
    this.bt.opacity = (1 - b).toFixed(3); this.bt.transform = 'translateY(' + (-40 * b).toFixed(1) + 'px)';
    this.ho.opacity = t >= 1.85 ? 1 : 0; this.ho.transform = 'scale(' + lerp(1.3, 1, eob(seg(t, 1.85, 2.1), 1.5)) + ')';
    UI.slam(this.t2, t, 2.3, 0.22, 2, 1.5);
    UI.frame(this.lp, t);
    const lp = UI.pop(this.lp, t, 2.4, -6, 260), lo = ei(seg(t, 3.3, 3.6));
    this.lp.opacity = t >= 2.4 && lo < 1 ? 1 : 0;
    this.lp.transform = 'translate(' + (Math.sin(t * 2.2) * 40 + 500 * lo).toFixed(1) + 'px,' + ((1 - eob(lp, 1.3)) * 260 + Math.cos(t * 2.2) * 18 - 200 * lo).toFixed(1) + 'px) rotate(-6deg)';
    // the stamp hand comes down once: DRAFT
    const dn = ei(seg(t, 3.5, 3.75)), up = eo(seg(t, 3.95, 4.3));
    this.hd.opacity = t >= 3.5 && up < 1 ? 1 : 0;
    this.hd.transform = 'translateY(' + (-700 * (1 - dn) - 700 * up).toFixed(1) + 'px) rotate(' + (-8 + 8 * dn).toFixed(2) + 'deg)';
    UI.slam(this.st, t, 3.75, 0.2, -10, 1.3);
    UI.slam(this.t3, t, 4.4, 0.22, -1.5, 1.5);
    this.k.opacity = eo(seg(t, 4.7, 5.0));
    UI.reveal(this.h, t);
    UI.punch(this.v.roll, t, [0.6, 2.3, 3.75, 4.4], 0.045);
  },
});
