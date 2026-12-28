# Build Your Own Car

You can turn this into a manual for your own car by editing one file, `mycar.js`. You don't need to know how to code. Any text editor works, including Notepad.

## Get your own copy

1. On the project page, press **Code**, then **Download ZIP**.
2. Unzip it, then double-click `index.html` to see the original car.
3. Open `mycar.js` in a text editor.
4. Change `use: false` to `use: true`, save, and refresh the page. You should see a blue Civic called "My project car".

If you still see the original orange Civic, look for a missing comma or quote mark near your last change. If only the paint or one added part is missing, check its numbers and spelling. In most browsers, F12 opens a Console tab that names the problem.

## What you get for each kind of car

| Your car | What you get |
|---|---|
| 1992-95 Civic hatchback | Everything: about 2,900 drawn pieces, doors and hood that open, lessons, take-apart walkthroughs |
| A car in the built-in list | A simple body in the right size, with the right engine layout and drive type. A few hundred pieces |
| Any other car | The same simple model, sized from the numbers you type in |

The simple models are a starting shape, not a likeness. Every sedan shares the same face, and so does every truck. Lessons and walkthroughs always show the Civic, so check your own car's manual for steps, sizes and torque.

## Pick the car

A 1992-95 Civic hatchback:

```js
car: 'civic',
```

A car from the built-in list. The list is in `cars.js`, or tap the car's name at the top of the page to browse it:

```js
car: { year: 1995, make: 'Mazda', model: 'MX-5 Miata', engine: '1.8L' },
```

Any other car. Sizes are in centimeters (inches times 2.54):

```js
car: { year: 1987, make: 'Buick', model: 'Regal', engine: '5.0L V8', body: 'coupe', doors: 2, drive: 'RWD', manual: false,
       size: { length: 510, width: 182, height: 139, wheelbase: 275, front: 100, rear: 135 } },
```

- `body`: sedan, coupe, hatch, wagon, suv, pickup, jeep, convertible or vintage
- `drive`: FWD, RWD, AWD or 4WD
- `engine`: include the size and layout, such as `2.0L L4`, `3.5L V6` or `ELECTRIC`
- `front` and `rear`: from the center of the wheel to the end of the bumper

Leave out any size you don't know and an average for that body type is used.

## Name, paint and miles

```js
name: 'Big Blue',
about: '1995 hatch, stock engine',
paint: '#1c4c9c',
miles: 142000,
```

Paint is `#` plus six characters. Search the web for "color picker" to find yours. A color you pick on the page itself is remembered in that browser and wins over this one.

## Take parts off

```js
leaveOff: ['spoiler', 'lip', 'edfc'],
```

Every part has a short name. It's the first word on each line of the lists in `parts.js` and `more.js`.

## Add your notes to a part

```js
parts: {
  wheel: { name: '15 inch wheel', note: 'Bought used.', size: '15 x 6.5', torque: 80, aftermarket: true },
  battery: { note: 'New in June 2026.', number: '51R' }
},
```

You can use `name`, `what`, `signs`, `note`, `number`, `size`, `torque` (in lb-ft) and `aftermarket`. Only type in torque numbers you've checked in your car's manual.

## Add a part in 3D

```js
add: [
  { id: 'strutbrace', name: 'Front strut brace', system: 'suspension', what: 'Ties the strut towers together.',
    color: '#b3161c', shape: { tube: [1.6, [-22, 72, -50], [-20, 75, -30], [-20, 75, 30], [-22, 72, 50]] }, at: [0, 0, 0] }
],
```

Give each part an `id` that isn't already used. Positions are `[forward, up, toward the passenger side]` in centimeters. The front axle is 0, and the driver's side is negative.

| Shape | What the numbers mean |
|---|---|
| `box: [10, 5, 20]` | length, height, width |
| `cylinder: [4, 12]` | radius, height |
| `ring: [6, 1, 2]` | outer radius, thickness, height |
| `tube: [1.6, [x, y, z], [x, y, z]]` | radius, then the points it passes through |

`turn: [x, y, z]` rotates the part in degrees. `system` is one of the first words in the `LAYERS` list at the bottom of `parts.js`, such as `body`, `engine`, `cooling` or `suspension`.

If you know JavaScript, `shape` can also be a function: `shape: G => G.merge([G.box(10, 2, 4)], [G.cyl(1, 8), G.T(0, 5, 0)])`. The shape tools are in `g.js`.

## Put it on the web for free

Press **Fork** on the project page to make your own copy on GitHub, then edit `mycar.js` there. In your copy, open **Settings**, then **Pages**, choose the `main` branch and press **Save**. GitHub gives you a link after a minute or two. Free accounts need a public repository for this.

## Before you share it

Don't put your VIN, license plate or home address in the files. Everyone can see everything in a public repository, including older versions.
