# PC Lab

Explore a PC in 3D, learn what each part does, and try combinations of real hardware models. Inspired by [Learn Arduino](https://learn-arduino-red.vercel.app/).

## Try it

Download the repository, extract it, and open `outputs/index.html` in a browser. The site runs offline. WebGL 2 enables the 3D view. Lessons and the builder also work without it.

1. Drag the tower or switch to **Exploded**. Pick a thumbnail, then choose **Isolate** to inspect a part.
2. Use **Next lesson** or choose another part from the index.
3. Open **PC Builder**. Try the RTX 4080 SUPER with the starter power supply, then swap to the RM850e.
4. Choose **Reset → Remove all parts** to build from scratch.

5. Select the total to enter a budget and store quotes. Save a build, change parts and choose **Compare builds** to inspect the differences or export CSV.

6. Browse **Drives**, **Cooling & lighting**, **Expansion** and **Desk setup**. Search within a category and choose **3D ↗** for a rotatable approximation before installing an item.

Progress, the selected currency, quotes and builds use local browser storage. No account or server required.

## Assembly practice

Choose **Assembly** or open `outputs/index.html#assembly`. The starter PC has 45 hands-on steps. There are seven phases from preparing the case to a simulated first boot. Use the builder to try a different configuration. Missing or incompatible core components offer a starter exercise that leaves the selected parts unchanged.

Drag the 3D part or tool onto the orange ring. Release when the ring turns green. Drag the surrounding space to rotate the view. With a keyboard, Tab to the model, use the arrows to move it, then press Enter to drop. The Steps menu supports replay, and Undo reverses an action. Progress saves locally for each parts list. Restart clears only that practice session. Cooling practice includes a clean-surface paste exercise and a separate factory-coating path.

The 3D models teach the sequence and connector types. Hole counts, cable placement, headers, port shapes and firmware readings are representative. Use the linked manufacturer instructions in **Manual** and your specific hardware documents when working on a real PC. The simulation does not verify real-world boot success or install software.

## Development

PC Lab uses Vue 3, Vite and Three.js. Use Node.js 24 and npm.

1. Run `npm ci` to install dependencies.
2. Run `npm run dev` to start Vite with hot reload.
3. Run `npm run build` to regenerate `outputs/`, then `npm test` to check the production bundle.
4. Run `npm run preview` to serve that build, or open `outputs/index.html` directly. Vite emits a classic script so the app also works from disk.

Edit the root `index.html`, Vue components in `src/` and static assets in `public/`. Commit the regenerated `outputs/` with your changes.

- `src/main.js` mounts `src/App.vue`, which manages hash navigation and the page layout.
- `src/components/` contains the field guide, builder, assembly screens and 3D scene wrappers. `src/build.js` manages the reactive build, calculated metrics and browser storage.

- `src/data.js` contains eight lessons. `src/catalog.js` and `src/extras.js` provide 152 selectable entries in 33 categories. Both NVMe slots share the same nine models.
- `src/model.js` builds the interactive Three.js scene. `src/replica.js` generates the product views.
- `src/procedure.js` defines the assembly sequence. `src/assembly.js` restores practice progress, `src/components/Practice.vue` advances the steps, and `src/workbench.js` handles 3D models, rotation and dragging.
- `tests/lab.test.js` checks the original 388,800 combinations for constraint consistency and exercises the UI with jsdom.

## Scope

The geometry is illustrative. The side cover and, in most lessons, the cooler are hidden for visibility. The simulator covers socket, memory generation, board form factor, GPU length and recommended system wattage. Additional checks cover cooler height and estimated PSU margin. The load estimate adds the CPU power allowance, reference GPU power and 75 W for other hardware. Prices are editable examples. The default is Philippine pesos. Change the currency beside **Your build** to convert all prices, budgets, comparisons and exports. The offline snapshot in `src/currency.js` uses [ECB euro reference rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) for 24 December 2026. Conversion uses the selected rate divided by the USD rate. Editing a quote updates that model in either slot. No live pricing or benchmark feed is connected. Check the exact BIOS, component clearances, cooling and cable requirements before a real build.

### Hardware references

- MSI [B650M-A WIFI](https://www.msi.com/Motherboard/PRO-B650M-A-WIFI/Specification) and [B760-P WIFI DDR4](https://www.msi.com/Motherboard/PRO-B760-P-WIFI-DDR4/Specification)
- ASUS [Dual RTX 4060](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx4060-8g/techspec/) and [TUF RTX 4080 SUPER OC](https://www.asus.com/motherboards-components/graphics-cards/tuf-gaming/tuf-rtx4080s-o16g-gaming/techspec/)
- [Corsair 4000D Airflow manual](https://assets.corsair.com/image/upload/corsairmedia/sys_master/productcontent/CN_4000D_4000D_Airflow_QSG_AB.pdf) and [Fractal Meshify C Mini support](https://support.fractal-design.com/support/solutions/articles/4000174854-meshify-c-mini)

Third-party license notices for Vue, Three.js, Anton, IBM Plex and Lucide are in [licenses.txt](outputs/licenses.txt).

See the [UX audit](outputs/UX-audit.md) for the design decisions and remaining validation.

Additional specifications from [NVIDIA](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/), [ASUS 4070 SUPER](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx4070s-o12g-evo/techspec/), [ASUS 5060](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx5060-o8g-a/techspec/), [ASUS 3060](https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx3060-o12g-v2/techspec/), [Cooler Master](https://www.coolermaster.com/en-us/products/masterbox-q300l.html), [Noctua U12S redux](https://www.noctua.at/en/products/nh-u12s-redux/specifications), [D15S](https://www.noctua.at/en/products/nh-d15s/specifications) and [U9S](https://www.noctua.at/en/products/nh-u9s/specifications).

## Optional hardware

Use integrated graphics with a supported CPU or install a discrete GPU. The builder accounts for internal storage, occupied M.2 slots, add-on power allowances and front radiator clearance on the Q300L. Desk peripherals contribute to the budget separately from tower power. Expansion card spacing is an advisory estimate. Verify physical port, header, mounting, BIOS and lane requirements before purchasing.

The individual viewer uses original geometry with representative proportions, materials and distinctive features. Related products share geometry. The assembly is schematic and shows internal hardware. Peripherals and consumables have their own previews.

Hardware references include [ASRock Arc B580](https://www.asrock.com/Graphics-Card/Intel/Intel%20Arc%20B580%20Challenger%2012GB%20OC/index.asp), [ASRock Arc B570](https://www.asrock.com/Graphics-Card/Intel/Intel%20Arc%20B570%20Challenger%2010GB%20OC/index.asp), [Sapphire RX 7600](https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-7600-8g-gddr6), [RX 7800 XT](https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-7800-xt-16g-gddr6), [RX 9070 XT](https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-9070-xt-16g-gddr6), [AMD Ryzen 5 8600G](https://www.amd.com/en/products/processors/desktops/ryzen/8000-series/amd-ryzen-5-8600g.html) and [Gigabyte B550M DS3H](https://www.gigabyte.com/Motherboard/B550M-DS3H-rev-15/sp).
