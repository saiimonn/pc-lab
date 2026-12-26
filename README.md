# PC Lab

Explore a PC in 3D, learn what each part does, and try combinations of real hardware models. Inspired by [Learn Arduino](https://learn-arduino-red.vercel.app/).

## Try it

Download the repository, extract it, and open `outputs/index.html` in a browser. The site runs offline. WebGL 2 enables the 3D view. Lessons and the builder also work without it.

1. Drag the tower or switch to **Exploded**. Pick a thumbnail, then choose **Isolate** to inspect a part.
2. Pass a quick check to mark that lesson complete.
3. Open **PC Builder**. Try the RTX 4080 SUPER with the starter power supply, then swap to the RM850e.
4. Choose **Reset → Remove all parts** to build from scratch.

5. Select the total to enter a budget and store quotes. Save a build, change parts and choose **Compare builds** to inspect the differences or export CSV.

Progress and part selections use local browser storage. No account or server required.

## Development

Use Node.js 24 and npm. Run `npm ci`, `npm run build`, then `npm test`. Serve the static `outputs/` folder with any web server, or open the HTML file directly.

- `src/data.js` contains eight lessons. `src/catalog.js` defines 42 models, example USD prices and compatibility checks.
- `src/model.js` builds the interactive Three.js scene.
- `src/main.js` manages navigation, quizzes, the builder and local persistence.
- Edit the HTML and CSS directly in `outputs/`. Rebuild the JavaScript after source changes.
- `tests/lab.test.js` checks all 388,800 combinations for constraint consistency and exercises the UI with jsdom.

## Scope

The geometry is illustrative. The side cover and, in most lessons, the cooler are hidden for visibility. The simulator covers socket, memory generation, board form factor, GPU length and recommended system wattage. Additional checks cover cooler height and estimated PSU margin. The load estimate adds the CPU power allowance, reference GPU power and 75 W for other hardware. Prices are illustrative USD amounts. No live pricing or benchmark feed is connected. Check the exact BIOS, component clearances, cooling and cable requirements before a real build.

### Hardware references

- MSI [B650M-A WIFI](https://www.msi.com/Motherboard/PRO-B650M-A-WIFI/Specification) and [B760-P WIFI DDR4](https://www.msi.com/Motherboard/PRO-B760-P-WIFI-DDR4/Specification)
- ASUS [Dual RTX 4060](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx4060-8g/techspec/) and [TUF RTX 4080 SUPER OC](https://www.asus.com/motherboards-components/graphics-cards/tuf-gaming/tuf-rtx4080s-o16g-gaming/techspec/)
- [Corsair 4000D Airflow manual](https://assets.corsair.com/image/upload/corsairmedia/sys_master/productcontent/CN_4000D_4000D_Airflow_QSG_AB.pdf) and [Fractal Meshify C Mini support](https://support.fractal-design.com/support/solutions/articles/4000174854-meshify-c-mini)

Third-party license notices for Three.js, Anton, IBM Plex and Lucide are in [licenses.txt](outputs/licenses.txt).

See the [UX audit](outputs/UX-audit.md) for the design decisions and remaining validation.

Additional specifications from [NVIDIA](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/), [ASUS 4070 SUPER](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx4070s-o12g-evo/techspec/), [ASUS 5060](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx5060-o8g-a/techspec/), [ASUS 3060](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx3060-o12g-v2/techspec/), [Cooler Master](https://www.coolermaster.com/en-us/products/masterbox-q300l.html), [Noctua U12S redux](https://www.noctua.at/en/products/nh-u12s-redux/specifications), [D15S](https://www.noctua.at/en/products/nh-d15s/specifications) and [U9S](https://www.noctua.at/en/products/nh-u9s/specifications).
