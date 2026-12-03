const { seg, eo, ei, eio, eob, lerp } = kit;
// comes in from the left on the whip, holds on the card, whips out right into the close
const KEYS = [
  { t: 0, cx: -560, cy: 900, z: 1.06, r: -4 },
  { t: 0.4, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.0, from: 0.48, cx: 540, cy: 918, z: 1.035, r: 0 },
  { t: 4.5, from: 4.0, cx: 1640, cy: 918, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('card', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:112px;top:398px;width:820px"><span class="sub cd-k">Before pricing a self-host</span></div>' +
      '<div class="mosheet cd-sh" style="left:112px;top:476px;width:700px;height:374px">' +
        '<div class="hdr">Model card</div>' +
        '<div class="moscroll">' +
          '<div class="morow"><span>Amazon Ergo</span><em>Open weights</em></div>' +
          '<div class="morow"><span>Total parameters</span><em>1.1T</em></div>' +
          '<div class="morow"><span>Active parameters</span><em>55B</em></div>' +
        '</div>' +
      '</div>' +
      '<div class="moring cd-o1" style="left:638px;top:656px;width:164px;height:84px;border-color:var(--main)"></div>' +
      '<div class="moring cd-o2" style="left:646px;top:752px;width:156px;height:84px;border-color:var(--main)"></div>' +
      UI.img(kit, 'magnifier.webp', 'cd-mg', 'left:786px;top:788px;width:206px') +
      UI.img(kit, 'pricetag.webp', 'cd-pt', 'left:664px;top:1046px;width:296px') +
      '<div class="words" style="left:112px;top:1096px;width:620px;gap:16px">' +
        '<span class="node cd-n" style="background:var(--accent);font-size:40px">$1 per 1M input tokens</span>' +
        '<span class="tag cd-g">Hosted, same model</span>' +
      '</div>',
      2500, '', 'soft', UI.ghost('Both', -60, 1210, 520));
    const q = this.v.q;
    this.k = q('.cd-k').style; this.sh = q('.cd-sh').style;
    this.o1 = q('.cd-o1').style; this.o2 = q('.cd-o2').style;
    this.mg = q('.cd-mg').style; this.pt = q('.cd-pt').style;
    this.n = q('.cd-n').style; this.g = q('.cd-g').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.12, 0.4));
    UI.slam(this.sh, t, 0.45, 0.24, -0.7, 1.3);
    // both numbers get ringed, because reading one of them is how people get this wrong
    const r1 = seg(t, 1.1, 1.4), r2 = seg(t, 1.6, 1.9);
    this.o1.opacity = r1 > 0 ? 1 : 0;
    this.o1.transform = 'rotate(-2deg) scale(' + (0.5 + 0.5 * eob(r1, 1.6)).toFixed(3) + ')';
    this.o2.opacity = r2 > 0 ? 1 : 0;
    this.o2.transform = 'rotate(1.5deg) scale(' + (0.5 + 0.5 * eob(r2, 1.6)).toFixed(3) + ')';
    UI.pop(this.mg, t, 1.15, 6, 180);
    UI.pop(this.pt, t, 2.5, -5, 240);
    UI.slam(this.n, t, 2.85, 0.2, -1.2, 1.5);
    UI.pop(this.g, t, 3.3, 0.8, 50);
    UI.punch(this.v.roll, t, [1.1, 2.85], 0.042);
  },
});
