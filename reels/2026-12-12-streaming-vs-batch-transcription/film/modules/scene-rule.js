const { seg, eo, ei, eio, eob, lerp } = kit;
// from above: two lanes, picked by what the transcript is for
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.05, r: 3 },
  { t: 0.4, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.1, from: 0.4, cx: 540, cy: 966, z: 1.02, r: 0 },
  { t: 6.5, from: 6.1, cx: -620, cy: 970, z: 1.06, r: -5, ease: kit.ei },
];
kit.scene('rule', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:300px"><span class="sub ru-k" style="font-size:40px">Pick by what it’s for</span></div>' +
      '<div class="words" style="left:80px;top:400px"><span class="tape pk ru-t1" style="font-size:46px;transform-origin:50% 50%">Needs a reply now</span></div>' +
      '<div class="ru-hs" style="position:absolute;left:100px;top:500px;width:130px">' + UI.img(kit, 'handset.webp', '', 'position:relative;width:130px') + '</div>' +
      '<svg class="tr-arw" viewBox="0 0 1080 2400"><path class="pk-line ru-a1" d="M270 610 C 340 590, 420 600, 500 610"/>' + UI.arrowHead(500, 610, 6, 'pk-line ru-h1') +
        '<path class="bl-line ru-a2" d="M320 1075 C 370 1060, 420 1068, 470 1075"/>' + UI.arrowHead(470, 1075, 6, 'bl-line ru-h2') + '</svg>' +
      '<div class="words" style="left:540px;top:540px"><span class="line pink ru-l" style="font-size:140px">Live</span></div>' +
      '<div class="words" style="left:260px;top:700px"><span class="tag ru-g1" style="font-size:28px">Voice agents · live captions</span></div>' +
      '<div class="words" style="left:80px;top:880px"><span class="tape bl ru-t2" style="font-size:46px;transform-origin:50% 50%">Becomes a record</span></div>' +
      '<div class="ru-ds" style="position:absolute;left:70px;top:980px;width:230px">' + UI.img(kit, 'docstack.webp', '', 'position:relative;width:230px') + '</div>' +
      '<div class="words ru-rr" style="left:500px;top:1000px;gap:6px"><span class="blk bluet" style="font-size:54px">Re-run</span><span class="blk bluet" style="font-size:46px">the recording</span></div>' +
      '<div class="words" style="left:80px;top:1220px"><span class="tag ru-g2" style="font-size:28px">Minutes · compliance calls · contracts</span></div>' +
      '<div class="cl-w ru-cl" style="position:absolute;left:640px;top:1300px;width:300px">' + UI.anim(kit, 'stopwatch', '', 'position:relative', 300) + '</div>',
      2400, '', 'spot', UI.ghost('Rule', -40, 1560, 520));
    const q = this.v.q;
    this.k = q('.ru-k').style; this.t1 = q('.ru-t1').style; this.hs = q('.ru-hs').style;
    this.a1 = UI.draw(q('.ru-a1')); this.h1 = q('.ru-h1').style; this.a2 = UI.draw(q('.ru-a2')); this.h2 = q('.ru-h2').style;
    this.l = UI.letters(q('.ru-l'), 71, 1.2, 0.25); this.g1 = q('.ru-g1').style;
    this.t2 = q('.ru-t2').style; this.ds = q('.ru-ds').style; this.rr = q('.ru-rr').style; this.g2 = q('.ru-g2').style;
    this.cl = q('.ru-cl').style; this.cs = q('.ru-cl .spr').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.25, 0.5));
    UI.slam(this.t1, t, 0.5, 0.2, -2, 1.5); UI.pop(this.hs, t, 0.7, -8, 200);
    const a = eo(seg(t, 0.9, 1.2)); this.a1(a); this.h1.opacity = a > 0.98 ? 1 : 0;
    UI.reveal(this.l, t); this.g1.opacity = eo(seg(t, 1.6, 1.85));
    UI.slam(this.t2, t, 2.4, 0.2, 2, 1.5); UI.pop(this.ds, t, 2.6, 5, 200);
    const b = eo(seg(t, 2.8, 3.1)); this.a2(b); this.h2.opacity = b > 0.98 ? 1 : 0;
    UI.slam(this.rr, t, 3.2, 0.24, -2, 1.6); this.g2.opacity = eo(seg(t, 3.7, 3.95));
    UI.pop(this.cl, t, 1.4, 4, 240); UI.frame(this.cs, t); UI.out(this.cl, t, 2.2, 0.3);
    UI.punch(this.v.roll, t, [0.5, 2.4, 3.2], 0.035);
  },
});
