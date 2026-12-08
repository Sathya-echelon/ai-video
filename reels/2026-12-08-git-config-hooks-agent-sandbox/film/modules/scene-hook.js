const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is already mid-action: git status sits typed in the terminal, the caret still blinking
const KEYS = [
  { t: 0, cx: 540, cy: 900, z: 1.14, r: -3 },
  { t: 0.55, from: 0.05, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.6, cx: 542, cy: 972, z: 1.03, r: 1 },
  { t: 5.0, from: 4.6, cx: 1600, cy: 972, z: 1.06, r: 5, ease: kit.ei },
];
const CMD = '$ git status';
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:152px;top:430px;width:800px;align-items:flex-start"><span class="sub hk-k">Your coding agent ran</span></div>' +
      '<div class="gxterm hk-tm" style="left:150px;top:520px;width:790px;height:258px">' +
        '<div class="gxtbar"><i></i><i></i><i></i><b>repo - terminal</b></div>' +
        '<div class="gxtbody" style="gap:12px">' +
          '<div class="gxm w"><span class="hk-cmd"></span><span class="gxcar hk-cr"></span></div>' +
          '<div class="gxm g hk-l2">On branch main - index refreshed</div>' +
        '</div></div>' +
      UI.anim(kit, 'typist', 'hk-ty', 'left:670px;top:816px', 310) +
      '<div class="gxpan hk-pm" style="left:130px;top:844px;width:520px;height:286px">' +
        '<div class="gxph">Process monitor</div>' +
        '<div class="gxr"><span>git status</span><b>read only</b></div>' +
        '<div class="gxr hot hk-hot"><span>sh -c ./.setup.sh</span><b>spawned</b></div>' +
      '</div>' +
      '<div class="words" style="left:152px;top:1234px;width:800px;gap:4px;align-items:flex-start">' +
        '<span class="line hk-h1" style="font-size:100px">The repo ran</span>' +
        '<span class="line pink hk-h2" style="font-size:100px">a program</span>' +
      '</div>',
      2400, '', 'window', UI.ghost('Status', -70, 1230, 440));
    const q = this.v.q;
    this.cmd = q('.hk-cmd'); this.cr = q('.hk-cr').style; this.l2 = q('.hk-l2').style;
    this.tm = q('.hk-tm').style; this.pm = q('.hk-pm').style; this.hot = q('.hk-hot').style;
    this.ty = q('.hk-ty').style; this.k = q('.hk-k').style;
    this.h1 = UI.letters(q('.hk-h1'), 21, 2.45, 0.34);
    this.h2 = UI.letters(q('.hk-h2'), 22, 2.78, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    // the typist is already hammering at frame 0 - the poster frame is mid-action
    UI.frame(this.ty, t);
    this.ty.opacity = 1;
    this.ty.transform = 'translateY(' + (Math.sin(t * 5.2) * 3).toFixed(2) + 'px) rotate(' + (Math.sin(t * 0.7) * 0.6 - 1).toFixed(2) + 'deg)';
    this.k.opacity = 1;
    UI.type(this.cmd, CMD, t, -0.75, 20);
    this.cr.opacity = t > 0.55 ? 0 : (Math.floor(t / 0.5) % 2 ? 0.15 : 1);
    this.tm.transform = 'rotate(' + (-0.5 + 0.25 * Math.sin(t * 0.9)).toFixed(3) + 'deg)';
    this.l2.opacity = eo(seg(t, 0.62, 0.86));
    UI.card(this.pm, t, 1.25, 99, 1.2, -150);
    UI.slam(this.hot, t, 1.95, 0.2, 0, 1.45);
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.punch(this.v.roll, t, [0.55, 1.25, 1.95, 2.45, 2.78], 0.045);
  },
});
