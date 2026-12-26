# PC Lab

Explore a PC in 3D, learn what each part does, and try combinations of real hardware models. Inspired by [Learn Arduino](https://learn-arduino-red.vercel.app/).

## Try it

Download the repository, extract it, and open `outputs/index.html` in a browser. The site runs offline. WebGL 2 enables the 3D view. Lessons and the builder also work without it.

1. Drag the tower or switch to **Exploded**. Pick a label to open a lesson.
2. Pass a quick check to mark that lesson complete.
3. Open **PC Builder**. Try the RTX 4080 SUPER with the starter power supply, then swap to the RM850e.
4. Choose **Reset → Remove all parts** to build from scratch.

Progress and part selections use local browser storage. No account or server required.

## Development

Use Node.js 24 and npm. Run `npm ci`, `npm run build`, then `npm test`. Serve the static `outputs/` folder with any web server, or open the HTML file directly.

- `src/data.js` contains the seven lessons, 16 models and five compatibility checks.
- `src/model.js` builds the interactive Three.js scene.
- `src/main.js` manages navigation, quizzes, the builder and local persistence.
- Edit the HTML and CSS directly in `outputs/`. Rebuild the JavaScript after source changes.
- `tests/lab.test.js` checks all 288 combinations against the displayed specs and exercises the UI with jsdom.

## Scope

The geometry is illustrative. The cooler and side cover are hidden for visibility. The simulator covers socket, memory generation, board form factor, GPU length and recommended system wattage. The wattage warning uses the GPU manufacturer's recommendation, not a power measurement. Check the exact BIOS, component clearances, cooling and cable requirements before a real build.

### Hardware references

- MSI [B650M-A WIFI](https://www.msi.com/Motherboard/PRO-B650M-A-WIFI/Specification) and [B760-P WIFI DDR4](https://www.msi.com/Motherboard/PRO-B760-P-WIFI-DDR4/Specification)
- ASUS [Dual RTX 4060](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx4060-8g/techspec/) and [TUF RTX 4080 SUPER OC](https://www.asus.com/motherboards-components/graphics-cards/tuf-gaming/tuf-rtx4080s-o16g-gaming/techspec/)
- [Corsair 4000D Airflow manual](https://assets.corsair.com/image/upload/corsairmedia/sys_master/productcontent/CN_4000D_4000D_Airflow_QSG_AB.pdf) and [Fractal Meshify C Mini support](https://support.fractal-design.com/support/solutions/articles/4000174854-meshify-c-mini)

Third-party license notices for Three.js, Inter and Lucide are in [licenses.txt](outputs/licenses.txt).
