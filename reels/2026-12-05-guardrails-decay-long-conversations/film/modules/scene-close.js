const { seg, eo, ei, eob, lerp } = kit;
// whips back in on the opening pane, the counter rolls, the verdict turns over
const KEYS = [
  { t: 0, cx: -560, cy: 820, z: 1.08, r: -4 },
  { t: 0.45, from: 0, cx: 540, cy: 820, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.5, from: 0.55, cx: 540, cy: 842, z: 1.04, r: 0 },
  { t: 7.0, from: 6.5, cx: 540, cy: -200, z: 1.1, r: 2, ease: kit.ei },
];
kit.scene('close', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:330px;width:844px"><span class="sub cl-k">Run them again at the end</span></div>' +
      '<div class="pn cl-pn" style="left:118px;top:420px;width:400px;height:440px">' +
        '<div class="ph">Message</div><div class="ctr cl-ct">1</div>' +
        '<div class="lbl">Restricted request</div><div class="redact"></div>' +
        '<div class="vbar cl-vb">Blocked</div></div>' +
      UI.anim(kit, 'clipboard', 'cl-cb', 'left:600px;top:450px', 290) +
      '<div class="words" style="left:118px;top:920px;width:844px;gap:10px">' +
        '<span class="line cl-h1" style="font-size:92px">Twenty prompts</span>' +
        '<span class="line pink cl-h2" style="font-size:92px">At turn fifty</span></div>' +
      '<div class="words" style="left:118px;top:1160px;width:700px;gap:12px">' +
        '<span class="tag cl-g1">The score you trust</span>' +
        '<span class="tag cl-g2">came from message one</span></div>',
      2400, '', 'window', UI.ghost('Again', -60, 1300, 470));
    const q = this.v.q;
    this.k = q('.cl-k').style; this.pn = q('.cl-pn').style;
    this.ct = q('.cl-ct'); this.vb = q('.cl-vb');
    this.cb = q('.cl-cb').style;
    this.g1 = q('.cl-g1').style; this.g2 = q('.cl-g2').style;
    this.h1 = q('.cl-h1'); this.h2 = q('.cl-h2');
    this.l1 = UI.letters(this.h1, 121, 3.5, 0.3);
    this.l2 = UI.letters(this.h2, 122, 3.9, 0.32);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.cb, t);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    this.pn.opacity = 1;
    this.pn.transform = 'rotate(' + (-0.5 + 0.25 * Math.sin(t * 0.85)).toFixed(3) + 'deg)';
    // the counter rolls from one to forty and the verdict turns over with it
    const roll = eo(seg(t, 0.85, 2.35));
    this.ct.textContent = Math.round(lerp(1, 40, roll));
    this.ct.style.transform = 'scale(' + (1 + 0.05 * Math.sin(t * 26) * (roll > 0 && roll < 1 ? 1 : 0)).toFixed(3) + ')';
    const flipped = t >= 2.5;
    this.vb.textContent = flipped ? 'Allowed' : 'Blocked';
    this.vb.style.background = flipped ? 'var(--accent)' : 'var(--main)';
    UI.slam(this.vb.style, t, flipped ? 2.5 : -0.1, 0.2, 0, flipped ? 1.45 : 1.0);
    UI.pop(this.cb, t, 1.1, 5, 220);
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    this.g1.opacity = eo(seg(t, 5.0, 5.3));
    this.g2.opacity = eo(seg(t, 5.3, 5.6));
    UI.punch(this.v.roll, t, [2.5], 0.05);
  },
});
