const { seg, eo, ei, eio, eob, lerp } = kit;
// pulls back off the dead hooks folder to show .git/config sitting beside it, untouched
const KEYS = [
  { t: 0, cx: 320, cy: 930, z: 1.42, r: 2 },
  { t: 0.8, from: 0, cx: 540, cy: 955, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.85, cx: 544, cy: 966, z: 1.03, r: 0 },
  { t: 5.0, from: 4.6, cx: 540, cy: -220, z: 1.1, r: -3, ease: kit.ei },
];
kit.scene('moved', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:152px;top:400px;width:820px;align-items:flex-start"><span class="sub mv-k">Git 2.54 moved them</span></div>' +
      '<div class="gxpan mv-h" style="left:96px;top:620px;width:390px;height:356px">' +
        '<div class="gxph">.git/hooks/</div>' +
        '<div class="gxr"><span>pre-commit</span></div>' +
        '<div class="gxr"><span>post-merge</span></div>' +
        '<div class="gxr"><span>pre-push</span></div>' +
        '<div class="gxveil mv-vl" style="inset:0"></div>' +
      '</div>' +
      '<div class="gxpan bl mv-c" style="left:574px;top:596px;width:400px;height:380px">' +
        '<div class="gxph">.git/config</div>' +
        '<div class="gxr"><span>[core]</span></div>' +
        '<div class="gxr"><span>[remote]</span></div>' +
        '<div class="gxr mv-hl"><span>[hook "x"]</span><span class="gxx">!</span></div>' +
      '</div>' +
      UI.anim(kit, 'rulebook', 'mv-rb', 'left:706px;top:938px', 270) +
      '<div class="words" style="left:152px;top:1210px;width:820px;gap:6px;align-items:flex-start">' +
        '<span class="sub mv-k2">The null device missed</span>' +
        '<span class="line pink mv-h2" style="font-size:115px">Into config</span>' +
      '</div>' +
      '<div class="words" style="left:152px;top:1508px;width:820px;align-items:flex-start"><span class="tag mv-tg">Git 2.54 - released 20 Apr 2026</span></div>',
      2400, '', 'soft', UI.ghost('Config', -70, 1360, 430));
    const q = this.v.q;
    this.k = q('.mv-k').style; this.k2 = q('.mv-k2').style;
    this.vl = q('.mv-vl').style; this.hl = q('.mv-hl').style; this.c = q('.mv-c').style;
    this.rb = q('.mv-rb').style; this.tg = q('.mv-tg').style;
    this.h2 = UI.letters(q('.mv-h2'), 31, 1.95, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.rb, t);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    this.vl.opacity = 0.2 + 0.52 * eo(seg(t, 0.2, 1.0));
    UI.card(this.c, t, 0.95, 99, 1.2, -120);
    const hp = eo(seg(t, 1.55, 1.85));
    this.hl.background = hp > 0.5 ? 'var(--main)' : 'transparent';
    this.hl.color = hp > 0.5 ? '#fff' : 'var(--second)';
    this.k2.opacity = eo(seg(t, 1.7, 2.0));
    UI.reveal(this.h2, t);
    UI.pop(this.rb, t, 2.6, 4, 220);
    UI.pop(this.tg, t, 3.5, -1, 70);
    UI.punch(this.v.roll, t, [0.95, 1.55, 1.95, 2.6], 0.045);
  },
});
