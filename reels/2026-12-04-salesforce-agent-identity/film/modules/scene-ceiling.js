const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left on the same two scopes, then the human circle swells
const KEYS = [
  { t: 0, cx: -760, cy: 960, z: 1.06, r: -4 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.6, from: 0.5, cx: 540, cy: 978, z: 1.03, r: 0 },
  { t: 6.0, from: 5.6, cx: 540, cy: -340, z: 1.06, r: 4, ease: kit.ei },
];
const CX = 640, CY = 920, R0 = 220, R1 = 330;
kit.scene('ceiling', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:130px;top:300px;width:900px">' +
        '<span class="sub cl-k">Your permissions stay</span>' +
        '<span class="line cl-h" style="font-size:104px">The ceiling</span>' +
      '</div>' +
      '<div class="ag-ring b cl-r1" style="left:160px;top:700px;width:440px;height:440px"></div>' +
      '<div class="ag-ring cl-r2" style="left:420px;top:700px;width:440px;height:440px"></div>' +
      '<svg class="art cl-sv" viewBox="0 0 1080 2400" preserveAspectRatio="none">' +
        '<defs><clipPath id="cl-cp"><circle class="cl-cc" cx="' + CX + '" cy="' + CY + '" r="' + R0 + '"/></clipPath></defs>' +
        '<circle class="cl-fl" cx="380" cy="' + CY + '" r="220" clip-path="url(#cl-cp)" style="fill:var(--main);opacity:.92"/>' +
      '</svg>' +
      UI.anim(kit, 'cabinet', 'cl-cab', 'left:700px;top:1270px', 290) +
      '<div class="words" style="left:130px;top:1330px;width:700px"><span class="tag cl-tg">Nobody cleaned it up</span></div>' +
      '<div class="words" style="left:130px;top:1480px;width:760px"><span class="stamp cl-s" style="position:relative;font-size:72px;transform-origin:0 50%">Blast radius</span></div>',
      2400, '', 'window', UI.ghost('Ceiling', -70, 1240, 420));
    const q = this.v.q;
    this.k = q('.cl-k').style; this.r2 = q('.cl-r2').style; this.cc = q('.cl-cc');
    this.cab = q('.cl-cab').style; this.tg = q('.cl-tg').style; this.s = q('.cl-s').style;
    this.hl = UI.letters(q('.cl-h'), 91, 0.5, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.cab, t);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    UI.reveal(this.hl, t);
    // the account you never cleaned up pushes the ceiling out, and the overlap goes with it
    const g = eo(seg(t, 2.5, 3.6)), r = lerp(R0, R1, g);
    this.r2.left = (CX - r).toFixed(1) + 'px'; this.r2.top = (CY - r).toFixed(1) + 'px';
    this.r2.width = (2 * r).toFixed(1) + 'px'; this.r2.height = (2 * r).toFixed(1) + 'px';
    this.cc.setAttribute('r', r.toFixed(1));
    UI.pop(this.cab, t, 1.6, 3, 250);
    if (t >= 1.92) this.cab.transform = 'rotate(' + (3 + Math.sin(t * 1.5) * 1.2).toFixed(2) + 'deg)';
    UI.pop(this.tg, t, 2.0, -1, -60);
    UI.slam(this.s, t, 4.2, 0.26, -3, 1.7);
    UI.punch(this.v.roll, t, [2.5, 4.2], 0.05);
  },
});
