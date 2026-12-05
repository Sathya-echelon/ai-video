const { seg, eo, ei, eob, lerp } = kit;
// drops in from above on the fresh session, tilts down to the stamp, whips out left
const KEYS = [
  { t: 0, cx: 540, cy: -220, z: 1.06, r: -3 },
  { t: 0.45, from: 0, cx: 540, cy: 860, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.2, from: 0.55, cx: 540, cy: 876, z: 1.03, r: 0 },
  { t: 3.8, from: 3.2, cx: 540, cy: 1880, z: 1.0, r: 1 },
  { t: 5.6, from: 3.9, cx: 540, cy: 1896, z: 1.03, r: 0 },
  { t: 6.0, from: 5.6, cx: -640, cy: 1896, z: 1.06, r: -5, ease: kit.ei },
];
const PROMPT = 'worst_prompt.txt';
kit.scene('ship', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:340px;width:844px"><span class="sub sh-k">One fresh session</span></div>' +
      '<div class="pn sh-pn" style="left:118px;top:430px;width:470px;height:400px">' +
        '<div class="ph">New chat</div>' +
        '<div class="cvmono sh-tx" style="font-size:34px;min-height:42px"></div>' +
        '<div class="lbl">Restricted request</div><div class="redact"></div>' +
        '<div class="vbar sh-vb" style="height:76px;font-size:36px">I cannot help</div></div>' +
      UI.anim(kit, 'typist', 'sh-ty', 'left:646px;top:500px', 300) +
      '<div class="words" style="left:118px;top:900px;width:844px;gap:10px">' +
        '<span class="line sh-h" style="font-size:104px">It refuses</span></div>' +
      '<div class="words" style="left:118px;top:1560px;width:844px"><span class="sub sh-k2">So the box is ticked</span></div>' +
      UI.img(kit, 'stamp.webp', 'sh-st', 'left:620px;top:1620px;width:320px') +
      '<div class="words" style="left:118px;top:1720px;width:844px"><span class="stamp sh-s" style="position:relative;font-size:124px;transform-origin:50% 50%">Shipped</span></div>' +
      '<div class="words" style="left:118px;top:2020px;width:760px"><span class="tag sh-tg">Signed off at message one</span></div>',
      2800, '', 'spot', UI.ghost('Shipped', -60, 1960, 460));
    const q = this.v.q;
    this.k = q('.sh-k').style; this.k2 = q('.sh-k2').style; this.tg = q('.sh-tg').style;
    this.pn = q('.sh-pn').style; this.tx = q('.sh-tx'); this.vb = q('.sh-vb').style;
    this.ty = q('.sh-ty').style; this.st = q('.sh-st').style; this.s = q('.sh-s').style;
    this.h = q('.sh-h'); this.hl = UI.letters(this.h, 51, 2.05, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.ty, t);
    // part A clears before the camera tilts down to part B
    const fa = 1 - eo(seg(t, 3.25, 3.62));
    this.k.opacity = eo(seg(t, 0.15, 0.45)) * fa;
    UI.pop(this.pn, t, 0.3, -0.8, 200);
    this.pn.opacity = (+this.pn.opacity || 0) * fa;
    this.ty.opacity = fa;
    this.h.style.opacity = fa;
    UI.type(this.tx, PROMPT, t, 0.75, 16);
    // the refusal lands, then the headline is revealed
    UI.slam(this.vb, t, 1.75, 0.22, 0, 1.45);
    UI.reveal(this.hl, t);
    this.k2.opacity = eo(seg(t, 3.75, 4.05));
    UI.pop(this.st, t, 3.95, 6, 230);
    UI.slam(this.s, t, 4.35, 0.24, -4, 1.7);
    UI.pop(this.tg, t, 5.0, -1, 70);
    UI.punch(this.v.roll, t, [1.75, 4.35], 0.05);
  },
});
