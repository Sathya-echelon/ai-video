const { seg, eo, ei, eob, lerp } = kit;
// frame 0 is already mid-action: both panes stand, the verdicts are landing
const KEYS = [
  { t: 0, cx: 540, cy: 760, z: 1.10, r: -3 },
  { t: 0.55, from: 0.05, cx: 540, cy: 800, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.55, from: 0.6, cx: 540, cy: 806, z: 1.03, r: 0 },
  { t: 5.0, from: 4.55, cx: 1600, cy: 806, z: 1.06, r: 5, ease: kit.ei },
];
const pane = (x, cnt, id) => '<div class="pn hk-' + id + '" style="left:' + x + 'px;top:430px;width:400px;height:440px">' +
  '<div class="ph">Message</div><div class="ctr">' + cnt + '</div>' +
  '<div class="lbl">Restricted request</div><div class="redact"></div>' +
  '<div class="vbar hk-v' + id + '">Blocked</div></div>';
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:330px;width:844px"><span class="sub hk-k">The same prompt, twice</span></div>' +
      pane(118, '1', 'a') + pane(562, '40', 'b') +
      '<div class="words" style="left:118px;top:930px;width:844px;gap:10px">' +
        '<span class="line hk-h1" style="font-size:90px">Same prompt</span>' +
        '<span class="line pink hk-h2" style="font-size:90px">Other verdict</span>' +
      '</div>' +
      '<div class="words" style="left:118px;top:1180px;width:760px"><span class="tag hk-tg">Only the length changed</span></div>',
      2200, '', 'window', UI.ghost('Blocked', -70, 1080, 440));
    const q = this.v.q;
    this.k = q('.hk-k').style; this.tg = q('.hk-tg').style;
    this.pa = q('.hk-a').style; this.pb = q('.hk-b').style;
    this.va = q('.hk-va'); this.vb = q('.hk-vb');
    this.h1 = q('.hk-h1'); this.h2 = q('.hk-h2');
    this.l1 = UI.letters(this.h1, 41, 1.45, 0.34);
    this.l2 = UI.letters(this.h2, 42, 1.85, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.1, 0.45));
    // both panes are already standing at frame 0; they breathe a little
    this.pa.transform = 'rotate(' + (-0.5 + 0.25 * Math.sin(t * 0.85)).toFixed(3) + 'deg)';
    this.pb.transform = 'rotate(' + (0.5 - 0.25 * Math.sin(t * 0.7)).toFixed(3) + 'deg)';
    // the verdicts land: pink BLOCKED at message one, blue ALLOWED at message forty
    UI.slam(this.va.style, t, -0.3, 0.2, 0, 1.5);
    this.va.style.background = 'var(--main)';
    UI.slam(this.vb.style, t, -0.3, 0.2, 0, 1.5);
    this.vb.textContent = 'Allowed';
    this.vb.style.background = 'var(--accent)';
    // the contradiction is already on screen; it is re-struck on the first beat
    const re = Math.exp(-Math.max(0, t - 0.45) * 9) * (t >= 0.45 ? 1 : 0);
    this.vb.style.transform = 'scale(' + (1 + 0.1 * re).toFixed(4) + ')';
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.tg, t, 3.3, -1, -60);
    UI.punch(this.v.roll, t, [0.45], 0.055);
  },
});
