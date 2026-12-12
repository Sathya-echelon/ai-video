const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is mid-action: the live transcript is still streaming in, its wrong words already marked; the recording is clean
const KEYS = [
  { t: 0, cx: 540, cy: 940, z: 1.03, r: -1 },
  { t: 0.9, from: 0, cx: 540, cy: 950, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.9, cx: 540, cy: 960, z: 1.03, r: 1 },
  { t: 5.0, from: 4.6, cx: 1620, cy: 960, z: 1.06, r: 5, ease: kit.ei },
];
const LIVE = ['Please', 'send', 'the', 'contact', 'to', 'Mrs', 'Perera', 'by', 'Friday.'];
const REC = ['Please', 'send', 'the', 'contract', 'to', 'Mrs', 'Pereira', 'by', 'Friday.'];
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:300px;gap:14px">' +
        '<span class="sub hk-k" style="font-size:34px">One sentence. Two transcripts.</span>' +
        '<span class="line" style="font-size:104px">Same company.</span>' +
        '<span class="line pink hk-d" style="font-size:104px;transform-origin:0 50%">Same day.</span>' +
      '</div>' +
      UI.tpanel('hk-l', 84, 640, 440, 540, 0, 'Live', LIVE, [3, 6], 50) +
      UI.tpanel('hk-r', 556, 640, 440, 540, 1, 'Recording', REC, [], 50) +
      '<div class="cl-w hk-mic" style="left:770px;top:1230px;width:230px;position:absolute">' + UI.anim(kit, 'mic', '', 'position:relative', 230) + '</div>' +
      '<div class="words" style="left:80px;top:1290px"><span class="stamp solid hk-s" style="position:relative;font-size:60px;transform-origin:50% 50%">Live: more mistakes</span></div>',
      2400, '', 'window', UI.ghost('Live', -40, 1560, 460));
    const q = this.v.q;
    this.d = q('.hk-d').style; this.s = q('.hk-s').style;
    this.lw = [...q('.hk-l').querySelectorAll('.tr-w')].map(e => e.style);
    this.l = q('.hk-l').style; this.r = q('.hk-r').style;
    this.mic = q('.hk-mic').style; this.ms = q('.hk-mic .spr').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    // live words stream in one by one (already half in at frame 0); wrong ones bump as they land
    LIVE.forEach((w, i) => {
      const at = -1.4 + i * 0.24, st = this.lw[i];
      st.opacity = t >= at ? 1 : 0;
      st.transform = (i === 3 || i === 6) && t >= at ? 'scale(' + (1 + 0.28 * Math.exp(-(t - at) * 7)).toFixed(3) + ') rotate(' + (i === 3 ? -3 : 2) + 'deg)' : 'none';
    });
    this.l.transform = 'rotate(' + (-1.2 + 0.3 * Math.sin(t * 1.1)).toFixed(3) + 'deg)';
    this.r.transform = 'rotate(' + (1.0 + 0.3 * Math.sin(t * 0.9 + 1)).toFixed(3) + 'deg)';
    UI.slam(this.d, t, 0.35, 0.22, -2, 1.5);
    UI.pop(this.mic, t, -0.4, 3, 0); UI.frame(this.ms, t);
    UI.slam(this.s, t, 1.5, 0.24, -4, 1.75);
    UI.punch(this.v.roll, t, [0.35, 1.5], 0.045);
  },
});
