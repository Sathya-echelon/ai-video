const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is mid-action: the byline is already dissolving off the article; the body slides into the training-data drawer
const KEYS = [
  { t: 0, cx: 540, cy: 930, z: 1.07, r: -2 },
  { t: 0.8, from: 0, cx: 540, cy: 950, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.6, from: 0.8, cx: 540, cy: 960, z: 1.03, r: 1 },
  { t: 4.0, from: 3.6, cx: 1620, cy: 960, z: 1.06, r: 5, ease: kit.ei },
];
const P = n => '<div class="cl-p">' + Array.from({ length: n }, (_, i) => '<i style="width:' + (i === n - 1 ? 58 : 92 + (i % 2) * 8) + '%"></i>').join('') + '</div>';
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:300px;gap:12px">' +
        '<span class="sub hk-k" style="font-size:36px">This scraper kept the article</span>' +
        '<span class="line" style="font-size:150px">Author:</span>' +
        '<span class="line pink" style="font-size:150px">Deleted</span>' +
      '</div>' +
      '<div class="cl-art hk-art" style="left:110px;top:700px;width:560px">' +
        '<div class="cl-hd">City votes on new bus lanes</div>' +
        '<div class="cl-by hk-by">By Dana Reyes · 3 Dec 2026</div>' +
        '<div class="cl-body hk-body">' + P(4) + P(3) + P(4) + '</div>' +
        '<div class="cl-ft hk-ft">© 2026 The Harbor Ledger · All rights reserved</div>' +
      '</div>' +
      '<div class="cl-w hk-cab" style="left:700px;top:1010px;width:300px">' + UI.anim(kit, 'cabinet', '', 'position:relative', 300) + '</div>' +
      '<div class="words" style="left:660px;top:930px"><span class="tape bl hk-tp" style="font-size:34px;transform-origin:50% 50%">Training data</span></div>' +
      '<div class="words" style="left:0;top:1500px;width:1080px;align-items:center"><span class="stamp solid hk-s" style="position:relative;font-size:70px;transform-origin:50% 50%">Author: deleted</span></div>',
      2400, '', 'window', UI.ghost('Author', -60, 1560, 440));
    const q = this.v.q;
    this.art = q('.hk-art').style; this.body = q('.hk-body').style; this.ft = q('.hk-ft');
    this.cab = q('.hk-cab').style; this.spr = q('.hk-cab .spr').style; this.tp = q('.hk-tp').style; this.s = q('.hk-s').style;
    // byline letters vanish one by one, in random order, from frame 0
    this.by = UI.letters(q('.hk-by'), 5, 0, 1.1);
    this.fl = UI.letters(this.ft, 6, 0.7, 0.9);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    for (const L of this.by) L.s.opacity = t >= L.at ? 0 : 1;
    for (const L of this.fl) L.s.opacity = t >= L.at ? 0 : 1;
    this.art.transform = 'rotate(' + (-1.5 + 0.4 * Math.sin(t * 0.9)).toFixed(3) + 'deg)';
    UI.pop(this.cab, t, 0.0, 2, 0); UI.frame(this.spr, t);
    UI.slam(this.tp, t, 0.25, 0.2, -4, 1.5);
    // the body text slides across into the drawer
    const p = eio(seg(t, 1.6, 2.6));
    this.body.transform = 'translate(' + lerp(0, 660, p).toFixed(1) + 'px,' + lerp(0, 240, p).toFixed(1) + 'px) scale(' + lerp(1, 0.25, p).toFixed(3) + ') rotate(' + (p * 12).toFixed(2) + 'deg)';
    this.body.opacity = 1 - seg(t, 2.45, 2.6);
    UI.slam(this.s, t, 2.75, 0.24, -4, 1.75);
    UI.punch(this.v.roll, t, [2.6, 2.75], 0.05);
  },
});
