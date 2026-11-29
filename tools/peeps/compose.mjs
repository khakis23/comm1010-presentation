// Composes Open Peeps (CC0, Pablo Stanley) pieces from @opeepsfun/open-peeps into
// static, layered SVG that CSS can animate: .peep-body, .peep-head, .peep-hair, .peep-face.
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const PKG = '@opeepsfun/open-peeps/build';

// Offsets copied from the package's Effigy component, expressed relative to the body origin.
const HEAD_PARTS = {
  hair: [195, -449],
  face: [384, -273],
  beard: [348, -121],
  accessory: [272, -218],
};
const HAIR_OFFSET = {
  Bald: [50, 20], BangsTwo: [20, 0], BantuKnots: [30, 0], Bear: [20, 0], Bun: [-20, -30], Beanie: [20, 0],
  BunClip: [20, -70], BunKnots: [10, -30], BunTwo: [-50, -90], ColorMedium: [30, 0], CornrowsLight: [-15, 0],
  DreadsTwo: [0, -15], FlatTop: [50, 0], FlatTopLong: [50, 0], GrayShort: [40, 0], HatHip: [-30, 0], Hijab: [50, 20],
  LongAfro: [-100, -130], LongBangs: [-25, 0], LongCurly: [-50, -40], LongHair: [-50, 0], MediumBangs: [-50, 0],
  MediumBangsColor: [-20, 0], MediumBangsOne: [40, 10], MediumOne: [40, 10], MediumStraight: [40, 0], MediumTwo: [-20, 0],
  Mohawk: [40, 0], MohawkKnots: [40, 0], NoHairThree: [30, 0], NoHairTwo: [30, 0], Pomp: [40, 0], Shaved: [40, 0],
  ShavedOne: [40, 0], ShavedThree: [10, -20], ShortFive: [40, -10], ShortFour: [40, -10], ShortOne: [40, -10],
  ShortThree: [40, 0], ShortTwo: [40, 0], Turban: [40, 0], Twists: [40, 0], TwistsTwo: [40, 0], Wavy: [40, 0],
};
const BEARD_TRANSFORM = {
  FullColor: 'translate(0 -20) scale(0.94 0.97)', FullMax: 'translate(0 -20) scale(0.98 1)',
  FullMedium: 'translate(0 -10) scale(0.98 1)', MustacheBull: 'translate(0 -20)', MustacheEight: 'translate(-240 -75)',
};
const ACCESSORY_OFFSET = { Eyepatch: [0, -60], SunglassesTwo: [-10, 0] };
const BUST_HEAD_OFFSET = {
  Explaining: [0, 30], PointingUp: [0, 30], PolkadotJacket: [0, 20], Killer: [0, 10], StrippedPocketTee: [250, 0], Whatever: [90, 0],
};
// The bust neck sits at about (430, 20) in body coordinates. Standing and sitting bodies
// need the head moved onto their own neck and scaled to their drawing size.
export const BUST_NECK = [462, 20];
export const POSE_NECK = {
  // [neckX, neckY, headScale], measured from each body's topmost neck span.
  'standing/BlazerColorPants': [756, 18, 1],
  'standing/BlazerColorTee': [756, 18, 1],
  'standing/CrossArmColorPants': [748, 18, 1],
  'standing/CrossArmColorTee': [738, 18, 1],
  'standing/Dancer': [732, 18, 1],
  'standing/Doc': [734, 18, 1],
  'standing/DocHazardous': [740, 18, 1],
  'standing/DocStethoscope': [748, 24, 1],
  'standing/EasingColorPants': [742, 18, 1],
  'standing/EasingColorTee': [742, 18, 1],
  'standing/PointingFingerColorPants': [740, 24, 1],
  'standing/PointingFingerColorTee': [740, 24, 1],
  'standing/Polkadots': [732, 18, 1],
  'standing/ProthesisColorPants': [742, 18, 1],
  'standing/ProthesisColorTee': [742, 18, 1],
  'standing/RestingColorPants': [740, 18, 1],
  'standing/RestingColorTee': [740, 18, 1],
  'standing/ShirtColorPants': [752, 18, 1],
  'standing/ShirtColorTee': [752, 18, 1],
  'standing/ShirtProthesisColorPants': [736, 24, 1],
  'standing/ShirtProthesisColorTee': [730, 18, 1],
  'standing/WalkingColorPants': [744, 18, 1],
  'standing/WalkingColorTee': [744, 18, 1],
  'sitting/ClosedLegsColorPants': [614, 24, 1],
  'sitting/ClosedLegsColorTee': [614, 24, 1],
  'sitting/CrossedLegs': [640, 18, 1],
  'sitting/HandsBackColorPants': [646, 24, 1],
  'sitting/HandsBackColorTee': [646, 24, 1],
  'sitting/OneLegColorPants': [624, 18, 1],
  'sitting/OneLegColorTee': [624, 18, 1],
  'sitting/Wheelchair': [618, 18, 1],
};

const load = async (path) => (await import(`${PKG}/${path}.js`)).default;
const render = (Component, props) => renderToStaticMarkup(React.createElement(Component, props ?? {}));
const t = ([x, y]) => `translate(${x} ${y})`;

/**
 * spec: { kind: 'effigy'|'standing'|'sitting', body: {type, options}, head: {type, options},
 *         face: {type, options} | faces: [{type, options}], beard?, accessory?, neck?: [x, y, scale],
 *         hide?: ['x,y x,y ...'] polygons masked out of the body,
 *         back?, front?: raw SVG in body coordinates, headFront?: raw SVG in bust head coordinates,
 *         headTilt?: degrees around the neck, id: unique prefix for mask ids }
 * Returns { viewBox, body, head, inner } so compositions can layer several peeps.
 */
export async function composePeep(spec) {
  const Body = await load(`body/${spec.kind}/${spec.body.type}`);
  const [, , vbW, vbH] = Body.config.viewBox.split(/\s+/).map(Number);
  const head = [];
  const hairOffset = HAIR_OFFSET[spec.head.type] ?? [0, 0];
  head.push(`<g class="peep-hair" transform="${t(HEAD_PARTS.hair)} ${t(hairOffset)}">${render(await load(`head/${spec.head.type}`), spec.head.options)}</g>`);
  const faces = spec.faces ?? [spec.face];
  for (const [i, face] of faces.entries()) {
    head.push(`<g class="peep-face peep-face--${face.type.toLowerCase()}" data-face="${i}" transform="${t(HEAD_PARTS.face)}">${render(await load(`face/${face.type}`), face.options)}</g>`);
  }
  if (spec.beard) {
    head.push(`<g class="peep-beard" transform="${t(HEAD_PARTS.beard)} ${BEARD_TRANSFORM[spec.beard.type] ?? ''}">${render(await load(`beard/${spec.beard.type}`), spec.beard.options)}</g>`);
  }
  if (spec.accessory) {
    head.push(`<g class="peep-accessory" transform="${t(HEAD_PARTS.accessory)} ${t(ACCESSORY_OFFSET[spec.accessory.type] ?? [0, 0])}">${render(await load(`accessory/${spec.accessory.type}`), spec.accessory.options)}</g>`);
  }
  if (spec.headFront) head.push(spec.headFront);

  let headTransform;
  let viewBox;
  if (spec.kind === 'effigy') {
    headTransform = t(BUST_HEAD_OFFSET[spec.body.type] ?? [0, 0]);
    viewBox = [-60, -480, Math.max(vbW, 940) + 60, vbH + 480];
  } else {
    const [nx, ny, s] = spec.neck ?? POSE_NECK[`${spec.kind}/${spec.body.type}`] ?? [vbW / 2, 0, 1];
    headTransform = `translate(${nx} ${ny}) scale(${s}) translate(${-BUST_NECK[0]} ${-BUST_NECK[1]})`;
    const top = Math.min(0, ny - 520 * s);
    viewBox = [Math.min(0, nx - 500 * s), top, Math.max(vbW, nx + 500 * s) - Math.min(0, nx - 500 * s), vbH - top];
  }
  const tilt = spec.headTilt ? ` transform="rotate(${spec.headTilt} ${BUST_NECK[0]} ${BUST_NECK[1]})"` : '';

  let mask = '';
  let maskAttr = '';
  if (spec.hide?.length) {
    const id = `${spec.id ?? 'peep'}-mask`;
    mask = `<mask id="${id}" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="7000">`
      + `<rect x="-2000" y="-2000" width="6000" height="7000" fill="#fff"/>`
      + spec.hide.map((points) => `<polygon points="${points}" fill="#000"/>`).join('')
      + '</mask>';
    maskAttr = ` mask="url(#${id})"`;
  }
  const body = `${spec.back ?? ''}${mask}<g class="peep-body"${maskAttr}>${render(Body, spec.body.options)}</g>${spec.front ?? ''}`;
  const headMarkup = `<g class="peep-head" transform="${headTransform}"><g class="peep-head-pivot" style="transform-origin:${BUST_NECK[0]}px ${BUST_NECK[1]}px"><g${tilt}>${head.join('')}</g></g></g>`;
  return {
    viewBox: viewBox.map((n) => Math.round(n)).join(' '),
    body,
    head: headMarkup,
    inner: body + headMarkup,
  };
}
