const { seg, eo, ei, eio, eob, lerp } = kit;
// back to the opening split screen: the same sentence, the same two marks; the rule on a stamp
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.7, from: 0.42, cx: 540, cy: 962, z: 1.02, r: 0 },
  { t: 4.0, from: 3.7, cx: 540, cy: 980, z: 1.3, r: -3, ease: kit.ei },
];
const LIVE = ['Please', 'send', 'the', 'contact', 'to', 'Mrs', 'Perera', 'by', 'Friday.'];
const REC = ['Please', 'send', 'the', 'contract', 'to', 'Mrs', 'Pereira', 'by', 'Friday.'];
kit.scene('loop', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:300px;gap:10px">' +
        '<span class="sub lp-k" style="font-size:40px">Accuracy needs</span>' +
        '<span class="line pink lp-h" style="font-size:120px">the future</span>' +
      '</div>' +
      UI.tpanel('lp-l', 84, 560, 440, 540, 0, 'Live', LIVE, [3, 6], 50) +
      UI.tpanel('lp-r', 556, 560, 440, 540, 1, 'Recording', REC, [3, 6], 50) +
      '<div class="words" style="left:80px;top:1240px;gap:22px">' +
        '<span class="stamp solid lp-s" style="position:relative;font-size:58px;transform-origin:50% 50%">Record? Re-run it.</span>' +
        '<span class="tag lp-g" style="font-size:28px">That’s why live makes more mistakes</span>' +
      '</div>',
      2400, '', 'window', UI.ghost('Future', -40, 1560, 440));
    const q = this.v.q;
    this.k = q('.lp-k').style; this.h = UI.letters(q('.lp-h'), 81, 0.4, 0.4);
    this.l = q('.lp-l').style; this.r = q('.lp-r').style;
    this.re = [...q('.lp-r').querySelectorAll('.tr-e')];
    this.s = q('.lp-s').style; this.g = q('.lp-g').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.25, 0.5)); UI.reveal(this.h, t);
    this.l.transform = 'rotate(' + (-1.2 + 0.3 * Math.sin(t * 1.1)).toFixed(3) + 'deg)';
    this.r.transform = 'rotate(' + (1.0 + 0.3 * Math.sin(t * 0.9 + 1)).toFixed(3) + 'deg)';
    // on the recording the same two words come out right: marked blue
    for (const e of this.re) e.className = 'tr-w ' + (t >= 0.9 ? 'tr-k' : '');
    UI.slam(this.s, t, 1.5, 0.24, -3, 1.75);
    this.g.opacity = eo(seg(t, 2.3, 2.55));
    UI.punch(this.v.roll, t, [0.9, 1.5], 0.04);
  },
});
