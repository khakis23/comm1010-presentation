// The cast and every pose the presentation uses. Run `npm run peeps` after editing.
// Open Peeps covers people; props the library lacks (open hand, phone) are drawn here in its ink style.

export const INK = '#000';

export const JACK = { skin: '#F6D2BA', hair: '#3B2A22', tee: '#4A6FA5', pants: '#1E2427', jeans: '#5B7FA6', shoes: '#FFFFFF' };
export const JILL = { skin: '#B97A50', hair: '#1B1B1B', top: '#F2A65A', pants: '#2E3236', shoes: '#FFFFFF' };
export const PARTNER = { skin: '#EBC3A4', hair: '#7A3E2B', top: '#FFFFFF', jacket: '#C9A8E0', shoes: '#FFFFFF' };
export const FRIEND_A = { skin: '#8D5A3B', top: '#9DC9B5', pants: '#2E3236' };
export const FRIEND_B = { skin: '#F1C9A5', top: '#F2C46D', pants: '#2E3236' };
export const STRANGER = { skin: '#D9A47E', top: '#B9BEC4', pants: '#5E6670' };

const jackHead = { type: 'ShortOne', options: { skinColor: JACK.skin, outlineColor: JACK.hair } };
const jillHead = { type: 'LongHair', options: { skinColor: JILL.skin, outlineColor: JILL.hair } };
const partnerHead = { type: 'BunTwo', options: { skinColor: PARTNER.skin, outlineColor: PARTNER.hair } };
const jackPants = { skinColor: JACK.skin, pantsColor: JACK.jeans, shoesColor: JACK.shoes };

/** Open palm, wrist at the origin, fingers pointing up (-y). */
export function openHand(skin, { x, y, rotate = 0, scale = 1, className = 'peep-hand' }) {
  const finger = (fx, fy, w, h, r) => `<rect x="${fx}" y="${fy}" width="${w}" height="${h}" rx="${w / 2}" transform="rotate(${r} ${fx + w / 2} ${fy + h})"/>`;
  // Outer group places the wrist; the class group rotates around the wrist (its local origin) in CSS.
  return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})"><g class="${className}">`
    + `<g fill="${skin}" stroke="${INK}" stroke-width="11" stroke-linejoin="round">`
    + finger(-58, -168, 28, 100, -10) + finger(-27, -186, 29, 118, -3) + finger(5, -178, 28, 110, 5) + finger(34, -148, 24, 82, 14)
    + finger(-96, -108, 28, 78, -42)
    + `<path d="M-56,-92 C-64,-56 -54,-14 -32,4 L30,4 C52,-14 66,-56 60,-94 C30,-104 -26,-104 -56,-92 Z"/>`
    + `</g><path d="M-40,-62 Q-30,-40 -38,-20" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g></g>`;
}

/** A phone seen from the back (held up) or the front (screen lit). */
export function phone({ x, y, rotate = 0, scale = 1, side = 'back', className = 'peep-phone' }) {
  // A light casing keeps the phone readable against dark shirts.
  const body = `<rect x="-58" y="-104" width="116" height="208" rx="22" fill="#9FB4C4" stroke="${INK}" stroke-width="11"/>`;
  const face = side === 'back'
    ? `<rect x="-38" y="-84" width="38" height="38" rx="11" fill="#7C93A5" stroke="${INK}" stroke-width="6"/><circle cx="-19" cy="-65" r="9" fill="#1E2427"/>`
    : `<rect class="peep-phone-screen" x="-44" y="-88" width="88" height="176" rx="12" fill="#CFE6F5"/>`;
  return `<g class="${className}" transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${body}${face}</g>`;
}

/** Thumb capsule wrapping a phone edge. */
const thumb = (skin, x, y, r) => `<rect x="${x - 17}" y="${y - 40}" width="34" height="80" rx="17" fill="${skin}" stroke="${INK}" stroke-width="10" transform="rotate(${r} ${x} ${y})"/>`;

/** Soft screen light on a face, in bust head coordinates. */
const screenGlow = '<ellipse class="peep-glow" cx="528" cy="-60" rx="230" ry="250" fill="url(#peep-screen-glow)"/>';

/** Raised waving arm spliced cleanly onto a standing torso at shoulder (sx, sy) and armpit (ax, ay). */
function raisedWaveArm({
  skin,
  sleeve,
  shoulder = [575, 198],
  armpit = [572, 520],
  elbow = [295, 480],
  rolled = false,
  cuffColor = sleeve,
  patch = '',
}) {
  const [sx, sy] = shoulder;
  const [ax, ay] = armpit;
  const [ex, ey] = elbow;

  // Continuous upper sleeve curving smoothly into the rounded bottom of the elbow.
  const upperArm = `<g>`
    + `<path d="M${sx},${sy} C${sx - 150},${sy + 10} ${ex - 95},${ey - 165} ${ex - 58},${ey + 16} `
    + `C${ex - 48},${ey + 62} ${ex + 12},${ey + 64} ${ex + 48},${ey + 22} `
    + `C${ex + 115},${ey - 18} ${ax - 88},${ay - 16} ${ax},${ay} Z" fill="${sleeve}"/>`
    + `<path d="M${sx - 44},${sy + 4} C${sx - 165},${sy + 20} ${ex - 98},${ey - 168} ${ex - 58},${ey + 16} `
    + `C${ex - 48},${ey + 62} ${ex + 12},${ey + 64} ${ex + 48},${ey + 22} `
    + `C${ex + 115},${ey - 18} ${ax - 88},${ay - 16} ${ax - 12},${ay - 2}" `
    + `fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M${ex + 76},${ey - 76} Q${ex + 36},${ey - 44} ${ex + 14},${ey - 12}" `
    + `fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`
    + `</g>`;

  const wxL = ex - 92;
  const wxR = ex - 18;
  const wy = ey - 265;

  const forearmSleeve = rolled
    ? `<path d="M${ex - 56},${ey + 14} C${ex - 72},${ey - 50} ${ex - 80},${ey - 102} ${ex - 80},${ey - 148} `
      + `L${ex + 16},${ey - 160} C${ex + 30},${ey - 104} ${ex + 40},${ey - 54} ${ex + 44},${ey - 8} `
      + `C${ex + 38},${ey + 48} ${ex - 42},${ey + 54} ${ex - 56},${ey + 14} Z" fill="${sleeve}"/>`
      + `<path d="M${ex - 56},${ey + 14} C${ex - 72},${ey - 50} ${ex - 80},${ey - 102} ${ex - 80},${ey - 148}" `
      + `fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`
      + `<path d="M${ex + 44},${ey - 8} C${ex + 36},${ey - 58} ${ex + 26},${ey - 108} ${ex + 16},${ey - 160}" `
      + `fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`
      + `<path d="M${ex - 74},${ey - 152} L${wxL},${wy} L${wxR},${wy} L${ex + 10},${ey - 162} Z" fill="${skin}"/>`
      + `<path d="M${ex - 74},${ey - 152} L${wxL},${wy} M${ex + 10},${ey - 162} L${wxR},${wy}" `
      + `fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`
      + `<g transform="translate(${ex - 32} ${ey - 158}) rotate(-8)">`
      + `<rect x="-56" y="-20" width="112" height="38" rx="16" fill="${cuffColor}" stroke="${INK}" stroke-width="14"/>`
      + `</g>`
    : `<path d="M${ex - 56},${ey + 14} C${ex - 76},${ey - 68} ${ex - 86},${ey - 172} ${wxL},${wy} `
      + `L${wxR},${wy} C${ex + 12},${ey - 168} ${ex + 38},${ey - 72} ${ex + 44},${ey - 8} `
      + `C${ex + 38},${ey + 48} ${ex - 42},${ey + 54} ${ex - 56},${ey + 14} Z" fill="${sleeve}"/>`
      + `<path d="M${ex - 56},${ey + 14} C${ex - 76},${ey - 68} ${ex - 86},${ey - 172} ${wxL},${wy}" `
      + `fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`
      + `<path d="M${ex + 44},${ey - 8} C${ex + 32},${ey - 84} ${ex + 12},${ey - 178} ${wxR},${wy}" `
      + `fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`
      + `<path d="M${wxL - 4},${wy - 2} Q${(wxL + wxR) / 2},${wy + 8} ${wxR + 4},${wy - 2} L${wxR + 6},${wy + 34} Q${(wxL + wxR) / 2},${wy + 44} ${wxL - 6},${wy + 34} Z" `
      + `fill="${cuffColor}" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`;

  const hx = wxL - 2;
  const hy = wy;
  const hand = `<g transform="translate(${hx + 38} ${hy}) rotate(-12) translate(${-(hx + 38)} ${-hy})" fill="${skin}" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">`
    + `<path d="M${hx + 74},${hy + 4} C${hx + 116},${hy - 30} ${hx + 132},${hy - 78} ${hx + 112},${hy - 96} `
    + `C${hx + 94},${hy - 110} ${hx + 76},${hy - 68} ${hx + 70},${hy - 72} `
    + `C${hx + 78},${hy - 126} ${hx + 76},${hy - 186} ${hx + 58},${hy - 194} `
    + `C${hx + 40},${hy - 202} ${hx + 36},${hy - 138} ${hx + 34},${hy - 90} `
    + `C${hx + 34},${hy - 148} ${hx + 30},${hy - 210} ${hx + 12},${hy - 212} `
    + `C${hx - 6},${hy - 214} ${hx - 6},${hy - 148} ${hx - 2},${hy - 88} `
    + `C${hx - 14},${hy - 144} ${hx - 20},${hy - 194} ${hx - 38},${hy - 192} `
    + `C${hx - 54},${hy - 190} ${hx - 48},${hy - 130} ${hx - 34},${hy - 74} `
    + `C${hx - 50},${hy - 122} ${hx - 62},${hy - 158} ${hx - 76},${hy - 152} `
    + `C${hx - 90},${hy - 146} ${hx - 78},${hy - 92} ${hx - 54},${hy - 38} `
    + `C${hx - 44},${hy - 14} ${hx - 24},${hy + 4} ${hx},${hy + 4} Z"/>`
    + `<path d="M${hx + 66},${hy - 42} Q${hx + 42},${hy - 66} ${hx + 22},${hy - 50}" fill="none" stroke-width="9"/>`
    + `</g>`;

  return patch
    + upperArm
    + `<g transform="translate(${ex} ${ey})"><g class="peep-wave"><g transform="translate(${-ex} ${-ey})">`
    + forearmSleeve + hand
    + `</g></g></g>`;
}

const JACK_MEET_PATCH = `<path d="M568,965 L625,1120 L615,1275 L500,1325 L508,1030 L542,965 Z" fill="#000"/>`
  + `<path d="M552,515 Q566,745 572,980" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`;
const JILL_MEET_PATCH = `<path d="M512,1135 L588,1135 L568,1275 L476,1275 Z" fill="#000"/>`
  + `<path d="M524,495 L558,495 L558,1095 L382,1136 C394,970 434,760 492,510 Z" fill="${JILL.top}"/>`
  + `<path d="M382,1136 L556,1138 L558,1088 L382,1136 Z" fill="#000"/>`
  + `<path d="M492,510 C434,760 394,970 382,1136 L556,1138 M528,720 Q530,900 534,1088" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`;

const POINT_HAND = '1385,40 1660,40 1660,365 1470,365 1392,288';

export const POSES = {
  // ---------- Jack ----------
  'jack-wave': {
    kind: 'standing', body: { type: 'PointingFingerColorPants', options: jackPants }, head: jackHead,
    faces: [{ type: 'Smile' }, { type: 'SmileTeeth' }],
    hide: [POINT_HAND],
    front: openHand(JACK.skin, { x: 1438, y: 318, rotate: 18, scale: 0.95, className: 'peep-hand peep-wave' }),
  },
  'jack-stand': {
    kind: 'standing', body: { type: 'RestingColorTee', options: jackPants }, head: jackHead,
    faces: [{ type: 'Smile' }, { type: 'Explaining' }],
  },
  'jack-walk': {
    kind: 'standing', body: { type: 'WalkingColorPants', options: jackPants }, head: jackHead,
    faces: [{ type: 'Smile' }, { type: 'Driven' }],
  },
  'jack-phone-up': {
    kind: 'standing', body: { type: 'PointingFingerColorPants', options: jackPants }, head: jackHead,
    faces: [{ type: 'Smile' }, { type: 'BigSmile' }],
    front: phone({ x: 1508, y: 168, rotate: 10 }) + thumb(JACK.skin, 1462, 224, 30),
  },
  'jack-phone-look': {
    kind: 'standing', body: { type: 'CrossArmColorPants', options: jackPants }, head: jackHead,
    faces: [{ type: 'Calm' }, { type: 'Tired' }],
    headTilt: 7,
    front: phone({ x: 790, y: 290, rotate: -14, scale: 1.15 }) + thumb(JACK.skin, 722, 352, -30) + thumb(JACK.skin, 862, 336, 24),
    headFront: screenGlow,
  },
  'jack-study': {
    kind: 'effigy', body: { type: 'Computer', options: { skinColor: JACK.skin, topColor: JACK.tee, computerColor: '#D9DEE2' } },
    head: jackHead, faces: [{ type: 'Driven' }, { type: 'Calm' }],
  },
  'jack-bust': {
    kind: 'effigy', body: { type: 'Tee', options: { skinColor: JACK.skin, topColor: JACK.tee } },
    head: jackHead, faces: [{ type: 'Smile' }, { type: 'Explaining' }],
  },

  'jack-couch-sit': {
    kind: 'sitting', body: { type: 'OneLegColorPants', options: { skinColor: JACK.skin, pantsColor: JACK.jeans, shoesColor: JACK.shoes } },
    head: jackHead, faces: [{ type: 'Blank' }, { type: 'Tired' }], headTilt: -5,
    front: phone({ x: 612, y: 800, rotate: -8, scale: 1.1 }) + thumb(JACK.skin, 560, 860, -35),
    headFront: screenGlow,
  },

  'jack-meet-wave': {
    kind: 'standing', body: { type: 'ShirtColorTee', options: { skinColor: JACK.skin, topColor: JACK.tee, shoesColor: JACK.shoes } },
    head: jackHead, faces: [{ type: 'Smile' }],
    hide: ['240,170 500,170 550,480 544,530 538,960 544,1085 612,1190 540,1325 240,1325'],
    front: raisedWaveArm({
      skin: JACK.skin,
      sleeve: JACK.tee,
      shoulder: [575, 198],
      armpit: [572, 520],
      elbow: [295, 480],
      patch: JACK_MEET_PATCH,
    }),
  },

  // ---------- Jill ----------
  'jill-meet-wave': {
    kind: 'standing', body: { type: 'EasingColorTee', options: { skinColor: JILL.skin, topColor: '#FFFFFF', jacketColor: JILL.top, shoesColor: JILL.shoes } },
    head: jillHead, faces: [{ type: 'Smile' }],
    hide: ['200,150 510,150 518,330 516,670 520,1080 582,1180 545,1275 405,1275 280,1170 280,745 200,745'],
    front: raisedWaveArm({
      skin: JILL.skin,
      sleeve: JILL.top,
      shoulder: [560, 200],
      armpit: [555, 510],
      elbow: [290, 480],
      rolled: true,
      patch: JILL_MEET_PATCH,
    }),
  },
  'jill-wave': {
    kind: 'standing', body: { type: 'Dancer', options: { skinColor: JILL.skin, topColor: JILL.top, pantsColor: JILL.pants, shoesColor: JILL.shoes } },
    head: jillHead, faces: [{ type: 'Smile' }, { type: 'BigSmile' }],
    hide: ['1238,600 1520,600 1520,830 1238,830'],
    front: openHand(JILL.skin, { x: 1246, y: 748, rotate: 34, scale: 0.88, className: 'peep-hand peep-wave' }),
  },

  // ---------- Jack's partner ----------
  'partner-stand': {
    kind: 'standing', body: { type: 'EasingColorTee', options: { skinColor: PARTNER.skin, topColor: PARTNER.top, jacketColor: PARTNER.jacket, shoesColor: PARTNER.shoes } },
    head: partnerHead, faces: [{ type: 'Smile' }, { type: 'Cute' }],
  },

  // ---------- Friends and strangers ----------
  'friend-a': {
    kind: 'standing', body: { type: 'Dancer', options: { skinColor: FRIEND_A.skin, topColor: FRIEND_A.top, pantsColor: FRIEND_A.pants } },
    head: { type: 'ShortThree', options: { skinColor: FRIEND_A.skin } }, faces: [{ type: 'Explaining' }, { type: 'SmileLOL' }],
  },
  'friend-b': {
    kind: 'standing', body: { type: 'CrossArmColorTee', options: { skinColor: FRIEND_B.skin, topColor: FRIEND_B.top } },
    head: { type: 'MediumBangs', options: { skinColor: FRIEND_B.skin, outlineColor: '#5A3A22' } }, faces: [{ type: 'Cute' }, { type: 'SmileLOL' }],
  },
  'stranger-a': {
    kind: 'standing', body: { type: 'CrossArmColorTee', options: { skinColor: STRANGER.skin, topColor: STRANGER.top } },
    head: { type: 'ShortTwo', options: { skinColor: STRANGER.skin } }, faces: [{ type: 'Blank' }],
    headTilt: 8, front: phone({ x: 780, y: 300, rotate: -14 }) + thumb(STRANGER.skin, 720, 352, -30) + thumb(STRANGER.skin, 846, 336, 24),
  },
  'stranger-b': {
    kind: 'standing', body: { type: 'CrossArmColorPants', options: { skinColor: '#F3D6C0', pantsColor: STRANGER.pants } },
    head: { type: 'Bun', options: { skinColor: '#F3D6C0', outlineColor: '#2B2B2B' } }, faces: [{ type: 'Calm' }],
    headTilt: 8, front: phone({ x: 790, y: 300, rotate: -14 }) + thumb('#F3D6C0', 728, 352, -30) + thumb('#F3D6C0', 856, 336, 24),
  },
};

// Several peeps in one SVG. Layers: every body, then `between`, then every head, so arms can wrap shoulders.
const COUCH = '<g stroke="#000" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"> <path d="M310 1510 L275 1705 M2030 1510 L2065 1705" stroke-width="18" /> <path d="M235 1135 C225 785, 240 675, 360 670 L1980 670 C2100 675, 2115 785, 2105 1135 Z" fill="#EFEAE0" /> <path d="M900 682 Q904 920 900 1140 M1480 682 Q1484 920 1480 1140" fill="none" stroke-width="8" opacity="0.2" /> <path d="M350 815 C335 760, 385 720, 450 735 L580 765 C625 775, 640 815, 620 875 L575 1040 C562 1085, 520 1100, 465 1088 L365 1060 C325 1045, 325 985, 350 815 Z" fill="#D96B43" /> <path d="M1720 795 C1740 745, 1815 735, 1880 765 C1925 785, 1955 845, 1935 925 L1900 1060 C1885 1105, 1815 1110, 1760 1090 L1700 1065 C1660 1045, 1670 955, 1720 795 Z" fill="#63A375" /> <path d="M275 1165 C490 1192, 850 1196, 1180 1170 C1480 1152, 1810 1155, 2065 1165 C2095 1170, 2110 1245, 2095 1355 C2085 1425, 2040 1455, 1960 1455 L380 1455 C300 1455, 255 1425, 250 1355 C242 1255, 250 1170, 275 1165 Z" fill="#E3DDD1" /> <path d="M255 1395 L2085 1395 L2078 1505 C2075 1530, 2045 1545, 1990 1545 L350 1545 C295 1545, 265 1530, 262 1505 Z" fill="#D8D0C1" /> <path d="M160 975 C160 890, 220 865, 280 880 C340 895, 370 940, 370 1030 L370 1470 C370 1525, 330 1545, 260 1545 C190 1545, 155 1515, 155 1455 Z" fill="#EFEAE0" /> <path d="M1960 1030 C1960 940, 1990 895, 2050 880 C2110 865, 2170 890, 2170 975 L2175 1455 C2175 1515, 2140 1545, 2070 1545 C2000 1545, 1960 1525, 1960 1470 Z" fill="#EFEAE0" /> </g>';

export const GROUPS = {
  'jack-couch': {
    viewBox: '100 40 2140 1720',
    back: `<ellipse cx="1180" cy="1720" rx="920" ry="30" fill="#000" opacity="0.08"/>${COUCH}`,
    figures: [{ pose: 'jack-couch-sit', x: 560, y: 380, scale: 0.64 }],
  },
  'couple-hug': {
    viewBox: '-80 -620 2600 3700',
    figures: [
      { pose: 'partner-stand', x: 820, y: 60, scale: 0.95, headTilt: -9 },
      { pose: 'jack-stand', x: 0, y: 0, headTilt: 8, face: 0 },
    ],
    // Jack's arm across his partner's shoulders, hand resting on her far shoulder.
    between: `<path d="M900 118 C1090 72 1420 92 1650 150 L1640 222 C1430 182 1130 178 925 262 Z" fill="#000" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`,
    front: `<g fill="${JACK.skin}" stroke="${INK}" stroke-width="11" stroke-linejoin="round">`
      + `<path d="M1630 150 C1680 128 1740 140 1752 178 C1760 204 1730 226 1690 228 L1636 224 Z"/>`
      + `<path d="M1700 150 C1718 168 1720 196 1708 214 M1726 158 C1740 176 1740 200 1730 214" fill="none" stroke-width="8"/></g>`,
  },
};
