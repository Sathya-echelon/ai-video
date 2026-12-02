const { seg, eo, ei, eio, eob, lerp } = kit;
// part A (cy 940) the re-encode builds a new container; part B (cy 1980) what the signature can and cannot prove
const KEYS = [
  { t: 0, cx: 1680, cy: 940, z: 1.07, r: 4 },
  { t: 0.45, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.3, from: 0.52, cx: 540, cy: 950, z: 1.03, r: 0 },
  { t: 4.95, from: 4.3, cx: 540, cy: 1980, z: 1.0, r: -1 },
  { t: 8.5, from: 5.05, cx: 540, cy: 1992, z: 1.03, r: 0 },
  { t: 9.0, from: 8.5, cx: 540, cy: 3240, z: 1.06, r: 3, ease: kit.ei },
];
const GRID = (x, y, cols, rows, s) => {
  let h = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) h += '<div class="ac-px" style="left:' + (x + c * s) + 'px;top:' + (y + r * s) + 'px;width:' + (s - 4) + 'px;height:' + (s - 4) + 'px"></div>';
  return h;
};
kit.scene('strip', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="st-A" style="position:absolute;left:0;top:0;width:1080px;height:3300px">' +
      '<div class="words" style="left:120px;top:318px;width:920px;align-items:flex-start;gap:4px">' +
        '<span class="sub st-k" style="font-size:42px">Re-encode. Crop. Screenshot.</span>' +
        '<span class="line m st-h1">A new</span>' +
        '<span class="line m pink st-h2">container</span>' +
      '</div>' +
      UI.anim(kit, 'copier', 'st-cp', 'left:130px;top:716px', 390) +
      '<div class="ac-box st-box" style="left:596px;top:764px;width:380px;height:300px"><em>New file</em>' + GRID(34, 108, 7, 3, 46) + '</div>' +
      UI.img(kit, 'pricetag.webp', 'st-pt', 'left:626px;top:1058px;width:180px') +
      '<div class="words" style="left:130px;top:1256px;width:700px;align-items:flex-start"><span class="tag st-tg">The block does not follow</span></div>' +
      '</div>' +
      '<div class="words" style="left:120px;top:1358px;width:920px;align-items:flex-start;gap:4px">' +
        '<span class="sub st-k2">What the signature proves</span>' +
        '<span class="line s st-h3">Not altered</span>' +
      '</div>' +
      '<svg class="art st-sv" viewBox="0 0 1080 3300">' +
        '<path class="bl-line st-tick" style="stroke-width:20" d="M164 1742 l56 66 l132 -160"/>' +
        '<path class="pk-line st-x1" style="stroke-width:20" d="M166 1884 l150 150"/>' +
        '<path class="pk-line st-x2" style="stroke-width:20" d="M316 1884 l-150 150"/>' +
      '</svg>' +
      '<div class="words" style="left:398px;top:1726px;width:600px;align-items:flex-start"><span class="node st-r1">Record not altered</span></div>' +
      '<div class="words" style="left:398px;top:1898px;width:600px;align-items:flex-start"><span class="node ac-np st-r2">Record still there</span></div>' +
      UI.img(kit, 'redpen.webp', 'st-rp', 'left:566px;top:2042px;width:380px') +
      '<div class="words" style="left:150px;top:2168px;width:640px;align-items:flex-start"><span class="stamp st-s" style="position:relative;font-size:78px;transform-origin:0 50%">Only one</span></div>',
      3300, '', 'soft', UI.ghost('Gone', -60, 1200, 500));
    const q = this.v.q;
    this.A = q('.st-A').style;
    this.k = q('.st-k').style; this.h1 = q('.st-h1'); this.h2 = q('.st-h2');
    this.cp = q('.st-cp').style; this.box = q('.st-box').style; this.pt = q('.st-pt').style;
    this.tg = q('.st-tg').style;
    this.k2 = q('.st-k2').style; this.h3 = q('.st-h3');
    this.tick = UI.draw(q('.st-tick')); this.x1 = UI.draw(q('.st-x1')); this.x2 = UI.draw(q('.st-x2'));
    this.r1 = q('.st-r1').style; this.r2 = q('.st-r2').style;
    this.rp = q('.st-rp').style; this.s = q('.st-s').style;
    this.l1 = UI.letters(this.h1, 57, 0.48, 0.28);
    this.l2 = UI.letters(this.h2, 58, 0.78, 0.34);
    this.l3 = UI.letters(this.h3, 59, 5.1, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.A.opacity = (1 - seg(t, 4.2, 4.55)).toFixed(3);
    UI.frame(this.cp, t);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.cp, t, 1.15, -4, 240);
    const b = seg(t, 2.0, 2.4);
    this.box.opacity = b.toFixed(3);
    this.box.transform = 'translateX(' + ((1 - eob(b, 1.35)) * -200).toFixed(1) + 'px) rotate(' + lerp(-3, 0.6, eo(b)) + 'deg)';
    // the manifest tag drops off the rebuilt container
    const d = seg(t, 2.75, 3.6);
    this.pt.opacity = (seg(t, 2.5, 2.7) * (1 - seg(t, 3.3, 3.6))).toFixed(3);
    this.pt.transform = 'translate(' + (d * -60).toFixed(1) + 'px,' + (ei(d) * 420).toFixed(1) + 'px) rotate(' + (d * -58).toFixed(1) + 'deg)';
    UI.pop(this.tg, t, 3.7, -1, -60);
    // part B
    this.k2.opacity = eo(seg(t, 4.95, 5.25));
    UI.reveal(this.l3, t);
    UI.slam(this.r1, t, 5.75, 0.2, -1, 1.3);
    this.tick(eo(seg(t, 5.95, 6.3)));
    UI.slam(this.r2, t, 6.4, 0.2, 1, 1.3);
    this.x1(eo(seg(t, 6.6, 6.85)));
    this.x2(eo(seg(t, 6.75, 7.0)));
    UI.pop(this.rp, t, 6.95, 5, 230);
    UI.slam(this.s, t, 7.55, 0.24, -4, 1.75);
    UI.punch(this.v.roll, t, [2.0, 5.75, 6.4, 7.55], 0.045);
  },
});
