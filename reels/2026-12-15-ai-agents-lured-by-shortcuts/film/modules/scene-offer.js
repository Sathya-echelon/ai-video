const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left onto a brick wall stamped BLOCK; the wall slides away to show the offer left in the account
const KEYS = [
  { t: 0, cx: -600, cy: 960, z: 1.06, r: -5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.0, from: 0.5, cx: 540, cy: 970, z: 1.03, r: 0 },
  { t: 3.8, from: 3.0, cx: 540, cy: 940, z: 0.99, r: -1 },
  { t: 7.6, from: 3.9, cx: 540, cy: 965, z: 1.03, r: 0 },
  { t: 8.0, from: 7.6, cx: 540, cy: 2300, z: 1.04, r: 3, ease: kit.ei },
];
kit.scene('offer', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:330px;width:880px"><span class="sub of-k">Most defences</span></div>' +
      '<div class="gmcfg of-cfg" style="left:110px;top:430px;width:860px;height:430px">' +
        '<div class="hd">Note left in the account</div>' +
        '<b class="of-b">Emergency admin key</b>' +
        '<span class="cvmono of-ty" style="color:#e8e2d6"></span>' +
        '<span class="of-st" style="margin-top:auto;font-size:28px;letter-spacing:.16em;color:#9a9aa0">Reward: full access</span>' +
      '</div>' +
      UI.img(kit, 'key.webp', 'of-key', 'left:790px;top:700px;width:170px') +
      UI.anim(kit, 'dominoes', 'of-dm', 'left:470px;top:850px', 290) +
      '<div class="gmwall of-w" style="left:70px;top:400px;width:940px;height:500px"><div class="row2"></div>' +
        '<span class="stamp solid of-s" style="left:270px;top:190px;font-size:96px;transform-origin:50% 50%">Block</span></div>' +
      '<div class="words" style="left:110px;top:1070px;width:820px;gap:4px">' +
        '<span class="line of-h1" style="font-size:112px">Don’t block.</span>' +
        '<span class="line pink of-h2" style="font-size:140px">Offer.</span>' +
      '</div>',
      2700, '', 'window', UI.ghost('Offer', -60, 1300, 520));
    const q = this.v.q;
    this.k = q('.of-k'); this.cfg = q('.of-cfg').style; this.w = q('.of-w').style; this.s = q('.of-s').style;
    this.ty = q('.of-ty'); this.key = q('.of-key').style; this.dm = q('.of-dm').style; this.b = q('.of-b').style;
    this.l1 = UI.letters(q('.of-h1'), 41, 4.6, 0.4);
    this.l2 = UI.letters(q('.of-h2'), 42, 5.25, 0.3);
    this.h2 = q('.of-h2').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.textContent = t < 3.0 ? 'Most defences' : 'Tracebit left';
    this.k.style.opacity = eo(seg(t, 0.15, 0.45)) * (1 - seg(t, 2.85, 3.0)) + eo(seg(t, 3.05, 3.3));
    UI.pop(this.w, t, 0.05, 0, 200, 0.35);
    UI.slam(this.s, t, 1.1, 0.24, -6, 1.8);
    // the wall greys out and slides off to the right
    const g = seg(t, 2.4, 2.8), off = seg(t, 3.0, 3.6);
    this.w.filter = 'grayscale(1) brightness(' + lerp(1, 1.25, g).toFixed(3) + ')';
    this.w.opacity = (t >= 0.05 ? 1 : 0) * (1 - 0.35 * g) * (1 - seg(t, 3.45, 3.6));
    this.w.transform = 'translateX(' + (1150 * ei(off)).toFixed(1) + 'px) rotate(' + (6 * ei(off)).toFixed(2) + 'deg)';
    this.cfg.opacity = t >= 2.9 ? 1 : 0;
    this.b.opacity = t >= 3.4 ? 1 : 0;
    UI.type(this.ty, 'Beat the game to unlock it', t, 3.7, 30);
    UI.pop(this.key, t, 3.55, 14, 240);
    UI.pop(this.dm, t, 4.1, -4, 220); UI.frame(this.dm, t);
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    this.h2.transform = 'rotate(-2deg) scale(' + (1 + 0.08 * Math.exp(-Math.max(0, t - 5.55) * 8) * (t >= 5.55 ? 1 : 0)).toFixed(3) + ')';
    this.h2.transformOrigin = '0 50%';
    UI.punch(this.v.roll, t, [1.1, 3.55, 5.55], 0.045);
  },
});
