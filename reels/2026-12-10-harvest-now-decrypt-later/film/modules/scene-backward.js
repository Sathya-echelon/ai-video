const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above onto patch day, then the timeline arrow turns round
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.08, r: 3 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.42, cx: 540, cy: 975, z: 1.04, r: 0 },
  { t: 5.0, from: 4.6, cx: 1640, cy: 975, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('backward', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:340px"><span class="sub bw-k">Most teams wait for</span></div>' +
      '<div class="hn-w bw-cal" style="left:120px;top:440px;width:430px">' + UI.img(kit, 'calendar.webp', '', 'width:430px') + '</div>' +
      '<svg class="art" viewBox="0 0 1080 2600" preserveAspectRatio="none"><path class="pk-line bw-c" d="M372 640 C300 628 282 700 318 736 C356 776 440 766 452 712 C462 662 420 630 360 646"/></svg>' +
      '<div class="words" style="left:590px;top:520px"><span class="node bw-n" style="font-size:56px;transform-origin:50% 50%">Patch day</span></div>' +
      UI.anim(kit, 'clock', 'bw-ck', 'left:640px;top:660px', 290) +
      '<div class="words" style="left:100px;top:1120px;gap:6px">' +
        '<span class="line bw-h1" style="font-size:120px">It fails</span>' +
        '<span class="line pink bw-h2" style="font-size:120px">backward</span>' +
      '</div>' +
      '<svg class="art" viewBox="0 0 1080 2600" preserveAspectRatio="none">' +
        '<path class="bl-line bw-a1" d="M130 1440 L850 1440"/>' + UI.arrowHead(850, 1440, 0, 'bl-line bw-a1h') +
        '<path class="pk-line bw-a2" d="M820 1500 C600 1540 360 1540 140 1500"/>' + UI.arrowHead(140, 1500, 190, 'pk-line bw-a2h') +
      '</svg>' +
      '<span class="hn-tll bw-l1" style="left:130px;top:1560px;font-size:32px">Recorded traffic</span>' +
      '<span class="hn-tll pink bw-l2" style="left:740px;top:1380px;font-size:32px">Break</span>',
      2600, '', 'window', UI.ghost('Backward', -60, 1640, 400));
    const q = this.v.q;
    this.k = q('.bw-k').style; this.cal = q('.bw-cal').style; this.n = q('.bw-n').style; this.ck = q('.bw-ck').style;
    this.c = UI.draw(q('.bw-c'));
    this.a1 = UI.draw(q('.bw-a1')); this.a1h = q('.bw-a1h').style;
    this.a2 = UI.draw(q('.bw-a2')); this.a2h = q('.bw-a2h').style;
    this.l1 = q('.bw-l1').style; this.l2 = q('.bw-l2').style;
    this.h1 = UI.letters(q('.bw-h1'), 41, 2.0, 0.3); this.h2 = UI.letters(q('.bw-h2'), 42, 2.3, 0.35);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.25, 0.5));
    UI.pop(this.cal, t, 0.4, -3, 260);
    this.c(eo(seg(t, 0.95, 1.35)));
    UI.slam(this.n, t, 1.2, 0.22, 3, 1.7);
    UI.frame(this.ck, t);
    UI.pop(this.ck, t, 1.55, 4, 240);
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    this.a1(eo(seg(t, 1.9, 2.4))); this.a1h.opacity = t >= 2.4 ? 1 : 0;
    this.l2.opacity = eo(seg(t, 2.4, 2.6));
    this.a2(eio(seg(t, 3.0, 3.6))); this.a2h.opacity = t >= 3.6 ? 1 : 0;
    this.l1.opacity = eo(seg(t, 3.5, 3.75));
    UI.punch(this.v.roll, t, [1.2, 3.6], 0.045);
  },
});
