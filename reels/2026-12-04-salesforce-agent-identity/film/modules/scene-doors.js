const { seg, eo, ei, eio, eob, lerp } = kit;
// enters from the right onto the two doors, then pushes through the left one and cuts to what is inside
const KEYS = [
  { t: 0, cx: 1800, cy: 900, z: 1.06, r: 4 },
  { t: 0.42, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.6, from: 0.5, cx: 540, cy: 916, z: 1.03, r: 0 },
  { t: 4.3, from: 3.6, cx: 320, cy: 744, z: 2.1, r: -2, ease: kit.ei },
  { t: 4.33, from: 4.3, cx: 540, cy: 2100, z: 1.16, r: 2 },
  { t: 4.9, from: 4.33, cx: 540, cy: 2100, z: 1.0, r: 0, ease: kit.eox },
  { t: 7.6, from: 4.95, cx: 540, cy: 2116, z: 1.03, r: 0 },
  { t: 8.0, from: 7.6, cx: -780, cy: 2116, z: 1.06, r: -5, ease: kit.ei },
];
kit.scene('doors', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:130px;top:320px;width:900px"><span class="sub dr-k">Two ways an agent signs in</span></div>' +
      UI.img(kit, 'doors.webp', 'dr-dw', 'left:140px;top:470px;width:800px') +
      '<div class="words" style="left:150px;top:1000px;width:420px"><span class="node dr-n1" style="font-size:34px;background:var(--main)">Impersonation</span></div>' +
      '<div class="words" style="left:590px;top:1000px;width:420px"><span class="node dr-n2" style="font-size:34px;background:var(--accent)">Delegation</span></div>' +
      '<svg class="art dr-sv" viewBox="0 0 1080 3200" preserveAspectRatio="none">' +
        '<path class="pk-line dr-ar" style="stroke-width:14" d="M330 1210 L330 1096"/>' +
        UI.arrowHead(330, 1082, -90, 'pk-line dr-ah') +
      '</svg>' +
      '<div class="words" style="left:150px;top:1860px;width:800px"><span class="sub dr-k2">The system sees one</span></div>' +
      '<div class="words" style="left:150px;top:1942px;width:700px"><span class="stamp dr-s" style="position:relative;font-size:66px;transform-origin:0 50%">One principal</span></div>' +
      UI.img(kit, 'man.webp', 'dr-man', 'left:320px;top:2060px;width:200px') +
      UI.img(kit, 'robot3.webp', 'dr-bot', 'left:455px;top:2300px;width:270px') +
      '<div class="ag-sh dr-sh" style="left:300px;top:2566px;width:480px;height:104px"></div>' +
      '<div class="words" style="left:130px;top:2580px;width:600px"><span class="line pink dr-h" style="font-size:176px">You</span></div>',
      3200, '', 'spot', UI.ghost('Inside', -70, 2440, 430));
    const q = this.v.q;
    this.k = q('.dr-k').style; this.dw = q('.dr-dw').style;
    this.n1 = q('.dr-n1').style; this.n2 = q('.dr-n2').style;
    this.k2 = q('.dr-k2').style; this.s = q('.dr-s').style;
    this.man = q('.dr-man').style; this.bot = q('.dr-bot').style;
    this.sh = q('.dr-sh').style;
    this.ar = UI.draw(q('.dr-ar')); this.ah = q('.dr-ah').style;
    this.hl = UI.letters(q('.dr-h'), 71, 5.95, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    UI.pop(this.dw, t, 0.5, -2, 250);
    UI.slam(this.n1, t, 1.2, 0.22, -2, 1.5);
    UI.slam(this.n2, t, 1.45, 0.22, 2, 1.5);
    this.ar(eo(seg(t, 2.5, 3.0)));
    this.ah.opacity = eo(seg(t, 2.95, 3.1));
    // inside the impersonation door
    this.k2.opacity = eo(seg(t, 4.9, 5.2));
    UI.slam(this.s, t, 5.45, 0.26, -3, 1.7);
    UI.pop(this.man, t, 5.0, -2, 260);
    UI.pop(this.bot, t, 5.2, 3, 260);
    this.sh.opacity = (0.5 + 0.08 * Math.sin(t * 1.6)) * eo(seg(t, 5.3, 5.9));
    UI.reveal(this.hl, t);
    UI.punch(this.v.roll, t, [1.2, 1.45, 4.33, 5.45], 0.05);
  },
});
