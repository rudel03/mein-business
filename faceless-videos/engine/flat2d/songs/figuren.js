// Prüfblatt: alle Rapper-Figuren nebeneinander (kein Song). node engine/flat2d/render.mjs figuren <ordner> --stills 0.4,1.0,1.6
const SONG = { bpm: 120, szenen: [{ text: [], draw(b, t) { sky(0, 0); city(300, 1500, .9); ground(1500); const k = Math.sin(t * 5);
  person({ look: 'gunna', t, x: 190, floor: 1680, s: 1.15, talk: .5 + .5 * k, sway: k * 6, turn: .4, pose: { la: [-36, 32], ra: [30, 60] } });
  person({ look: 'thug', t, x: 890, floor: 1700, s: 1.2, talk: .5 - .5 * k, sway: k * 6, turn: -.4, pose: { la: [-40, -150 + k * 8], ra: [34, -30] } });
  person({ look: 'kodak', t, x: 540, floor: 1780, s: 1.6, talk: .5 + .5 * k, sway: k * 6, turn: k * .4, pose: { la: [-60, -150], ra: [34, -30] } }); } }] };
