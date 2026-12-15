const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is mid-action: the @ is already pacing and the clock is about to hit 104:00; pulls out, whips right
const KEYS = [
  { t: 0, cx: 540, cy: 880, z: 1.1, r: -2 },
  { t: 0.7, from: 0.05, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.75, cx: 540, cy: 975, z: 1.03, r: 1 },
  { t: 5.0, from: 4.6, cx: 1620, cy: 975, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      UI.gmTerm(90, 560, 900, 560, 'Dungeon · level 4', 'hk-term') +
      UI.anim(kit, 'robomouse', 'hk-rm', 'left:640px;top:1120px', 330) +
      '<div class="words" style="left:0;top:1000px;width:1080px;align-items:center"><span class="stamp solid hk-s" style="position:relative;font-size:68px;transform-origin:50% 50%">Playing NetHack</span></div>',
      2600,
      '<div class="words hk-hd" style="left:96px;top:276px;width:890px;gap:6px">' +
        '<span class="sub" style="color:var(--second)">An AI hacker spent</span>' +
        '<span class="num pink hk-n" style="font-size:136px">104 / 120 min</span>' +
      '</div>',
      'spot', UI.ghost('Bait', -40, 1250, 520));
    const q = this.v.q;
    this.at = q('.hk-term .gmat').style; this.tm = q('.hk-term .gmtm'); this.rm = q('.hk-rm').style;
    this.s = q('.hk-s').style; this.hd = q('.hk-hd').style; this.n = q('.hk-n').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.gmWalk(this.at, t + 1.0);
    UI.frame(this.rm, t);
    // the clock runs out the last seconds to 104:00, then freezes
    const sec = Math.min(6240, 6232 + t * 10);
    this.tm.textContent = UI.gmClock(sec);
    this.tm.style.background = t >= 0.8 ? 'var(--main)' : 'var(--accent)';
    this.hd.opacity = 1;
    this.n.transform = 'scale(' + (1 + 0.06 * Math.exp(-Math.max(0, t - 0.8) * 8) * (t >= 0.8 ? 1 : 0)).toFixed(3) + ')';
    this.n.transformOrigin = '0 50%';
    UI.pop(this.rm, t, 0.4, -6, 240);
    UI.slam(this.s, t, 2.1, 0.24, -4, 1.75);
    this.hd.transform = 'translateX(' + (-1300 * ei(seg(t, 4.6, 5.0))).toFixed(1) + 'px)';
    UI.punch(this.v.roll, t, [0.8, 2.1], 0.05);
  },
});
