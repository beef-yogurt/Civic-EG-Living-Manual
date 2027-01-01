# Civic EG Living Manual

An interactive 3D model of one real car: my Thermal Orange 1994 Honda Civic VX hatchback with a JDM B18C swap. Spin it, pull it apart, tap any part to see what it does, and follow step-by-step lessons written for a beginner.

![The car](docs/images/hero.jpg)

## Try it now

**[Open it in your browser](https://beef-yogurt.github.io/Civic-EG-Living-Manual/)**. Nothing to download. It works on phones, tablets and computers.

## Download

| Your device | Get it |
|---|---|
| **Windows** | [Download ZIP](https://github.com/beef-yogurt/Civic-EG-Living-Manual/archive/refs/heads/main.zip), right-click it, choose **Extract All**, then double-click `index.html` |
| **Mac** | [Download ZIP](https://github.com/beef-yogurt/Civic-EG-Living-Manual/archive/refs/heads/main.zip), double-click it to unzip, then double-click `index.html` |
| **Linux** | [Download tar.gz](https://github.com/beef-yogurt/Civic-EG-Living-Manual/archive/refs/heads/main.tar.gz), extract it, then open `index.html` in your browser |
| **Android** | Open the [web version](https://beef-yogurt.github.io/Civic-EG-Living-Manual/) in Chrome, tap the three dots, then **Add to Home screen** and **Install**. It gets its own icon and also works offline |
| **iPhone or iPad** | Open the [web version](https://beef-yogurt.github.io/Civic-EG-Living-Manual/) in Safari, tap **Share**, then **Add to Home Screen** |

Everyone gets the same files, because the manual runs in a web browser. After downloading, pick one:

- **The 1994 Honda Civic EG:** that's what opens. It's the whole manual, ready to use.
- **Your own car:** open `mycar.js`, change `use: false` to `use: true`, and follow [BUILD-YOUR-OWN.md](BUILD-YOUR-OWN.md).

## What it does

- **Explore the car.** About 1,600 separate pieces, from body panels down to bolts and washers. Tap one for its name, what it does and what it looks like when it fails.
- **Learn step by step.** Lessons move the car, the camera, the tools and a pair of gloved hands for you: gas, stick shift, oil, tires, jump-starts, spark plugs and more.
- **Work the controls.** Turn the steering wheel, honk the horn, use the lights and wipers, shift gears and slide the heater levers, with sound.
- **Fix it.** Take-apart walkthroughs show the tools, the bolts and the order. A troubleshooter helps with noises and warning lights.
- **Take it apart yourself.** Tap any bolt or part. It only comes off once nothing holds it, and you're told why if it can't.
- **Layers and bolt check.** Ghost or hide whole systems, isolate one job, and see the size and torque of every bolt.
- **Keep a log.** Record maintenance by date and mileage.

## Build your own car

Edit one file, `mycar.js`, to set your car, its name and paint, take parts off, write notes on parts and add new 3D parts. [BUILD-YOUR-OWN.md](BUILD-YOUR-OWN.md) walks you through it with examples.

A 1992-95 Civic hatchback gets the full detail. Other cars start as a simple model in the right size, which you can add to.

## Pictures

| Rear view | Engine bay |
|---|---|
| ![Rear view](docs/images/rear.jpg) | ![Engine bay](docs/images/engine.jpg) |

| See-through body | Every part pulled apart |
|---|---|
| ![See-through body](docs/images/see-through.jpg) | ![Every part pulled apart](docs/images/every-part.jpg) |

| Engine apart | Wheel, brake and coilover apart |
|---|---|
| ![Engine apart](docs/images/engine-apart.jpg) | ![Wheel, brake and coilover apart](docs/images/wheel-apart.jpg) |

| Inside | Learning the stick shift |
|---|---|
| ![Inside](docs/images/inside.jpg) | ![Learning the stick shift](docs/images/stick.jpg) |

| Underneath | Front structure, bumper off |
|---|---|
| ![Underneath](docs/images/underneath.jpg) | ![Front structure, bumper off](docs/images/core-support.jpg) |

| Lesson: changing a flat | Wind tunnel |
|---|---|
| ![Lesson: changing a flat](docs/images/flat-tire.jpg) | ![Wind tunnel](docs/images/wind-tunnel.jpg) |

![The dash](docs/images/dash.jpg)

Other cars start from a simple model like these, in the right size and layout:

![Six other cars](docs/images/other-cars.jpg)

## Open it

CAD models of the main parts are in [exports](exports), with sizes and guesses listed in [SPECS_AND_BOM.md](SPECS_AND_BOM.md).

There is nothing to install. It needs a browser with 3D graphics turned on.

The copy opened this way saves your log in that browser only. Features that ask Claude for help work only in the claude.ai version.

## Send updates to GitHub

This is for keeping a copy on your own GitHub. On Windows, double-click `publish.bat`. It asks for your GitHub user name once, then for a short note about what changed, then uploads everything. The first time, it helps you create the repository and GitHub asks you to sign in. It needs [Git for Windows](https://git-scm.com/download/win).

## How it's built

Plain HTML, CSS and JavaScript with a small custom WebGL renderer. No libraries and no build step.

| Files | What's in them |
|---|---|
| `body.js`, `doors.js`, `cabin.js` | Body shell, doors and interior shapes |
| `shell.js` | The outside of every other car |
| `lines.js` | Paths of the brake, fuel and parking brake lines |
| `refit.js` | Photo corrections to the real car: header, gearbox plugs, pedals, horn buttons |
| `build.js`, `more.js`, `details.js`, `extras.js`, `hoses.js`, `plugs.js` | Engine, suspension, wiring, hoses and small parts |
| `fit.js` | Small corrections that seat bolts and route wires clear of other parts |
| `clear.js` | Small corrections where two parts cut into each other |
| `keep.js`, `stamp.js`, `start.js` | Saves the car's shapes on the device so later visits open faster |
| `holds.js`, `graph.js`, `bolts.js`, `layers.js` | What each bolt holds, the removal order, bolt seating, and the layers, take-apart and bolt check tools |
| `guide.js`, `lessons2.js`, `demo*.js` | Lessons and their animations |
| `grab.js`, `motion.js`, `sounds.js` | Controls you can move, and their sounds |
| `render.js`, `app.js`, `app.css` | Drawing, screens and buttons |
| `voice/`, `talk.js` | Recorded lesson voices, and what they say |
| `cars.js`, `mycar.js` | The list of cars, and the settings for yours |

## Please read before turning a wrench

Shapes come from photos, parts pictures and measurements, not factory drawings, so some details are estimates. Check torque specs and safety steps in the Honda service manual before you work on a car.

## Test it

`python3 tests/check.py` opens the page with several car setups and runs every lesson step. It needs [Playwright](https://playwright.dev/python/) with Chromium.

## Changes

See [CHANGELOG.md](CHANGELOG.md) for what changed in each version.

## License and credits

The project's own code, shapes and writing are under the [MIT license](LICENSE), so you can copy, change and share them. Sounds, tool models and brand names have their own terms, listed in [NOTICE.md](NOTICE.md).

Sound clips from [soundza.com](https://soundza.com). Several tool models from [Poly Haven](https://polyhaven.com) (CC0). This is a personal project and isn't affiliated with Honda.
