# Flux · Steam cracker

Why can a plant sell more by-products and still earn less per tonne of ethylene? Switch a 3D steam cracker from ethane to naphtha and follow the change from the furnace to the cash margin.

**[Open Flux](https://flux-steam-cracker.vercel.app)** · [GitHub Pages mirror](https://vekbat.github.io/flux-steam-cracker/) · [Run offline](#run-offline)

[![Flux in the ethane case, with feed and price controls on the left, a labelled 3D plant in the middle and the product mix and margin waterfall on the right](docs/overview.png)](https://flux-steam-cracker.vercel.app)

## Try a feedstock switch

For a guided first run, select **Lesson**. In five minutes you’ll follow one tonne of feed through the plant and predict what happens when the feed changes.

To explore on your own, start with the same output target for both cases.

1. In **Inputs**, choose **Ethane** and **Fixed ethylene**. Check how much feed the plant needs for each tonne of ethylene.
2. Switch to **Naphtha**. Look at the **Product slate** to see what else the plant can sell.
3. Read the **Margin waterfall**. Do the extra sales cover the extra feed and processing costs?
4. Choose **Fixed feed** and repeat. This time, watch how much ethylene the same amount of feed produces.

## Read the plant

Drag to orbit, pinch or scroll to zoom, and select a unit to see what it does, how it works and how it affects the margin.

| View | What to follow |
| --- | --- |
| **Mass** | Trace material through the pipes. Open **Mass balance** to reconcile the products with fresh feed. |
| **Money** | Follow dollars per hour and see which co-products contribute the most revenue. |
| **Heat** | Follow representative temperatures from the furnaces through cooling and separation. |

Use **Compare feedstocks** to bring propane into the comparison, or **Blend** to mix feeds. **Sensitivity** varies two inputs at once. The four **Challenges** include finding the naphtha price that brings cash margin to zero.

Save cases in **Scenarios** to compare them side by side. Saved cases live in your browser. To share one, copy its link.

> **Model limits**
>
> Prices, yields and costs are illustrative. Cash margin excludes construction, financing, freight and tax. Use Flux to explore how assumptions interact. It cannot predict the operation or profitability of a real plant.

## Run offline

Download the repository and open [`index.html`](index.html) in a WebGL-capable browser. The simulation, model and [three.js](https://threejs.org/) r160 renderer (MIT) are bundled in that single file. No server or build step is required.

<details>
<summary><strong>Check the model and touch controls</strong></summary>

From the repository root, with Node.js 24 and npm installed, run the [simulation checks](.github/checks/flux.mjs).

```sh
npm ci --prefix .github/checks --ignore-scripts
.github/checks/node_modules/.bin/playwright-core install chromium webkit
node .github/checks/flux.mjs
```

Each browser checks 48 combinations of feed, capacity mode, utilisation and cracking severity. The tests verify mass balance, annual margin and price sensitivity, then change feeds at simulated portrait, landscape and desktop sizes.

</details>
