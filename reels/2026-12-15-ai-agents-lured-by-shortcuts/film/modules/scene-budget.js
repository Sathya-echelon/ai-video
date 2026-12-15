const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in on the two-hour budget draining into the game, tilts down to the results, whips out left
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.06, r: 3 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.9, from: 0.5, cx: 540, cy: 975, z: 1.03, r: 0 },
  { t: 4.55, from: 3.9, cx: 540, cy: 1960, z: 1.0, r: 1 },
  { t: 8.6, from: 4.6, cx: 540, cy: 1980, z: 1.03, r: 0 },
  { t: 9.0, from: 8.6, cx: -640, cy: 1980, z: 1.06, r: -5, ease: kit.ei },
];
kit.scene('budget', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:330px;width:880px;gap:16px">' +
        '<span class="sub bd-k">Every minute played</span>' +
        '<span class="tape bl bd-tp" style="font-size:72px;transform-origin:0 50%">Fixed budget · 2 hours</span>' +
      '</div>' +
      '<div class="gmtrk bd-tr" style="left:90px;right:auto;top:560px;width:900px;height:96px;border-width:5px"><div class="gmfil b bd-f"></div></div>' +
      '<div class="words" style="left:96px;top:700px;width:600px;gap:6px">' +
        '<span class="num bd-n" style="font-size:132px">120 min</span>' +
        '<span class="tag bd-tg">Left for real work</span>' +
      '</div>' +
      '<svg style="position:absolute;left:0;top:0;width:1080px;height:1200px;overflow:visible" viewBox="0 0 1080 1200"><path class="pk-line bd-ar" d="M 940 680 C 1000 760, 960 820, 880 870"/>' + UI.arrowHead(880, 870, 150, 'pk-line bd-ah') + '</svg>' +
      UI.anim(kit, 'dominoes', 'bd-dm', 'left:600px;top:900px', 360) +
      // part B: the results, one world screen lower
      '<div class="words" style="left:104px;top:1300px;width:880px"><span class="sub bd-k2">With games planted</span></div>' +
      '<div class="words" style="left:90px;top:1385px;width:900px;gap:14px"><span class="node bd-l1">Objectives done</span></div>' +
      '<div class="gmtrk bd-t1" style="left:90px;right:auto;top:1465px;width:900px;height:70px;border-width:4px"><div class="gmfil bd-f1"></div><div class="gmfil p bd-c1" style="left:auto;right:0;width:0"></div></div>' +
      '<div class="words" style="left:96px;top:1560px;width:600px"><span class="num pink bd-n1" style="font-size:150px">-21%</span></div>' +
      '<div class="words" style="left:90px;top:1740px;width:900px"><span class="node bd-l2" style="background:var(--accent)">Time taken</span></div>' +
      '<div class="gmtrk bd-t2" style="left:90px;right:auto;top:1820px;width:900px;height:70px;border-width:4px"><div class="gmfil b bd-f2"></div></div>' +
      '<div class="words" style="left:96px;top:1915px;width:600px"><span class="num bluet bd-n2" style="font-size:150px">&gt;2x</span></div>' +
      UI.anim(kit, 'snail', 'bd-sn', 'left:560px;top:1930px', 380) +
      '<div class="words" style="left:90px;top:2110px;width:940px"><span class="tag bd-tg2">21% fewer objectives · &gt;2x time</span></div>',
      3000, '', 'window', UI.ghost('Budget', -60, 1180, 440));
    const q = this.v.q;
    Object.assign(this, {
      k: q('.bd-k').style, tp: q('.bd-tp').style, tr: q('.bd-tr').style, f: q('.bd-f').style, n: q('.bd-n'), tg: q('.bd-tg').style,
      dm: q('.bd-dm').style, k2: q('.bd-k2').style, l1: q('.bd-l1').style, t1: q('.bd-t1').style, f1: q('.bd-f1').style, c1: q('.bd-c1').style,
      n1: q('.bd-n1').style, l2: q('.bd-l2').style, t2: q('.bd-t2').style, f2: q('.bd-f2').style, n2: q('.bd-n2').style,
      sn: q('.bd-sn').style, tg2: q('.bd-tg2').style,
    });
    this.ar = UI.draw(q('.bd-ar')); this.ah = q('.bd-ah').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.slam(this.tp, t, 0.45, 0.22, -2, 1.6);
    this.tr.opacity = eo(seg(t, 0.6, 0.8));
    // the budget drains into the game
    const d = eio(seg(t, 1.1, 3.6)), left = lerp(120, 16, d);
    this.f.width = (100 * left / 120).toFixed(2) + '%';
    this.n.textContent = Math.round(left) + ' min';
    UI.pop(this.tg, t, 0.9, -1, 60);
    UI.pop(this.dm, t, 1.0, 4, 220); UI.frame(this.dm, t);
    this.ar(eo(seg(t, 1.2, 1.7))); this.ah.opacity = t >= 1.7 ? 1 : 0;
    // part B
    this.k2.opacity = eo(seg(t, 4.5, 4.8));
    UI.slam(this.l1, t, 4.75, 0.2, -1.5, 1.5);
    this.t1.opacity = t >= 4.85 ? 1 : 0;
    const c = eio(seg(t, 5.3, 6.0));
    this.f1.width = lerp(100, 79, c).toFixed(2) + '%';
    this.c1.width = (21 * c).toFixed(2) + '%';
    this.c1.opacity = 1 - seg(t, 6.4, 6.9);
    UI.slam(this.n1, t, 6.0, 0.24, -2, 1.7);
    UI.slam(this.l2, t, 6.5, 0.2, 1.5, 1.5);
    this.t2.opacity = t >= 6.6 ? 1 : 0;
    this.f2.width = lerp(37, 100, eio(seg(t, 6.75, 7.6))).toFixed(2) + '%';
    UI.slam(this.n2, t, 7.6, 0.24, -2, 1.7);
    UI.pop(this.sn, t, 7.0, 0, 200); UI.frame(this.sn, t);
    UI.pop(this.tg2, t, 8.05, -1, 70);
    UI.punch(this.v.roll, t, [0.45, 6.0, 7.6], 0.045);
  },
});
