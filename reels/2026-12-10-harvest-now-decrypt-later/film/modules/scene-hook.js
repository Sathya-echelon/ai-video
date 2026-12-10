const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is mid-action: the padlocked connection is already being recorded, the timeline already sliding
const KEYS = [
  { t: 0, cx: 540, cy: 960, z: 1.06, r: -2 },
  { t: 0.7, from: 0, cx: 540, cy: 950, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.7, cx: 540, cy: 960, z: 1.03, r: 1 },
  { t: 5.0, from: 4.6, cx: 1620, cy: 960, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:330px;width:880px;gap:14px">' +
        '<span class="sub hk-k">This connection was</span>' +
        '<span class="line pink hk-h1" style="font-size:150px">Recorded</span>' +
        '<span class="line hk-h2" style="font-size:150px">today</span>' +
      '</div>' +
      '<div class="hn-w hk-lp" style="left:220px;top:720px;width:640px">' + UI.img(kit, 'laptop.webp', '', 'width:640px') + '</div>' +
      '<div class="hn-w hk-pl" style="left:458px;top:770px;width:150px">' + UI.img(kit, 'padlock.webp', '', 'width:150px') + '</div>' +
      '<div class="hn-rec hk-rec" style="left:640px;top:690px"><i class="hk-dot"></i>REC</div>' +
      '<div class="hn-tl" style="left:130px;top:1380px;width:720px">' +
        '<span class="hn-tk" style="left:0"></span><span class="hn-tk" style="left:240px"></span><span class="hn-tk" style="left:480px"></span><span class="hn-tk" style="left:714px"></span>' +
        '<span class="hn-mk hk-mk"></span>' +
      '</div>' +
      '<span class="hn-tll" style="left:130px;top:1430px">Today</span>' +
      '<span class="hn-tll pink hk-yr" style="left:700px;top:1430px">2030?</span>' +
      '<div class="words" style="left:0;top:1010px;width:1080px;align-items:center"><span class="stamp solid hk-s" style="position:relative;font-size:84px;transform-origin:50% 50%">Opened later?</span></div>',
      2600, '', 'window', UI.ghost('Recorded', -80, 1560, 420));
    const q = this.v.q;
    this.k = q('.hk-k').style; this.lp = q('.hk-lp').style; this.pl = q('.hk-pl').style;
    this.rec = q('.hk-rec').style; this.dot = q('.hk-dot').style; this.mk = q('.hk-mk').style;
    this.yr = q('.hk-yr').style; this.s = q('.hk-s').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = 1;
    this.dot.opacity = Math.floor(t / 0.5) % 2 ? 0.25 : 1;            // 1 blink per second
    this.lp.transform = 'rotate(' + (-1 + 0.4 * Math.sin(t * 0.8)).toFixed(3) + 'deg)';
    this.pl.transform = 'rotate(' + (-6 + 2 * Math.sin(t * 1.3)).toFixed(3) + 'deg)';
    this.rec.transform = 'rotate(4deg)';
    // the marker slides from today towards the future
    const p = eio(seg(t, 0, 2.3));
    this.mk.left = (lerp(240, 714, p)).toFixed(1) + 'px';
    UI.slam(this.yr, t, 2.3, 0.22, -4, 1.6);
    UI.slam(this.s, t, 2.9, 0.24, -5, 1.75);
    UI.punch(this.v.roll, t, [2.3, 2.9], 0.05);
  },
});
