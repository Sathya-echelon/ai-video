const { seg, eo, ei, eio, eob, lerp } = kit;
const KEYS = [
  { t: 0, cx: 540, cy: -520, z: 1.05, r: 3 },
  { t: 0.4, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.6, from: 0.4, cx: 540, cy: 975, z: 1.035, r: 0 },
  { t: 7.0, from: 6.6, cx: -700, cy: 975, z: 1.06, r: -5, ease: kit.ei },
];
const SX = 500, SY = 650, SW = 390, SH = 92, GAP = 14;
const TONES = ['#2A2A2A', 'var(--accent)', '#2A2A2A', 'var(--accent)', '#2A2A2A'];
kit.scene('cap', {
  init(kit) {
    let sheets = '';
    for (let k = 0; k < 6; k++) {
      const figs = k < 5 ? '<div class="ly-fig" style="left:170px;top:12px;--c:' + TONES[k] + ';transform:scale(.42);transform-origin:0 0"></div>'
        : [0, 1, 2].map(n => '<div class="ly-fig" style="left:' + (140 + n * 26) + 'px;top:12px;--c:' + ['#2A2A2A', 'var(--accent)', '#2A2A2A'][n] + ';transform:scale(.42);transform-origin:0 0"></div>').join('');
      sheets += '<div class="ly-sht ly-chk cp-s" style="left:' + SX + 'px;top:' + (SY + k * (SH + GAP)) + 'px;width:' + SW + 'px;height:' + SH + 'px">' +
        '<span style="position:absolute;left:16px;top:26px;font-family:Regarn-900,sans-serif;font-size:34px;color:' + (k === 5 ? 'var(--main)' : '#2A2A2A') + '">L' + (k + 1) + '</span>' + figs + '</div>';
    }
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:310px;gap:8px;align-items:flex-start"><span class="sub cp-k">There is a ceiling</span><span class="line cp-h" style="font-size:104px">Max <span class="pink">6</span> layers</span></div>' +
      '<div class="words" style="left:100px;top:540px"><span class="tag cp-src" style="font-size:30px">Developer guides · 3 to 6 per request</span></div>' +
      UI.img(kit, 'city.webp', 'cp-city', 'left:60px;top:650px;width:400px') +
      sheets +
      '<div class="ly-lasso cp-ls" style="left:' + (SX + 118) + 'px;top:' + (SY + 5 * (SH + GAP) - 22) + 'px;width:200px;height:136px"></div>' +
      '<div class="words" style="left:100px;top:1300px"><span class="tag cp-tg">3 people · 1 layer</span></div>' +
      '<div class="words" style="left:100px;top:1400px;gap:6px"><span class="line pink cp-h2" style="font-size:120px">Grouped</span><span class="sub cp-k2">not separated</span></div>',
      2400, '', 'soft', UI.ghost('Six', -40, 1380, 460));
    const q = this.v.q;
    this.k = q('.cp-k').style; this.src = q('.cp-src').style; this.city = q('.cp-city').style; this.ls = q('.cp-ls').style; this.tg = q('.cp-tg').style; this.k2 = q('.cp-k2').style;
    this.s = [...kit.stage.querySelectorAll('.cp-s')].map(e => e.style);
    this.h = UI.letters(q('.cp-h'), 91, 0.5, 0.4); q('.cp-h').children[4].style.color = 'var(--main)'; this.h2 = UI.letters(q('.cp-h2'), 92, 4.4, 0.32);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45));
    UI.reveal(this.h, t);
    UI.slam(this.src, t, 1.1, 0.2, -1, 1.4);
    UI.pop(this.city, t, 1.0, -3, 260);
    // six sheets peel off the busy street and stack; the sixth holds three people at once
    this.s.forEach((s, k) => {
      const a = 1.7 + k * 0.32, p = eob(seg(t, a, a + 0.34), 1.3);
      s.opacity = t >= a ? 1 : 0;
      s.transform = 'translate(' + ((1 - p) * -300).toFixed(1) + 'px,' + ((1 - p) * (120 - k * (SH + GAP))).toFixed(1) + 'px) rotate(' + ((1 - p) * -10 + (k % 2 ? 0.8 : -0.8)).toFixed(2) + 'deg)';
    });
    this.ls.opacity = t >= 3.7 ? 1 : 0; this.ls.transform = 'scale(' + lerp(1.5, 1, eob(seg(t, 3.7, 3.95), 1.5)) + ') rotate(-4deg)';
    UI.slam(this.tg, t, 4.0, 0.2, -2, 1.4);
    UI.reveal(this.h2, t);
    this.k2.opacity = eo(seg(t, 4.9, 5.2));
    UI.punch(this.v.roll, t, [1.1, 3.4, 3.7, 4.0], 0.04);
  },
});
