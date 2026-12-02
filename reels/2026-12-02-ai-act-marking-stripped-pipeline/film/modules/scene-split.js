const { seg, eo, ei, eio, eob, lerp } = kit;
// rises from below onto the fork, the world splits in two, whips out right
const KEYS = [
  { t: 0, cx: 540, cy: 2280, z: 1.07, r: 3 },
  { t: 0.42, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.5, cx: 540, cy: 954, z: 1.03, r: -1 },
  { t: 5.0, from: 4.6, cx: 1640, cy: 954, z: 1.06, r: 4, ease: kit.ei },
];
const GRID = (x, y, cols, rows, s) => {
  let h = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) h += '<div class="ac-px" style="left:' + (x + c * s) + 'px;top:' + (y + r * s) + 'px;width:' + (s - 4) + 'px;height:' + (s - 4) + 'px"></div>';
  return h;
};
kit.scene('split', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:318px;width:900px;align-items:flex-start;gap:8px">' +
        '<span class="sub sp-k">Marking is two mechanisms</span>' +
        '<span class="line s sp-h1">They break</span>' +
        '<span class="line s pink sp-h2">opposite ways</span>' +
      '</div>' +
      UI.img(kit, 'fork.webp', 'sp-fk', 'left:486px;top:614px;width:112px') +
      '<svg class="art sp-sv" viewBox="0 0 1080 2600"><path class="pk-line sp-ln" d="M540 1000 L540 1520"/></svg>' +
      '<div class="words" style="left:150px;top:1006px;width:340px;align-items:flex-start;gap:14px">' +
        '<span class="node sp-n1">Metadata</span>' +
        '<span class="tag sp-t1">Detachable</span>' +
      '</div>' +
      '<div class="words" style="left:636px;top:1006px;width:340px;align-items:flex-start;gap:14px">' +
        '<span class="node ac-nb sp-n2">Pixels</span>' +
        '<span class="tag sp-t2">Durable</span>' +
      '</div>' +
      '<div class="sp-g1" style="position:absolute;left:150px;top:1250px;width:300px;height:220px">' +
        '<div class="ac-box" style="left:0;top:0;width:230px;height:170px"></div>' +
        '<div class="ac-lay ac-nb" style="left:150px;top:128px;width:150px;height:62px;font-size:28px">Tag</div>' +
      '</div>' +
      '<div class="ac-mini sp-g2" style="left:636px;top:1250px;width:284px;height:192px">' + GRID(8, 8, 6, 4, 44) + '</div>',
      2600, '', 'dark', UI.ghost('Two', 160, 1210, 520));
    const q = this.v.q;
    this.k = q('.sp-k').style; this.h1 = q('.sp-h1'); this.h2 = q('.sp-h2');
    this.fk = q('.sp-fk').style; this.ln = UI.draw(q('.sp-ln'));
    this.n1 = q('.sp-n1').style; this.n2 = q('.sp-n2').style;
    this.t1 = q('.sp-t1').style; this.t2 = q('.sp-t2').style;
    this.g1 = q('.sp-g1').style; this.g2 = q('.sp-g2').style;
    this.px = [...kit.stage.querySelectorAll('.sp-g2 .ac-px')].map(e => e.style);
    this.l1 = UI.letters(this.h1, 47, 0.42, 0.3);
    this.l2 = UI.letters(this.h2, 48, 0.7, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.16, 0.44));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.fk, t, 1.2, -4, 160);
    this.ln(eo(seg(t, 1.45, 2.05)));
    UI.slam(this.n1, t, 2.2, 0.2, -1, 1.3);
    UI.slam(this.n2, t, 2.45, 0.2, 1, 1.3);
    UI.pop(this.t1, t, 2.7, 0, -50);
    UI.pop(this.t2, t, 2.9, 0, -50);
    const a = seg(t, 3.1, 3.45), b = seg(t, 3.3, 3.65);
    this.g1.opacity = a.toFixed(3);
    this.g1.transform = 'scale(' + lerp(0.8, 1, eob(a, 1.4)).toFixed(3) + ')';
    this.g2.opacity = b.toFixed(3);
    this.g2.transform = 'scale(' + lerp(0.8, 1, eob(b, 1.4)).toFixed(3) + ')';
    for (let i = 0; i < this.px.length; i++) {
      const on = 0.5 + 0.5 * Math.sin(t * 5.2 - i * 0.55);
      this.px[i].background = on > 0.72 ? 'var(--main)' : 'color-mix(in srgb, var(--ground) 42%, #fff)';
    }
    UI.punch(this.v.roll, t, [2.2, 2.45], 0.04);
  },
});
