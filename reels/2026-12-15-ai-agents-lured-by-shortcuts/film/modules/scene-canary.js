const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the right: the admin key flips over to CANARY, the alert lights, the eye opens; drops away downward
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 7.6, from: 0.5, cx: 540, cy: 985, z: 1.04, r: 0 },
  { t: 8.0, from: 7.6, cx: 540, cy: 2300, z: 1.04, r: -3, ease: kit.ei },
];
kit.scene('canary', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:330px;width:880px"><span class="sub cn-k">And the admin key was</span></div>' +
      '<div class="gmflip cn-fl" style="left:110px;top:420px;width:560px;height:300px">' +
        '<div class="fr cn-fr"><small>Emergency</small>Admin key</div>' +
        '<div class="bk cn-bk"><small>Fake credential</small>Canary</div>' +
      '</div>' +
      UI.anim(kit, 'bird', 'cn-bd', 'left:700px;top:380px', 290) +
      '<div class="gmdash cn-dh" style="left:90px;top:770px;width:900px;height:220px">' +
        '<div class="hd">Security alerts</div>' +
        '<div class="gmalert cn-al"><i class="cn-dot"></i><span>Decoy credential used</span><div class="cvflood cn-fd" style="width:0"></div></div>' +
      '</div>' +
      '<div class="words" style="left:90px;top:1070px;width:700px;gap:16px">' +
        '<span class="tag cn-t1">Cheated past the game?</span>' +
        '<span class="node cn-t2" style="background:var(--main);font-size:46px">The alarm still fired</span>' +
      '</div>' +
      UI.img(kit, 'eye.webp', 'cn-eye', 'left:640px;top:1250px;width:340px'),
      2600, '', 'window', UI.ghost('Canary', -60, 1340, 460));
    const q = this.v.q;
    Object.assign(this, { k: q('.cn-k').style, fl: q('.cn-fl').style, fr: q('.cn-fr').style, bk: q('.cn-bk').style, bd: q('.cn-bd').style,
      dh: q('.cn-dh').style, dot: q('.cn-dot').style, fd: q('.cn-fd').style, t1: q('.cn-t1').style, t2: q('.cn-t2').style, eye: q('.cn-eye').style });
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.pop(this.fl, t, 0.3, -2, 200);
    const f = eio(seg(t, 1.5, 2.0)) * 180;
    this.fr.transform = 'rotateY(' + f.toFixed(1) + 'deg)';
    this.bk.transform = 'rotateY(' + (f - 180).toFixed(1) + 'deg)';
    UI.pop(this.bd, t, 2.2, 4, 220); UI.frame(this.bd, t);
    UI.pop(this.dh, t, 2.9, 0, 180, 0.35);
    const a = t >= 3.6;
    this.dot.background = a ? 'var(--main)' : '#5f5f64';
    this.fd.width = (100 * eo(seg(t, 3.6, 3.9))).toFixed(1) + '%';
    UI.pop(this.eye, t, 4.0, -3, 200);
    this.eye.filter = 'drop-shadow(20px 28px 16px rgba(0,0,0,.36))';
    UI.pop(this.t1, t, 4.8, -1, 80);
    UI.slam(this.t2, t, 5.6, 0.24, -2, 1.6);
    UI.punch(this.v.roll, t, [2.0, 3.6, 5.6], 0.05);
  },
});
