const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the right: the page split into blocks, each scored; short lines fall under the line and are cut; tilt down to the rule
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 7.6, from: 0.42, cx: 540, cy: 966, z: 1.03, r: 0 },
  { t: 8.05, from: 7.6, cx: 540, cy: 1960, z: 1.0, r: -1 },
  { t: 11.6, from: 8.05, cx: 540, cy: 1966, z: 1.03, r: 0 },
  { t: 12.0, from: 11.6, cx: 540, cy: 3200, z: 1.05, r: 4, ease: kit.ei },
];
// [label, note, bar width, keep?]
const ROWS = [
  ['Byline', '5 words', 38, 0],
  ['Paragraph', '84 words', 400, 1],
  ['Nav links', '9 links', 22, 0],
  ['Paragraph', '120 words', 430, 1],
  ['Paragraph', '66 words', 360, 1],
  ['© Footer', '6 words', 30, 0],
];
const Y0 = 640, DY = 106, THR = 760;
kit.scene('score', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:330px;gap:8px">' +
        '<span class="sub sc-k" style="font-size:38px">Each block gets a score</span>' +
        '<span class="tape bl sc-t" style="font-size:44px;transform-origin:50% 50%">Plain text vs links + markup</span>' +
      '</div>' +
      ROWS.map((r, i) => '<div class="cl-row sc-r" style="top:' + (Y0 + i * DY) + 'px">' + r[0] + '<em>' + r[1] + '</em></div>' +
        '<div class="cl-sb sc-b ' + (r[3] ? 'k' : 'n') + '" style="top:' + (Y0 + i * DY + 18) + 'px;width:' + r[2] + 'px"></div>' +
        (r[3] ? '' : '<div class="cl-x sc-x" style="left:70px;top:' + (Y0 + i * DY + 41) + 'px;width:470px"></div>')).join('') +
      '<div class="cl-thr sc-th" style="left:' + THR + 'px;top:' + (Y0 - 30) + 'px;height:' + (ROWS.length * DY + 40) + 'px"></div>' +
      '<div class="cl-thl sc-tl" style="left:' + (THR - 70) + 'px;top:' + (Y0 - 70) + 'px">Keep line</div>' +
      '<div class="cl-w sc-gg" style="left:700px;top:1300px;width:220px">' + UI.anim(kit, 'gauge', '', 'position:relative', 220) + '</div>' +
      '<div class="words" style="left:90px;top:1330px;gap:10px">' +
        '<span class="sub sc-k2" style="font-size:38px">Long paragraphs</span>' +
        '<span class="line bluet sc-h1" style="font-size:150px">Stay</span>' +
        '<span class="sub sc-k3" style="font-size:38px;margin-top:40px">Bylines + copyright</span>' +
        '<span class="line pink sc-h2" style="font-size:150px">Get cut</span>' +
      '</div>' +
      '<div class="words" style="left:110px;top:2120px"><span class="stamp sc-s" style="position:relative;font-size:72px;transform-origin:50% 50%">Scored as noise</span></div>',
      3400, '', 'soft', UI.ghost('Score', -40, 1150, 460));
    const q = this.v.q;
    this.k = q('.sc-k').style; this.t = q('.sc-t').style;
    const all = s => [...kit.stage.querySelectorAll(s)];
    this.r = all('.sc-r').map(e => e.style); this.b = all('.sc-b').map(e => e.style); this.x = all('.sc-x').map(e => e.style);
    this.th = q('.sc-th').style; this.tl = q('.sc-tl').style;
    this.gg = q('.sc-gg').style; this.gs = q('.sc-gg .spr').style;
    this.k2 = q('.sc-k2').style; this.k3 = q('.sc-k3').style; this.s = q('.sc-s').style;
    this.h1 = UI.letters(q('.sc-h1'), 41, 8.5, 0.25); this.h2 = UI.letters(q('.sc-h2'), 42, 9.3, 0.35);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.3, 0.55));
    UI.slam(this.t, t, 0.7, 0.22, -2, 1.5);
    let xi = 0;
    ROWS.forEach((r, i) => {
      const a = 1.2 + i * 0.18;
      UI.pop(this.r[i], t, a, [-1, 1, -2, 1, -1, 2][i], 120, 0.28);
      const g = eo(seg(t, 2.6 + i * 0.32, 3.1 + i * 0.32));
      this.b[i].opacity = g > 0 ? 1 : 0;
      this.b[i].transform = 'scaleX(' + g.toFixed(3) + ')';
      if (!r[3]) {
        const xs = this.x[xi++], c = seg(t, 5.6 + xi * 0.3, 5.85 + xi * 0.3);
        xs.opacity = c > 0 ? 1 : 0; xs.transform = 'scaleX(' + eo(c).toFixed(3) + ') rotate(-1deg)';
        // after the strike, the row slides out to the left
        const o = ei(seg(t, 6.9 + xi * 0.12, 7.35 + xi * 0.12));
        if (o > 0) { this.r[i].transform = 'translateX(' + (-900 * o).toFixed(1) + 'px) rotate(' + (-8 * o).toFixed(2) + 'deg)'; this.b[i].opacity = 1 - o; xs.opacity = 1 - o; }
      }
    });
    const tp = eo(seg(t, 4.6, 5.0));
    this.th.opacity = tp > 0 ? 1 : 0; this.th.clipPath = 'inset(0 -10px ' + ((1 - tp) * 100).toFixed(1) + '% -10px)';
    this.tl.opacity = eo(seg(t, 4.9, 5.2));
    this.k2.opacity = eo(seg(t, 8.1, 8.35));
    this.k3.opacity = eo(seg(t, 8.95, 9.2));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.pop(this.gg, t, 8.3, 4, 240); UI.frame(this.gs, t);
    UI.slam(this.s, t, 10.2, 0.24, -4, 1.8);
    for (const st of [this.k, this.t, this.th, this.tl, ...this.r, ...this.b]) UI.out(st, t, 7.6, 0.3);
    UI.punch(this.v.roll, t, [0.7, 5.9, 6.2, 6.5, 10.2], 0.035);
  },
});
