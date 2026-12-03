const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above on the arithmetic, tilts down to the answer, whips out right
const KEYS = [
  { t: 0, cx: 540, cy: -200, z: 1.05, r: -3 },
  { t: 0.44, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.9, from: 0.52, cx: 540, cy: 922, z: 1.035, r: 0 },
  { t: 5.5, from: 4.9, cx: 540, cy: 1940, z: 1.0, r: -1.5 },
  { t: 8.5, from: 5.6, cx: 540, cy: 1958, z: 1.03, r: 0 },
  { t: 9.0, from: 8.5, cx: 1640, cy: 1958, z: 1.06, r: 4, ease: kit.ei },
];
kit.scene('math', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:112px;top:400px;width:800px"><span class="sub mt-k">At about four bits a weight</span></div>' +
      '<div class="moeq mt-e1" style="left:112px;top:486px;font-size:52px">1,100,000,000,000 weights</div>' +
      '<div class="moeq mt-e2" style="left:112px;top:566px;font-size:52px">x 4 bits each</div>' +
      '<div class="morule mt-rl" style="left:112px;top:656px;width:0px;height:7px"></div>' +
      '<div class="words" style="left:112px;top:686px;width:820px"><span class="num pink mt-n" style="font-size:168px">550 GB</span></div>' +
      UI.img(kit, 'adder.webp', 'mt-ad', 'left:640px;top:940px;width:380px') +
      '<div class="words" style="left:112px;top:1300px;width:800px"><span class="tag mt-tg">Our arithmetic, not a spec size</span></div>' +
      '<div class="words" style="left:112px;top:1612px;width:860px;gap:4px">' +
        '<span class="sub mt-k2">Which is to say</span>' +
        '<span class="line mt-h1" style="font-size:150px">Half a</span>' +
        '<span class="line pink mt-h2" style="font-size:150px">Terabyte</span>' +
      '</div>' +
      '<div class="words" style="left:112px;top:2032px;width:800px;gap:14px">' +
        '<span class="tag mt-g1">Sitting in VRAM, waiting</span>' +
        '<span class="tag mt-g2">Before a single token arrives</span>' +
      '</div>',
      3000, '', 'soft', UI.ghost('Memory', -60, 1200, 420));
    const q = this.v.q;
    this.k = q('.mt-k').style; this.e1 = q('.mt-e1').style; this.e2 = q('.mt-e2').style;
    this.rl = q('.mt-rl').style; this.n = q('.mt-n'); this.ad = q('.mt-ad').style;
    this.tg = q('.mt-tg').style; this.k2 = q('.mt-k2').style;
    this.h1 = q('.mt-h1'); this.h2 = q('.mt-h2'); this.g1 = q('.mt-g1').style; this.g2 = q('.mt-g2').style;
    this.l1 = UI.letters(this.h1, 51, 6.3, 0.3);
    this.l2 = UI.letters(this.h2, 53, 6.62, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.14, 0.44));
    this.e1.opacity = eo(seg(t, 0.6, 0.9));
    this.e2.opacity = eo(seg(t, 1.25, 1.55));
    this.rl.width = (780 * eo(seg(t, 1.85, 2.2))).toFixed(1) + 'px';
    // the machine prints the answer
    const np = seg(t, 2.3, 3.1);
    this.n.style.opacity = np > 0 ? 1 : 0;
    this.n.style.transform = 'scale(' + (np < 1 ? 0.8 + 0.2 * eob(np, 1.6) : 1).toFixed(3) + ')';
    this.n.textContent = Math.round(lerp(0, 550, eo(np))) + ' GB';
    UI.pop(this.ad, t, 1.0, 4, 220);
    UI.pop(this.tg, t, 3.5, -1, 60);
    this.k2.opacity = eo(seg(t, 6.05, 6.35));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.g1, t, 7.35, -0.8, 60);
    UI.pop(this.g2, t, 7.7, 0.8, 60);
    UI.punch(this.v.roll, t, [2.3, 7.0], 0.045);
  },
});
