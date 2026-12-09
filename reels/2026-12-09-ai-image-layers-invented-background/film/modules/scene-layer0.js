const { seg, eo, ei, eio, eob, lerp } = kit;
const KEYS = [
  { t: 0, cx: -620, cy: 960, z: 1.05, r: -4 },
  { t: 0.4, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.6, from: 0.4, cx: 540, cy: 975, z: 1.035, r: 0 },
  { t: 6.0, from: 5.6, cx: 540, cy: 2150, z: 1.0, r: 2, ease: kit.ei },
];
// a pink shelf line runs across the wall; the source hides its middle, layer 0 guesses it at the wrong height
const shelf = (x, y, w) => '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:14px;background:var(--main)"></div>';
kit.scene('layer0', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;gap:16px;align-items:flex-start"><span class="line l0-h" style="font-size:130px">Layer 0</span><span class="tape pk l0-tp" style="font-size:80px">= Predicted</span></div>' +
      '<span class="node bl l0-n1" style="position:absolute;left:110px;top:620px">Source</span>' +
      '<span class="node pk l0-n2" style="position:absolute;left:590px;top:620px">Layer 0</span>' +
      UI.print('l0-p1', 90, 690, 420, 470, shelf(22, 170, 376) + UI.bottle('', 'left:150px;top:96px', 120) + '<div class="ly-sh" style="left:120px;top:370px;width:180px;height:36px;opacity:.6"></div>') +
      UI.print('l0-p2', 570, 690, 420, 470, shelf(22, 170, 128) + shelf(270, 170, 128) + '<div class="l0-gs" style="position:absolute;left:150px;top:206px;width:120px;height:14px;background:var(--main)"></div>' +
        '<div class="ly-ho l0-ho" style="left:146px;top:92px;width:128px;height:290px;border-radius:30px"></div>') +
      '<div class="stamp l0-st" style="left:470px;top:1010px;font-size:58px;transform-origin:50% 50%">Can differ</div>' +
      UI.img(kit, 'point.webp', 'l0-pt', 'left:70px;top:1200px;width:440px') +
      '<div class="words" style="left:120px;top:1420px;gap:12px"><span class="tag l0-tg">Developer guides warn</span><span class="sub l0-k" style="font-size:34px">It can differ from the source</span></div>',
      3400, '', 'soft', UI.ghost('Zero', -40, 1330, 440));
    const q = this.v.q;
    this.tp = q('.l0-tp').style; this.n1 = q('.l0-n1').style; this.n2 = q('.l0-n2').style;
    this.p1 = q('.l0-p1').style; this.p2 = q('.l0-p2').style; this.ho = q('.l0-ho').style; this.gs = q('.l0-gs').style;
    this.st = q('.l0-st').style; this.pt = q('.l0-pt').style; this.tg = q('.l0-tg').style; this.k = q('.l0-k').style;
    this.h = UI.letters(q('.l0-h'), 61, 0.35, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.reveal(this.h, t);
    UI.slam(this.tp, t, 1.0, 0.22, -2, 1.5);
    UI.card(this.p1, t, 1.4, 99, -2, 200); UI.card(this.p2, t, 1.7, 99, 2, 200);
    UI.slam(this.n1, t, 1.9, 0.2, -3, 1.5); UI.slam(this.n2, t, 2.2, 0.2, 3, 1.5);
    // the guessed stretch of shelf paints in, then its outline lands
    this.gs.opacity = t >= 2.5 ? 1 : 0; this.gs.transform = 'scaleX(' + eo(seg(t, 2.5, 2.8)) + ')'; this.gs.transformOrigin = '0 50%';
    this.ho.opacity = t >= 2.9 ? 1 : 0; this.ho.transform = 'scale(' + lerp(1.3, 1, eob(seg(t, 2.9, 3.2), 1.5)) + ')';
    UI.pop(this.pt, t, 3.4, -4, 200);
    this.pt.transform += ' translateX(' + (Math.sin(t * 5) * 8).toFixed(1) + 'px)';
    UI.slam(this.tg, t, 3.8, 0.22, -1.5, 1.4);
    this.k.opacity = eo(seg(t, 4.1, 4.4));
    UI.slam(this.st, t, 4.6, 0.22, -8, 1.7);
    UI.punch(this.v.roll, t, [1.0, 2.9, 3.8, 4.6], 0.04);
  },
});
