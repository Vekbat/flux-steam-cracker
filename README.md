# Flux · Steam cracker

An interactive 3D steam cracker with a live economics model, in one self-contained HTML file.

**Live: [flux-steam-cracker.vercel.app](https://flux-steam-cracker.vercel.app)**

Mirror on GitHub Pages: https://vekbat.github.io/flux-steam-cracker/

Every push to `main` redeploys both.

## What it does

- Shows an ethylene plant in 3D, with every pipe sized by the stream it carries.
- Lets you switch feedstock between ethane, propane and naphtha, or blend them, and watch flows, product slate and cash margin respond.
- Includes a five-minute lesson, "Follow one tonne", that explains why changing feedstock changes the margin.
- Has three lenses on the same pipes: Mass, Money (dollars per hour) and Heat (representative temperature).
- Can hold either ethylene output or feed intake fixed, with a utilisation slider and a yearly fixed cost.
- Explains every unit at three levels: plain words, engineering, and what it means for the margin.
- Has four commercial challenges, breakeven ticks on every price slider and a two-input heat map.
- Saves cases in the browser, compares any two side by side, and shares a case as a link.
- Offers mass balance, feedstock comparison and sensitivity views, in metric or US units.

## Read this before using the numbers

This is an educational simulation. All prices, yields and costs are illustrative placeholders, not market data, and the simplified model does not predict the operation or profitability of any real plant.

## Running it

Open `index.html` in a browser with WebGL. There is no build step and no backend.

## Credits

3D rendering uses [three.js](https://threejs.org) r160, bundled in the file under the MIT license.
