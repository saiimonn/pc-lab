import { procedure } from "./procedure.js";
export const links = [
  [
    "Intel · Building a PC",
    "https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html",
  ],
  ["MSI · Assembly guide", "https://www.msi.com/Landing/how-to-build-a-pc"],
  [
    "ASUS · Socket installation",
    "https://www.asus.com/us/support/faq/1047659/",
  ],
  [
    "Kingston · M.2 storage",
    "https://www.kingston.com/unitedkingdom/en/blog/personal-storage/install-m2-ssd",
  ],
  [
    "Noctua · Starter cooler",
    "https://cdn.noctua.at/media/noctua_nh_u12s_redux_manual_en_web.pdf",
  ],
  [
    "Noctua · NT-H2 paste",
    "https://cdn.noctua.at/media/noctua_nt_h2_3.5g_am5_edition_manual_en_web.pdf",
  ],
  [
    "ARCTIC · Liquid Freezer III",
    "https://support.arctic.de/liquid-freezer-iii-240",
  ],
  [
    "NZXT · Pump monitoring",
    "https://support.nzxt.com/hc/en-us/articles/39794094728219-Should-I-connect-the-3-pin-fan-connector-on-the-Kraken-to-CPU-FAN-or-AIO-PUMP-CPU-OPT",
  ],
  [
    "Corsair · PSU connections",
    "https://assets.corsair.com/image/upload/v1697839967/documents/psu/49_002690_AA_WW_RMe_Series_Web_QSG_F.pdf",
  ],
  [
    "MSI · RGB voltages",
    "https://us.msi.com/support/technical_details/MB_SPEC_RGB",
  ],
];

const fresh = () => ({ pos: 0, hits: [], factory: false });
export function progressFor(config, parts) {
  const suffix = config.map((n) => n ?? "-").join(".");
  const key = "pcLab.assembly.v2." + suffix;
  let state = fresh();
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved) state = saved;
    else {
      // The first workbench saved offsets, including the now-retired prompts.
      const old = JSON.parse(
        localStorage.getItem("pcLab.assembly.v1." + suffix),
      );
      if (Number.isInteger(old?.pos) && old.pos >= 0) {
        state.factory = !!old.factory;
        const plan = procedure(parts, state.factory);
        let offset = 2,
          airflow = false;
        for (const st of plan) {
          if (
            st.id === "psu" ||
            st.id === "display" ||
            (st.id === "sink" && state.factory)
          )
            offset++;
          if (!airflow && /^(fanFit|hub|case)/.test(st.id)) {
            offset++;
            airflow = true;
          }
          if (
            st.phase === 5 &&
            plan.find((x) => x.phase === 5) === st &&
            !parts[6].name.includes("Q300L")
          )
            offset++;
          if (st.id === "os") offset += 2;
          if (offset >= old.pos) break;
          if (!st.id.startsWith("fanFit") && st.id !== "refit") offset++;
          state.pos++;
        }
      }
    }
  } catch {}
  const steps = procedure(parts, state.factory);
  if (
    !Number.isInteger(state.pos) ||
    state.pos < 0 ||
    state.pos > steps.length ||
    typeof state.factory !== "boolean" ||
    !Array.isArray(state.hits) ||
    state.hits.length >= (steps[state.pos]?.targets.length ?? 1) ||
    state.hits.some((h, i) => h !== i)
  ) {
    state = fresh();
  }
  return { key, state };
}
