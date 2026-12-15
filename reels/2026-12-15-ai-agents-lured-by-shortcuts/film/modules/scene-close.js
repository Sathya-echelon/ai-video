const { seg, eo, ei, eio, eob, lerp } = kit;
// back to the dungeon: the clock is frozen at 104:00 and the @ is still pacing; pushes in, then hands over to the end card
const KEYS = [
  { t: 0, cx: -600, cy: 975, z: 1.06, r: -5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.5, from: 0.5, cx: 540, cy: 990, z: 1.08, r: 0 },
];
kit.scene('close', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:330px;width:880px;gap:6px">' +
        '<span class="sub cl-k">That agent gave</span>' +
        '<span class="num pink cl-n" style="font-size:128px">104 minutes</span>' +
      '</div>' +
      UI.gmTerm(90, 580, 900, 540, 'Dungeon · level 4', 'cl-term') +
      '<div class="words" style="left:0;top:1020px;width:1080px;align-items:center"><span class="stamp solid cl-s" style="position:relative;font-size:84px;transform-origin:50% 50%">To a game</span></div>',
      2400, '', 'spot', UI.ghost('Bait', -40, 1250, 520));
    const q = this.v.q;
    this.at = q('.cl-term .gmat').style; this.tm = q('.cl-term .gmtm'); this.k = q('.cl-k').style; this.n = q('.cl-n').style; this.s = q('.cl-s').style;
    this.tm.style.background = 'var(--main)';
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.gmWalk(this.at, t);
    this.tm.textContent = UI.gmClock(6240);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.slam(this.n, t, 0.5, 0.24, -1.5, 1.6);
    UI.slam(this.s, t, 1.5, 0.24, -4, 1.75);
    UI.punch(this.v.roll, t, [0.5, 1.5], 0.05);
  },
});
