// ============================================================
//  YOUR CAR. This is the only file you need to edit.
//  1. Change  use: false  to  use: true
//  2. Fill in the parts you want below
//  3. Save, then open index.html again (or refresh the page)
//  Full guide: BUILD-YOUR-OWN.md
// ============================================================
const MYCAR = {
  use: false,              // false shows the original orange Civic
  chooser: true,           // true lets anyone tap the car's name to pick a different car

  // ---- what car is it?
  // 'civic' is the fully detailed 1992-95 Civic hatchback, with every lesson.
  // Or name a car from the built-in list: { year: 1995, make: 'Mazda', model: 'MX-5 Miata', engine: '1.8L' }
  // Or describe any other car. See BUILD-YOUR-OWN.md for an example.
  car: 'civic',

  name: 'My project car',
  about: 'EG hatch, my build',
  paint: '#1c4c9c',        // # and six characters. Search "color picker" to find yours
  miles: 0,                // used by the maintenance page

  // ---- parts from the original car that yours doesn't have
  // Every part's short name is in the first column of parts.js and more.js
  leaveOff: ['spoiler', 'sticker', 'edfc', 'edfcdial', 'edfcwire', 'edfcmotor', 'wbmirror', 'wbcam', 'wbwire'],

  // ---- your notes, shown when someone taps the part
  parts: {
    wheel: { name: '15 inch wheel', note: 'Bought used. One has a small curb mark.', number: '', torque: 80 }
  },

  // ---- parts you want to add in 3D
  // at: [forward, up, to the passenger side] in centimeters. The front axle is 0 and the ground is about -4.8
  // shapes: box [length, height, width], tube [thickness, point, point...], cylinder [radius, height], ring [outer radius, thickness, height]
  add: [
    { id: 'strutbrace', name: 'Front strut brace', system: 'suspension', what: 'Ties the two strut towers together so the front flexes less in corners.', color: '#b3161c',
      shape: { tube: [1.6, [-22, 72, -50], [-20, 75, -30], [-20, 75, 30], [-22, 72, 50]] }, at: [0, 0, 0] }
  ]
};
