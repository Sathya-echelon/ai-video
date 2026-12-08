const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left onto the terminal, types the check, then pushes into the end card
const KEYS = [
  { t: 0, cx: -560, cy: 950, z: 1.06, r: -4 },
  { t: 0.5, from: 0, cx: 540, cy: 950, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.45, from: 0.55, cx: 545, cy: 962, z: 1.03, r: 0 },
  { t: 6.0, from: 5.45, cx: 540, cy: 958, z: 1.5, r: 0, ease: kit.ei },
];
kit.scene('close', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:152px;top:372px;width:820px;align-items:flex-start"><span class="sub cl-k">A place is not a power</span></div>' +
      '<div class="gxterm cl-tm" style="left:140px;top:450px;width:800px;height:470px">' +
        '<div class="gxtbar"><i></i><i></i><i></i><b>before the agent runs</b></div>' +
        '<div class="gxtbody" style="gap:14px">' +
          '<div class="gxm w"><span class="cl-cmd"></span><span class="gxcar cl-cr"></span></div>' +
          '<div class="gxm g cl-r1">system&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(none)</div>' +
          '<div class="gxm g cl-r2">global&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(none)</div>' +
          '<div class="gxm p cl-r3">repository&nbsp;&nbsp;./.setup.sh</div>' +
        '</div></div>' +
      UI.img(kit, 'magnifier.webp', 'cl-mg', 'left:700px;top:788px;width:214px') +
      '<div class="words" style="left:138px;top:1092px;width:820px;gap:8px;align-items:flex-start">' +
        '<span class="line pink cl-h" style="font-size:112px">Run it first</span>' +
        '<span class="sub cl-k2">Read the scope column</span>' +
      '</div>' +
      '<div class="words" style="left:152px;top:1346px;width:820px;align-items:flex-start"><span class="tag cl-tg">git hook list --show-scope</span></div>',
      2400, '', 'window', UI.ghost('Scope', -70, 1220, 460));
    const q = this.v.q;
    this.k = q('.cl-k').style; this.k2 = q('.cl-k2').style;
    this.cmd = q('.cl-cmd'); this.cr = q('.cl-cr').style; this.tm = q('.cl-tm').style;
    this.r = [1, 2, 3].map(i => q('.cl-r' + i).style);
    this.mg = q('.cl-mg').style; this.tg = q('.cl-tg').style;
    this.h = UI.letters(q('.cl-h'), 81, 3.5, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    this.tm.transform = 'rotate(' + (-0.4 + 0.22 * Math.sin(t * 0.8)).toFixed(3) + 'deg)';
    UI.type(this.cmd, '$ git hook list --show-scope', t, 0.6, 20);
    this.cr.opacity = t > 2.1 ? 0 : (Math.floor(t / 0.5) % 2 ? 0.15 : 1);
    const AT = [2.2, 2.5, 2.85];
    for (let i = 0; i < 3; i++) this.r[i].opacity = eo(seg(t, AT[i], AT[i] + 0.16));
    UI.pop(this.mg, t, 3.1, -6, 200);
    UI.reveal(this.h, t);
    this.k2.opacity = eo(seg(t, 4.0, 4.3));
    UI.pop(this.tg, t, 4.6, -1, 70);
    UI.punch(this.v.roll, t, [2.2, 2.5, 2.85, 3.1, 3.5], 0.045);
  },
});
