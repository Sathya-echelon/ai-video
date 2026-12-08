const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above onto the hardening, then tilts down to the hooks folder going dead
const KEYS = [
  { t: 0, cx: 540, cy: -260, z: 1.08, r: -3 },
  { t: 0.45, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.9, from: 0.5, cx: 542, cy: 974, z: 1.02, r: 0 },
  { t: 4.5, from: 3.95, cx: 540, cy: 1960, z: 1.0, r: 1.5 },
  { t: 9.4, from: 4.55, cx: 544, cy: 1974, z: 1.03, r: 0 },
  { t: 10.0, from: 9.4, cx: -700, cy: 1974, z: 1.06, r: -5, ease: kit.ei },
];
const HOOKS = ['pre-commit', 'post-checkout', 'post-merge', 'post-index-change', 'pre-push'];
kit.scene('block', {
  init(kit) {
    const rows = HOOKS.map((h, i) =>
      '<div class="gxr bk-r' + i + '"><span>' + h + '</span><b class="bk-d' + i + '">dead</b></div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:152px;top:420px;width:820px;align-items:flex-start"><span class="sub bk-k">The standard hardening</span></div>' +
      '<div class="gxterm bk-tm" style="left:150px;top:510px;width:790px;height:252px">' +
        '<div class="gxtbar"><i></i><i></i><i></i><b>sandbox setup</b></div>' +
        '<div class="gxtbody">' +
          '<div class="gxm g">$ git config --local</div>' +
          '<div class="gxm w"><span class="bk-cmd"></span><span class="gxcar bk-cr"></span></div>' +
        '</div></div>' +
      UI.img(kit, 'padlock.webp', 'bk-pl', 'left:620px;top:880px;width:230px') +
      '<div class="words" style="left:152px;top:980px;width:820px;align-items:flex-start"><span class="tape pk bk-tp" style="font-size:58px">Hooks folder shut</span></div>' +
      '<div class="gxpan bk-fd" style="left:150px;top:1540px;width:790px;height:452px">' +
        '<div class="gxph">.git/hooks/</div>' + rows +
      '</div>' +
      '<div class="words" style="left:0;top:2120px;width:1080px;align-items:center">' +
        '<span class="stamp bk-st" style="position:relative;font-size:86px;transform-origin:50% 50%">All dead</span></div>',
      2800, '', 'window', UI.ghost('Hooks', -60, 1700, 470));
    const q = this.v.q;
    this.cmd = q('.bk-cmd'); this.cr = q('.bk-cr').style;
    this.k = q('.bk-k').style; this.tm = q('.bk-tm').style;
    this.pl = q('.bk-pl').style; this.tp = q('.bk-tp').style;
    this.fd = q('.bk-fd').style; this.st = q('.bk-st').style;
    this.rows = HOOKS.map((h, i) => ({ r: q('.bk-r' + i).style, d: q('.bk-d' + i).style }));
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    // part A: the hardening line types itself out
    const fade = 1 - eo(seg(t, 3.9, 4.25));
    this.k.opacity = eo(seg(t, 0.25, 0.55)) * fade;
    this.tm.opacity = fade;
    this.tm.transform = 'rotate(' + (-0.4 + 0.22 * Math.sin(t * 0.8)).toFixed(3) + 'deg)';
    UI.type(this.cmd, 'core.hooksPath /dev/null', t, 0.7, 15);
    this.cr.opacity = (t > 2.45 ? (Math.floor(t / 0.5) % 2 ? 0.15 : 1) : 1) * fade;
    UI.pop(this.pl, t, 2.45, -6, 240);
    this.pl.opacity = (t >= 2.45 ? 1 : 0) * fade;
    UI.slam(this.tp, t, 3.0, 0.22, -1.5, 1.5);
    this.tp.opacity = (t >= 3.0 ? 1 : 0) * fade;
    // part B: every script in the folder goes grey
    UI.card(this.fd, t, 4.5, 99, -1, -180);
    for (let i = 0; i < 5; i++) {
      const a = 5.3 + i * 0.42, p = eo(seg(t, a, a + 0.26));
      this.rows[i].r.filter = 'grayscale(1) opacity(' + (1 - 0.62 * p).toFixed(3) + ')';
      this.rows[i].r.textDecoration = p > 0.5 ? 'line-through' : 'none';
      this.rows[i].d.opacity = p;
    }
    UI.slam(this.st, t, 7.85, 0.26, -5, 1.75);
    UI.punch(this.v.roll, t, [3.0, 4.5, 5.3, 5.72, 6.14, 6.56, 6.98, 7.85], 0.045);
  },
});
