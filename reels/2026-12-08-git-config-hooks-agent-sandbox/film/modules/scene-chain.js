const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above and fires the chain one card at a time
const KEYS = [
  { t: 0, cx: 540, cy: -120, z: 1.08, r: 3 },
  { t: 0.45, from: 0, cx: 540, cy: 860, z: 1.0, r: 0, ease: kit.eox },
  { t: 8.4, from: 0.5, cx: 543, cy: 876, z: 1.03, r: 0 },
  { t: 9.0, from: 8.4, cx: -740, cy: 876, z: 1.06, r: -5, ease: kit.ei },
];
const STEP = (cls, y, h, n, label) =>
  '<div class="gxstep ' + cls + '" style="left:148px;top:' + y + 'px;width:548px;height:' + h + 'px">' +
    '<small>' + n + '</small><b>' + label + '</b></div>';
kit.scene('chain', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:152px;top:340px;width:820px;align-items:flex-start"><span class="sub cn-k">So the chain fires</span></div>' +
      '<svg class="art cn-sv" viewBox="0 0 1080 2400" preserveAspectRatio="none">' +
        '<path class="gxwire cn-a1" d="M422 554 L422 606"/><g class="cn-p1" opacity="0">' + UI.arrowHead(422, 614, 90, 'gxwire') + '</g>' +
        '<path class="gxwire cn-a2" d="M422 778 L422 830"/><g class="cn-p2" opacity="0">' + UI.arrowHead(422, 838, 90, 'gxwire') + '</g>' +
        '<path class="gxwire cn-a3" d="M422 982 L422 1034"/><g class="cn-p3" opacity="0">' + UI.arrowHead(422, 1042, 90, 'gxwire') + '</g>' +
      '</svg>' +
      STEP('cn-s1', 424, 124, '01', 'git status') +
      STEP('cn-s2', 624, 148, '02', 'Index refreshed<br>and written') +
      STEP('cn-s3', 848, 128, '03', 'post-index-change') +
      STEP('cn-s4 p', 1048, 148, '04', 'Your program<br>runs') +
      UI.img(kit, 'chain.webp', 'cn-ch', 'left:726px;top:684px;width:266px') +
      '<div class="words" style="left:152px;top:1256px;width:820px;align-items:flex-start"><span class="tag cn-tg">With your server’s privileges</span></div>',
      2400, '', 'window', UI.ghost('Fires', -60, 1120, 470));
    const q = this.v.q;
    this.k = q('.cn-k').style; this.ch = q('.cn-ch').style; this.tg = q('.cn-tg').style;
    this.s = [1, 2, 3, 4].map(i => q('.cn-s' + i).style);
    this.a = [1, 2, 3].map(i => UI.draw(q('.cn-a' + i)));
    this.p = [1, 2, 3].map(i => q('.cn-p' + i).style);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    const AT = [1.5, 2.6, 3.7, 5.0];
    for (let i = 0; i < 4; i++) UI.slam(this.s[i], t, AT[i], 0.22, i % 2 ? 1.2 : -1.2, 1.55);
    for (let i = 0; i < 3; i++) {
      const a = AT[i] + 0.52;
      this.a[i](eo(seg(t, a, a + 0.26)));
      this.p[i].opacity = t >= a + 0.24 ? 1 : 0;
    }
    UI.pop(this.ch, t, 5.9, 4, 230);
    UI.pop(this.tg, t, 7.0, -1, 70);
    UI.punch(this.v.roll, t, AT.concat([5.9]), 0.05);
  },
});
