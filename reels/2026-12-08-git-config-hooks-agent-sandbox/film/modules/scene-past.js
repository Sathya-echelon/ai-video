const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left onto the two doors: one padlocked, one wide open
const KEYS = [
  { t: 0, cx: -540, cy: 870, z: 1.06, r: -4 },
  { t: 0.5, from: 0, cx: 540, cy: 870, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.5, from: 0.55, cx: 545, cy: 882, z: 1.03, r: 0 },
  { t: 6.0, from: 5.5, cx: 540, cy: 1900, z: 1.05, r: 2, ease: kit.ei },
];
kit.scene('past', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:152px;top:352px;width:820px;align-items:flex-start"><span class="sub ps-k">Emptied the folder</span></div>' +
      '<div class="words" style="left:0;top:432px;width:1080px;align-items:center">' +
        '<span class="node ps-n" style="position:relative;font-size:46px">Hostile repo</span></div>' +
      '<div class="clip ps-L" style="left:110px;top:606px;width:380px;height:356px;gap:12px">' +
        '<span class="lbl">Blocked</span><span class="blk" style="font-size:44px">.git/hooks/</span></div>' +
      UI.img(kit, 'padlock.webp', 'ps-pl', 'left:196px;top:716px;width:208px') +
      '<div class="clip ps-R" style="left:580px;top:606px;width:380px;height:356px;gap:12px">' +
        '<span class="lbl">Untouched</span><span class="blk" style="font-size:44px">.git/config</span>' +
        '<span class="gxm" style="position:static;color:var(--second);font-size:28px">hook.x.command</span>' +
        '<span class="gxm" style="position:static;color:var(--second);font-size:28px">hook.x.event</span></div>' +
      '<svg class="art ps-sv" viewBox="0 0 1080 2400" preserveAspectRatio="none">' +
        '<path class="gxwire ps-w1" d="M540 504 C502 562 400 580 338 650"/>' +
        '<path class="gxwire ps-w2" d="M338 650 C404 768 646 752 708 668"/>' +
        '<g class="ps-ah" opacity="0">' + UI.arrowHead(710, 664, -54, 'gxwire') + '</g>' +
      '</svg>' +
      '<div class="words" style="left:152px;top:1106px;width:820px;gap:8px;align-items:flex-start">' +
        '<span class="sub ps-k2">It never touched</span>' +
        '<span class="line pink ps-h" style="font-size:150px">The keys</span>' +
      '</div>',
      2400, '', 'dark', UI.ghost('Past', -60, 1300, 480));
    const q = this.v.q;
    this.k = q('.ps-k').style; this.n = q('.ps-n').style;
    this.L = q('.ps-L').style; this.R = q('.ps-R').style; this.pl = q('.ps-pl').style;
    this.ah = q('.ps-ah').style; this.k2 = q('.ps-k2').style;
    this.w1 = UI.draw(q('.ps-w1')); this.w2 = UI.draw(q('.ps-w2'));
    this.h = UI.letters(q('.ps-h'), 51, 3.75, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    UI.slam(this.n, t, 0.85, 0.2, -2, 1.5);
    UI.card(this.L, t, 1.2, 99, -1.5, -130);
    UI.pop(this.pl, t, 1.55, -5, 180);
    UI.card(this.R, t, 1.5, 99, 1.5, -130);
    this.w1(eo(seg(t, 2.1, 2.5)));
    this.w2(eo(seg(t, 2.55, 3.15)));
    this.ah.opacity = t >= 3.1 ? 1 : 0;
    this.k2.opacity = eo(seg(t, 3.4, 3.7));
    UI.reveal(this.h, t);
    UI.punch(this.v.roll, t, [0.85, 1.2, 1.5, 3.1, 3.75], 0.045);
  },
});
