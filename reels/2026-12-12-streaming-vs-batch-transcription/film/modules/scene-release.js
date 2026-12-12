const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the right: the release lower third, then the two model cards and their stickers
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.42, cx: 540, cy: 966, z: 1.02, r: 0 },
  { t: 5.0, from: 4.6, cx: 540, cy: 2300, z: 1.05, r: -3, ease: kit.ei },
];
kit.scene('release', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="lt rl-lt" style="left:70px;top:310px;transform-origin:0 50%"><b>Google · 10 Dec 2026</b><span>Two speech-to-text models</span></div>' +
      '<div class="tr-mc rl-a" style="left:84px;top:560px;width:440px;height:420px;transform-origin:50% 0"><div class="tr-hd"><i></i>Streaming</div><b>Transcribe</b><i>Live 1</i><small>For live audio</small></div>' +
      '<div class="tr-mc b rl-b" style="left:556px;top:560px;width:440px;height:420px;transform-origin:50% 0"><div class="tr-hd"><i></i>Recorded</div><b>Transcribe</b><i>1</i><small>For recordings</small></div>' +
      '<div class="rl-h" style="position:absolute;left:180px;top:1030px;width:200px">' + UI.img(kit, 'handset.webp', '', 'position:relative;width:200px') + '</div>' +
      '<div class="rl-ds" style="position:absolute;left:620px;top:1080px;width:360px">' + UI.img(kit, 'docstack.webp', '', 'position:relative;width:360px') + '</div>' +
      '<div class="words" style="left:80px;top:1460px;gap:8px">' +
        '<span class="sub rl-k1" style="font-size:44px">One for live audio.</span>' +
        '<span class="sub rl-k2" style="font-size:44px;color:var(--accent)">One for recordings.</span>' +
      '</div>',
      2400, '', 'soft', UI.ghost('Two', -40, 1500, 520));
    const q = this.v.q;
    this.lt = q('.rl-lt').style; this.a = q('.rl-a').style; this.b = q('.rl-b').style;
    this.h = q('.rl-h').style; this.ds = q('.rl-ds').style; this.k1 = q('.rl-k1').style; this.k2 = q('.rl-k2').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.card(this.lt, t, 0.35, 99, -2, -120);
    UI.card(this.a, t, 0.85, 99, -3, -200);
    UI.card(this.b, t, 1.15, 99, 3, -200);
    UI.pop(this.h, t, 1.6, -6, 240); UI.pop(this.ds, t, 1.8, 4, 240);
    this.k1.opacity = eo(seg(t, 2.4, 2.7)); this.k2.opacity = eo(seg(t, 2.9, 3.2));
    UI.punch(this.v.roll, t, [0.85, 1.15], 0.035);
  },
});
