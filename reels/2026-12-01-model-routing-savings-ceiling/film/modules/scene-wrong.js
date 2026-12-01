const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left, holds on the relabelled lanes, tilts down to the misroutes, drops out
const KEYS = [
  { t: 0, cx: -560, cy: 910, z: 1.06, r: 4 },
  { t: 0.46, from: 0, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.95, from: 0.54, cx: 540, cy: 924, z: 1.03, r: 0 },
  { t: 4.6, from: 3.95, cx: 540, cy: 2410, z: 1.0, r: -1 },
  { t: 8.05, from: 4.7, cx: 540, cy: 2424, z: 1.03, r: 0 },
  { t: 8.5, from: 8.05, cx: 540, cy: 3780, z: 1.06, r: 3, ease: kit.ei },
];
const CAT = [{ x: 120, w: 'Code' }, { x: 400, w: 'Math' }, { x: 660, w: 'Other' }];
kit.scene('wrong', {
  init(kit) {
    const cats = CAT.map((c, i) =>
      '<span class="tape wr-c' + i + (i === 1 ? ' bl' : '') + '" style="position:absolute;left:' + c.x + 'px;top:880px;font-size:60px;transform-origin:50% 50%">' + c.w + '</span>').join('');
    const col = (p, x, a, b, dest) =>
      '<div class="rtcard wr-' + p + 'c" style="left:' + x + 'px;top:2080px;width:400px;height:170px">' +
        '<span class="lbl" style="font-size:22px">The request</span>' +
        '<span class="blk" style="font-size:34px">' + a + '</span>' +
        '<span class="blk" style="font-size:34px">' + b + '</span>' +
      '</div>' +
      '<div class="words" style="left:' + x + 'px;top:2372px;width:400px;align-items:center">' +
        '<span class="node pk wr-' + p + 'n" style="font-size:26px">' + dest + '</span></div>';
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px;gap:8px">' +
        '<span class="sub wr-k">So the fragile part</span>' +
        '<span class="line s wr-h1">Sorted by</span>' +
        '<span class="line s pink wr-h2">category</span>' +
      '</div>' +
      '<span class="tape wr-d0 bl" style="position:absolute;left:120px;top:680px;font-size:60px;transform-origin:50% 50%">Easy</span>' +
      '<span class="tape wr-d1" style="position:absolute;left:420px;top:680px;font-size:60px;transform-origin:50% 50%">Hard</span>' +
      cats +
      '<div class="words" style="left:120px;top:1030px;width:700px"><span class="tag wr-tg">Not by difficulty</span></div>' +
      UI.anim(kit, 'hammer', 'wr-hm', 'left:600px;top:1180px', 330) +
      '<div class="words" style="left:120px;top:1800px;width:840px"><span class="sub wr-k2">Misroutes go both ways</span></div>' +
      col('a', 110, 'Trivial code', 'question', 'To the biggest model') +
      col('b', 560, 'A jailbreak', 'attempt', 'To the weakest model') +
      '<svg class="art wr-sv">' +
        '<path class="pk-line wr-s0" d="M108 726 H672"/>' +
        '<path class="rtwire wr-a0" d="M310 2272 V2330"/>' + UI.arrowHead(310, 2352, 90, 'rtwire wr-ah0') +
        '<path class="rtwire wr-a1" d="M760 2272 V2330"/>' + UI.arrowHead(760, 2352, 90, 'rtwire wr-ah1') +
      '</svg>' +
      '<div class="words" style="left:110px;top:2500px;width:830px"><span class="tag wr-tg2">Router audit ' + '·' + ' arXiv 2504.07113</span></div>',
      3840, '', 'window', UI.ghost('Wrong', -70, 1280, 450));
    const q = this.v.q;
    this.k = q('.wr-k').style; this.h1 = q('.wr-h1'); this.h2 = q('.wr-h2');
    this.d = [0, 1].map(i => q('.wr-d' + i).style);
    this.c = [0, 1, 2].map(i => q('.wr-c' + i).style);
    this.s0 = UI.draw(q('.wr-s0'));
    this.tg = q('.wr-tg').style; this.k2 = q('.wr-k2').style; this.tg2 = q('.wr-tg2').style;
    this.hm = q('.wr-hm').style;
    this.ac = q('.wr-ac').style; this.an = q('.wr-an').style;
    this.bc = q('.wr-bc').style; this.bn = q('.wr-bn').style;
    this.a0 = UI.draw(q('.wr-a0')); this.ah0 = q('.wr-ah0').style;
    this.a1 = UI.draw(q('.wr-a1')); this.ah1 = q('.wr-ah1').style;
    this.l1 = UI.letters(this.h1, 81, 0.3, 0.34);
    this.l2 = UI.letters(this.h2, 82, 0.58, 0.32);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.hm, t);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    // the two difficulty labels land, get struck out, and three category labels take their place
    UI.slam(this.d[0], t, 1.0, 0.2, -2, 1.5);
    UI.slam(this.d[1], t, 1.25, 0.2, 2, 1.5);
    this.s0(eo(seg(t, 1.95, 2.3)) * (1 - seg(t, 2.45, 2.65)));
    const gone = seg(t, 2.45, 2.65);
    this.d.forEach(st => { st.opacity = (+st.opacity || 0) * (1 - gone); });
    this.c.forEach((st, i) => UI.slam(st, t, 2.7 + i * 0.26, 0.2, (i - 1) * 2, 1.55));
    UI.pop(this.tg, t, 3.6, -1, -70);
    UI.pop(this.hm, t, 3.25, 5, 230);
    this.k2.opacity = eo(seg(t, 4.85, 5.15));
    UI.slam(this.ac, t, 5.3, 0.22, -1.2, 1.45);
    this.a0(eo(seg(t, 5.65, 5.9))); this.ah0.opacity = t > 5.86 ? 1 : 0;
    UI.slam(this.an, t, 5.95, 0.2, 1.2, 1.5);
    UI.slam(this.bc, t, 6.45, 0.22, 1.2, 1.45);
    this.a1(eo(seg(t, 6.8, 7.05))); this.ah1.opacity = t > 7.01 ? 1 : 0;
    UI.slam(this.bn, t, 7.1, 0.2, -1.2, 1.5);
    UI.pop(this.tg2, t, 7.6, -1, 70);
    UI.punch(this.v.roll, t, [1.0, 1.25, 2.7, 2.96, 3.22, 5.3, 5.95, 6.45, 7.1], 0.045);
  },
});
