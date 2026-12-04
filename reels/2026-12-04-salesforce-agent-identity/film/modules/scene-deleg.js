const { seg, eo, ei, eio, eob, lerp } = kit;
// pushes through the delegation door, cuts inside, and draws the two scopes
const KEYS = [
  { t: 0, cx: 760, cy: 744, z: 1.9, r: 2 },
  { t: 1.0, from: 0, cx: 792, cy: 762, z: 2.6, r: 0, ease: kit.ei },
  { t: 1.03, from: 1.0, cx: 540, cy: 2060, z: 1.18, r: -2 },
  { t: 1.7, from: 1.03, cx: 540, cy: 2060, z: 1.0, r: 0, ease: kit.eox },
  { t: 7.6, from: 1.8, cx: 540, cy: 2080, z: 1.03, r: 0 },
  { t: 8.0, from: 7.6, cx: 1800, cy: 2080, z: 1.06, r: 4, ease: kit.ei },
];
kit.scene('deleg', {
  init(kit) {
    this.v = UI.build(kit,
      UI.img(kit, 'doors.webp', 'dg-dw', 'left:140px;top:470px;width:800px') +
      '<div class="words" style="left:590px;top:1000px;width:420px"><span class="node dg-n0" style="font-size:34px;background:var(--accent)">Delegation</span></div>' +
      '<div class="words" style="left:130px;top:1480px;width:900px">' +
        '<span class="sub dg-k">It gets its own identity</span>' +
        '<span class="line dg-h" style="font-size:90px">On your behalf</span>' +
      '</div>' +
      '<div class="ag-ring b dg-r1" style="left:160px;top:1760px;width:480px;height:480px"></div>' +
      '<div class="ag-ring dg-r2" style="left:440px;top:1760px;width:480px;height:480px"></div>' +
      '<svg class="art dg-sv" viewBox="0 0 1080 3000" preserveAspectRatio="none">' +
        '<defs><clipPath id="dg-cp"><circle cx="680" cy="2000" r="240"/></clipPath></defs>' +
        '<circle class="dg-fl" cx="400" cy="2000" r="240" clip-path="url(#dg-cp)" style="fill:var(--main)"/>' +
      '</svg>' +
      UI.img(kit, 'cert.webp', 'dg-c1', 'left:206px;top:1920px;width:150px') +
      UI.img(kit, 'cert.webp', 'dg-c2', 'left:726px;top:1920px;width:150px') +
      '<div class="words" style="left:176px;top:1660px;width:420px"><span class="node dg-l1" style="font-size:34px;background:var(--accent)">Agent may</span></div>' +
      '<div class="words" style="left:636px;top:1660px;width:420px"><span class="node dg-l2" style="font-size:34px">You may reach</span></div>' +
      '<div class="words" style="left:330px;top:2290px;width:420px;align-items:center"><span class="node dg-l3" style="font-size:34px;background:var(--main)">Its access</span></div>' +
      '<div class="words" style="left:130px;top:2420px;width:800px"><span class="tape bl dg-t" style="font-size:64px">Only the overlap</span></div>',
      3000, '', 'spot', UI.ghost('Behalf', -70, 2360, 420));
    const q = this.v.q;
    this.n0 = q('.dg-n0').style; this.k = q('.dg-k').style;
    this.r1 = q('.dg-r1').style; this.r2 = q('.dg-r2').style;
    this.fl = q('.dg-fl').style; this.t = q('.dg-t').style;
    this.c1 = q('.dg-c1').style; this.c2 = q('.dg-c2').style;
    this.l1 = q('.dg-l1').style; this.l2 = q('.dg-l2').style; this.l3 = q('.dg-l3').style;
    this.hl = UI.letters(q('.dg-h'), 81, 1.6, 0.36);
    for (const s of [this.r1, this.r2]) s.transformOrigin = '50% 50%';
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.n0.opacity = 1 - eo(seg(t, 0.55, 0.75));
    this.k.opacity = eo(seg(t, 1.3, 1.6));
    UI.reveal(this.hl, t);
    const ring = (st, a) => { const p = seg(t, a, a + 0.42); st.opacity = p > 0 ? 1 : 0; st.transform = 'scale(' + eob(p, 1.3).toFixed(3) + ')'; };
    ring(this.r1, 2.3); ring(this.r2, 2.6);
    UI.slam(this.l1, t, 3.1, 0.2, -2, 1.4);
    UI.slam(this.l2, t, 3.3, 0.2, 2, 1.4);
    UI.pop(this.c1, t, 3.8, -4, 150); UI.pop(this.c2, t, 4.0, 4, 150);
    const f = seg(t, 4.6, 5.1);
    this.fl.opacity = f > 0 ? (0.92 * eo(f)).toFixed(3) : 0;
    UI.slam(this.l3, t, 5.2, 0.24, -2, 1.6);
    UI.slam(this.t, t, 6.0, 0.24, -1.5, 1.5);
    UI.punch(this.v.roll, t, [1.03, 4.6, 5.2, 6.0], 0.05);
  },
});
