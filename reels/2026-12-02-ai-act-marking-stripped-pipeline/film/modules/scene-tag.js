const { seg, eo, ei, eio, eob, lerp } = kit;
// part A (cy 940) the container with the tag clipped to the outside; part B (cy 1980) the cross-section
const KEYS = [
  { t: 0, cx: 540, cy: -340, z: 1.08, r: -4 },
  { t: 0.45, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.3, from: 0.52, cx: 540, cy: 952, z: 1.03, r: 0 },
  { t: 4.95, from: 4.3, cx: 540, cy: 1980, z: 1.0, r: 1 },
  { t: 8.5, from: 5.05, cx: 540, cy: 1992, z: 1.03, r: 0 },
  { t: 9.0, from: 8.5, cx: -680, cy: 1992, z: 1.06, r: -5, ease: kit.ei },
];
const GRID = (x, y, cols, rows, s) => {
  let h = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) h += '<div class="ac-px" style="left:' + (x + c * s) + 'px;top:' + (y + r * s) + 'px;width:' + (s - 4) + 'px;height:' + (s - 4) + 'px"></div>';
  return h;
};
kit.scene('tag', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="tg-A" style="position:absolute;left:0;top:0;width:1080px;height:3200px">' +
      '<div class="words" style="left:120px;top:318px;width:900px;align-items:flex-start;gap:4px">' +
        '<span class="sub tg-k">Content credentials</span>' +
        '<span class="line m tg-h1">A signed</span>' +
        '<span class="line m pink tg-h2">block</span>' +
      '</div>' +
      '<div class="ac-box tg-box" style="left:140px;top:700px;width:560px;height:400px"><em>File container</em>' + GRID(40, 120, 10, 5, 48) + '</div>' +
      '<svg class="art tg-sv" viewBox="0 0 1080 3200"><path class="ac-wire tg-str" d="M700 790 C 760 790, 770 820, 800 852"/></svg>' +
      UI.img(kit, 'pricetag.webp', 'tg-pt', 'left:770px;top:810px;width:240px') +
      '<div class="words" style="left:690px;top:1072px;width:330px;align-items:flex-start"><span class="node ac-np tg-n1">Manifest</span></div>' +
      '<div class="words" style="left:140px;top:1172px;width:620px;align-items:flex-start"><span class="tag tg-tg">Rides in the container</span></div>' +
      '</div>' +
      '<div class="words" style="left:120px;top:1358px;width:900px;align-items:flex-start;gap:4px">' +
        '<span class="sub tg-k2">Where the mark lives</span>' +
        '<span class="line s tg-h3">Beside</span>' +
        '<span class="line s pink tg-h4">the pixels</span>' +
      '</div>' +
      '<div class="ac-box tg-box2" style="left:180px;top:1718px;width:700px;height:330px"><em>Pixels</em>' + GRID(40, 110, 12, 4, 52) + '</div>' +
      '<svg class="art tg-sv2" viewBox="0 0 1080 3200"><path class="ac-wire tg-str2" d="M880 1760 C 926 1760, 936 1790, 962 1818"/></svg>' +
      UI.img(kit, 'pricetag.webp', 'tg-pt2', 'left:860px;top:1778px;width:190px') +
      '<div class="words" style="left:150px;top:2168px;width:760px;align-items:flex-start"><span class="stamp tg-s" style="position:relative;font-size:76px;transform-origin:0 50%">Not inside</span></div>',
      3200, '', 'window', UI.ghost('Beside', -70, 1210, 460));
    const q = this.v.q;
    this.A = q('.tg-A').style;
    this.k = q('.tg-k').style; this.h1 = q('.tg-h1'); this.h2 = q('.tg-h2');
    this.box = q('.tg-box').style; this.pt = q('.tg-pt').style;
    this.n1 = q('.tg-n1').style; this.tg = q('.tg-tg').style;
    this.str = UI.draw(q('.tg-str')); this.str2 = UI.draw(q('.tg-str2'));
    this.k2 = q('.tg-k2').style; this.h3 = q('.tg-h3'); this.h4 = q('.tg-h4');
    this.box2 = q('.tg-box2').style; this.pt2 = q('.tg-pt2').style; this.s = q('.tg-s').style;
    this.l1 = UI.letters(this.h1, 51, 0.5, 0.32);
    this.l2 = UI.letters(this.h2, 52, 0.82, 0.3);
    this.l3 = UI.letters(this.h3, 53, 5.1, 0.3);
    this.l4 = UI.letters(this.h4, 54, 5.4, 0.32);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.A.opacity = (1 - seg(t, 4.2, 4.55)).toFixed(3);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    const b = seg(t, 1.25, 1.6);
    this.box.opacity = b.toFixed(3);
    this.box.transform = 'translateY(' + ((1 - eob(b, 1.3)) * 120).toFixed(1) + 'px) rotate(' + lerp(2, -0.6, eo(b)) + 'deg)';
    this.str(eo(seg(t, 1.85, 2.25)));
    UI.pop(this.pt, t, 2.0, 7, 200);
    UI.slam(this.n1, t, 2.55, 0.2, -2, 1.35);
    UI.pop(this.tg, t, 3.1, -1, -60);
    // part B arrives with the tilt
    this.k2.opacity = eo(seg(t, 4.95, 5.25));
    UI.reveal(this.l3, t); UI.reveal(this.l4, t);
    const c = seg(t, 5.7, 6.05);
    this.box2.opacity = c.toFixed(3);
    this.box2.transform = 'translateY(' + ((1 - eob(c, 1.3)) * 110).toFixed(1) + 'px) rotate(' + lerp(-2, 0.5, eo(c)) + 'deg)';
    this.str2(eo(seg(t, 6.2, 6.55)));
    UI.pop(this.pt2, t, 6.35, 9, 170);
    UI.slam(this.s, t, 7.25, 0.24, -4, 1.75);
    UI.punch(this.v.roll, t, [2.55, 7.25], 0.045);
  },
});
