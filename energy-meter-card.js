/*
 * energy-meter-card - custom electricity meter card for Home Assistant
 *
 * Install with HACS (custom repository, type Dashboard), or see README.md.
 * Everything is set in the visual editor. Pick an EyeBond Local inverter as
 * `device` to fill in all sensors, or choose sensors one by one. A sensor chosen
 * by hand always wins over the automatic one.
 */
const VERSION = "1.2.0";

const TARIFFS = [
  { energy: "energy", price: "price", name: "name_1", fallback: "T1" },
  { energy: "energy_2", price: "price_2", name: "name_2", fallback: "T2" },
  { energy: "energy_3", price: "price_3", name: "name_3", fallback: "T3" },
];
const PHASES = ["a", "b", "c"];
const HOUR = 3600e3;

// Card option -> ending of the entity id created by the EyeBond Local integration.
const EYEBOND = {
  energy: ["estimated_grid_import_energy_today"],
  export_energy: ["estimated_grid_export_energy_today"],
  power: ["grid_power"],
  voltage: ["grid_voltage"],
  frequency: ["grid_frequency"],
  load_power: ["load_power"],
  load_energy: ["estimated_load_energy_today"],
  load_percent: ["load_percent"],
  rated_power: ["rated_power"],
  solar_power: ["pv_power"],
  solar_energy: ["estimated_pv_energy_today"],
  pv1_power: ["pv1_power"],
  pv2_power: ["pv2_power"],
  battery_level: ["battery_percent"],
  battery_power: ["battery_power", "battery_average_power"],
  battery_voltage: ["battery_voltage"],
  battery_current: ["battery_current", "battery_average_current"],
  battery_charge_energy: ["estimated_battery_charge_energy_today"],
  battery_discharge_energy: ["estimated_battery_discharge_energy_today"],
  inverter_mode: ["operating_mode"],
  inverter_temperature: ["inverter_temperature"],
  dcdc_temperature: ["dcdc_temperature"],
  output_voltage: ["output_voltage"],
  fault_count: ["active_fault_count"],
  warning_count: ["active_warning_count"],
};
const ENTITY_KEYS = Object.keys(EYEBOND);
const REFRESH = 5 * 60e3;

const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const LABELS = {
  title: "Title",
  device: "Inverter (EyeBond Local)",
  grid_invert: "Grid power is negative when importing",
  load_power: "Home power now",
  load_energy: "Home energy used (kWh)",
  load_percent: "Inverter load (%)",
  rated_power: "Inverter rated power",
  pv1_power: "Solar input 1 power",
  pv2_power: "Solar input 2 power",
  battery_level: "Battery level (%)",
  battery_power: "Battery power",
  battery_invert: "Battery power is negative when charging",
  battery_voltage: "Battery voltage",
  battery_current: "Battery current",
  battery_charge_energy: "Energy into the battery (kWh)",
  battery_discharge_energy: "Energy out of the battery (kWh)",
  battery_capacity: "Usable battery capacity, for time left",
  inverter_mode: "Operating mode",
  inverter_temperature: "Inverter temperature",
  dcdc_temperature: "DC converter temperature",
  output_voltage: "Output voltage",
  fault_count: "Active faults",
  warning_count: "Active warnings",
  hide_solar: "Hide solar section",
  hide_battery: "Hide battery section",
  hide_inverter: "Hide inverter section",
  energy: "Grid meter energy, total or tariff 1 (kWh)",
  energy_2: "Energy, tariff 2 (kWh)",
  energy_3: "Energy, tariff 3 (kWh)",
  price: "Price per kWh, tariff 1 (number or entity id)",
  price_2: "Price per kWh, tariff 2 (number or entity id)",
  price_3: "Price per kWh, tariff 3 (number or entity id)",
  name_1: "Name of tariff 1",
  name_2: "Name of tariff 2",
  name_3: "Name of tariff 3",
  currency: "Currency code (empty = Home Assistant setting)",
  max_power: "Power limit, for the load bar",
  power: "Grid power now",
  solar_title: "Solar section title",
  solar_energy: "Solar energy produced (kWh)",
  solar_power: "Solar power now",
  solar_max_power: "Solar system size, for the output bar",
  export_energy: "Energy sent to the grid (kWh)",
  export_price: "Price paid to you per kWh (number or entity id)",
  default_range: "Period shown first in charts",
  hide_chart: "Hide charts",
  hide_forecast: "Hide month forecast",
  hide_readings: "Hide meter readings",
  voltage: "Voltage",
  current: "Current",
  power_factor: "Power factor",
  frequency: "Frequency",
};
for (const p of PHASES)
  for (const [k, n] of [["power", "Power"], ["voltage", "Voltage"], ["current", "Current"]])
    LABELS[`${k}_${p}`] = `${n}, phase ${p.toUpperCase()}`;

const PRICE_HELP = "Type a number, for example 6.5, or a sensor such as sensor.price";
const HELP = {
  device: "Fills in all sensors of the inverter. Sensors you choose below replace the automatic ones.",
  energy: "Energy taken from the grid. A total or a counter that restarts every day.",
  power: "Positive when importing, negative when exporting.",
  battery_power: "Positive when charging, negative when discharging.",
  price: PRICE_HELP, price_2: PRICE_HELP, price_3: PRICE_HELP, export_price: PRICE_HELP,
  solar_energy: "A total or a counter that restarts every day.",
  export_energy: "Needed for self-used solar, solar share and export income.",
  currency: "For example RUB, EUR or USD.",
};
const number = (name, unit) => ({ name, selector: { number: { min: 0, step: 0.1, mode: "box", unit_of_measurement: unit } } });
const flag = (name) => ({ name, selector: { boolean: {} } });
const RANGES = { hour: "Today", day: "30 days", month: "12 months" };

const sensor = (name, device_class) => ({
  name,
  selector: { entity: { filter: { domain: "sensor", device_class } } },
});
const any = (name) => ({ name, selector: { entity: { filter: { domain: "sensor" } } } });
const text = (name) => ({ name, selector: { text: {} } });

const CSS = `
:host { --s1:#257de0; --s2:#f47230; --s3:#00b894; --sun:#f2a600; --sent:#ee7fac; --warn:var(--error-color,#db4437);
  --ink:var(--primary-text-color,#191919); --ink2:var(--secondary-text-color,#666);
  --line:var(--divider-color,#e0e0e0); --surface:var(--ha-card-background,var(--card-background-color,#fff)); }
:host([dark]) { --s1:#338ced; --s2:#e76624; --s3:#00a888; --sun:#d28e05; --sent:#e24d8b; }
ha-card { display:block; padding:16px; color:var(--ink); container-type:inline-size; }
.head { display:flex; justify-content:space-between; align-items:baseline; gap:12px; }
.title { font-size:16px; font-weight:500; }
.muted { color:var(--ink2); font-size:12px; }
.hero { font-size:40px; line-height:1.2; font-weight:500; margin-top:4px; }
.hero small { font-size:18px; font-weight:400; color:var(--ink2); }
.load { height:6px; border-radius:3px; background:var(--line); margin:8px 0 4px; overflow:hidden; }
.load i { display:block; height:100%; background:var(--s1); border-radius:3px; }
.load.over i { background:var(--warn); }
.load.sun i { background:var(--sun); }
.load.bat i { background:var(--s3); }
.solar,.part { margin-top:24px; padding-top:16px; border-top:1px solid var(--line); }
#chart-use,#chart-solar { display:flow-root; }
.solar.only,.part:first-child { margin-top:0; padding-top:0; border-top:0; }
.values { display:flex; flex-wrap:wrap; gap:8px 24px; margin-top:12px; }
.note.alert { color:var(--warn); }
.values b { display:block; font-size:16px; font-weight:500; }
[data-entity] { cursor:pointer; }
table { width:100%; color:inherit; border-collapse:collapse; margin-top:12px; font-size:14px; font-variant-numeric:tabular-nums; }
th { font-size:12px; font-weight:400; color:var(--ink2); }
th,td { text-align:right; padding:6px 0 6px 8px; border-top:1px solid var(--line); }
tr:first-child th { border-top:0; }
th:first-child,td:first-child { text-align:left; padding-left:0; }
.tiles { display:grid; grid-template-columns:repeat(auto-fit,minmax(100px,1fr)); gap:16px; margin-top:16px; padding-top:16px; border-top:1px solid var(--line); }
.tiles b { display:block; font-size:20px; font-weight:500; white-space:nowrap; }
.tiles b small { font-size:12px; font-weight:400; color:var(--ink2); }
@container (max-width:460px) { .tiles { grid-template-columns:repeat(2,1fr); } }
#solar .tiles { grid-template-columns:repeat(3,1fr); gap:12px; }
.bar { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-top:20px; }
button { font:inherit; font-size:13px; min-height:32px; padding:4px 10px; border:0; border-radius:8px; background:none; color:var(--ink2); cursor:pointer; }
button[aria-pressed=true] { color:var(--ink); background:var(--secondary-background-color,#eee); font-weight:500; }
button:focus-visible,.col:focus-visible { outline:2px solid var(--s1); outline-offset:1px; }
.legend { display:flex; gap:16px; margin-top:8px; font-size:12px; color:var(--ink2); }
.dot { display:inline-block; width:10px; height:10px; border-radius:3px; margin-right:6px; }
.plot { position:relative; height:150px; margin:16px 0 22px 40px; }
.grid { position:absolute; left:0; right:0; border-top:1px solid var(--line); }
.grid span { position:absolute; right:100%; margin-right:8px; top:-8px; font-size:11px; color:var(--ink2); white-space:nowrap; }
.cols { position:absolute; inset:0; display:flex; }
.col { position:relative; flex:1; min-width:0; display:flex; flex-direction:column-reverse; align-items:center; }
.col:hover { background:color-mix(in srgb,var(--ink) 6%,transparent); }
.seg { width:calc(100% - 2px); max-width:24px; box-sizing:border-box; border-top:2px solid var(--surface); background-clip:padding-box; }
.seg.top { border-top:0; border-radius:4px 4px 0 0; }
.col em { position:absolute; top:100%; margin-top:5px; font-style:normal; font-size:11px; color:var(--ink2); white-space:nowrap; }
.tip { position:absolute; bottom:calc(100% - 24px); z-index:2; pointer-events:none; padding:8px 10px; border-radius:8px; font-size:12px;
  background:var(--surface); border:1px solid var(--line); box-shadow:0 2px 8px rgba(0,0,0,.2); white-space:nowrap; }
.tip b { display:block; font-size:14px; }
.note { margin-top:16px; font-size:13px; color:var(--ink2); }
`;

class EnergyMeterCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._run = 0;
  }

  static getStubConfig(hass) {
    const inverter = Object.values(hass?.entities || {}).find((e) => e.platform === "eybond_local" && /[._]pv_power(_\d+)?$/.test(e.entity_id));
    if (inverter?.device_id) return { title: "Home energy", device: inverter.device_id };
    const solar = /solar|(^|[._])pv([._]|$)|inverter/i, sent = /export|return|feed.?in|sent/i;
    const find = (dc, ok) =>
      Object.keys(hass?.states || {}).find((id) => {
        const a = hass.states[id].attributes;
        return id.startsWith("sensor.") && a.device_class === dc && ok(`${id} ${a.friendly_name || ""}`) &&
          (dc !== "energy" || ["total_increasing", "total"].includes(a.state_class));
      });
    const cfg = { title: "Electricity" };
    for (const [key, dc, ok] of [
      ["energy", "energy", (n) => !solar.test(n) && !sent.test(n)],
      ["power", "power", (n) => !solar.test(n) && !sent.test(n)],
      ["solar_energy", "energy", (n) => solar.test(n) && !sent.test(n)],
      ["solar_power", "power", (n) => solar.test(n) && !sent.test(n)],
    ]) {
      const id = find(dc, ok);
      if (id) cfg[key] = id;
    }
    return cfg;
  }

  static getConfigForm() {
    const group = (title, icon, schema, name) => ({ type: "expandable", name, title, icon, flatten: true, schema });
    return {
      schema: [
        text("title"),
        { name: "device", selector: { device: { filter: [{ integration: "eybond_local" }] } } },
        group("Grid meter", "mdi:transmission-tower", [
          sensor("energy", "energy"), sensor("power", "power"), flag("grid_invert"),
        ], "grid"),
        group("Home", "mdi:home-lightning-bolt", [
          sensor("load_power", "power"), sensor("load_energy", "energy"),
        ], "home"),
        group("Solar", "mdi:solar-power", [
          sensor("solar_energy", "energy"), sensor("solar_power", "power"),
          number("solar_max_power", "kW"),
          sensor("pv1_power", "power"), sensor("pv2_power", "power"),
          sensor("export_energy", "energy"), text("export_price"), text("solar_title"),
        ], "solar"),
        group("Battery", "mdi:battery", [
          sensor("battery_level", "battery"), sensor("battery_power", "power"), flag("battery_invert"),
          sensor("battery_voltage", "voltage"), sensor("battery_current", "current"),
          sensor("battery_charge_energy", "energy"), sensor("battery_discharge_energy", "energy"),
          number("battery_capacity", "kWh"),
        ], "battery"),
        group("Inverter", "mdi:power-plug", [
          any("inverter_mode"), any("load_percent"), sensor("rated_power", "power"),
          sensor("output_voltage", "voltage"), sensor("inverter_temperature", "temperature"),
          sensor("dcdc_temperature", "temperature"), any("fault_count"), any("warning_count"),
        ], "inverter"),
        group("Prices and tariffs", "mdi:cash", [
          text("price"), text("name_1"),
          sensor("energy_2", "energy"), text("price_2"), text("name_2"),
          sensor("energy_3", "energy"), text("price_3"), text("name_3"),
          text("currency"),
        ], "tariffs"),
        group("Voltage, current and power limit", "mdi:sine-wave", [
          sensor("voltage", "voltage"), sensor("current", "current"),
          sensor("power_factor", "power_factor"), sensor("frequency", "frequency"),
          number("max_power", "kW"),
        ], "line"),
        group("Three phases", "mdi:transmission-tower", PHASES.flatMap((p) =>
          ["power", "voltage", "current"].map((k) => sensor(`${k}_${p}`, k))), "phases"),
        group("Display", "mdi:eye", [
          { name: "default_range", selector: { select: { mode: "dropdown",
            options: Object.entries(RANGES).map(([value, label]) => ({ value, label })) } } },
          flag("hide_solar"), flag("hide_battery"), flag("hide_inverter"),
          flag("hide_chart"), flag("hide_forecast"), flag("hide_readings"),
        ], "display"),
      ],
      computeLabel: (s) => LABELS[s.name],
      computeHelper: (s) => HELP[s.name],
    };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    for (const [k, v] of Object.entries(config))
      if (/^(energy|power|voltage|current|frequency|solar_energy|solar_power|export_energy|load_|rated_|pv[12]_|battery_(?!capacity|invert)|inverter_|dcdc_|output_|fault_|warning_)/.test(k) && v && typeof v !== "string")
        throw new Error(`"${k}" must be an entity id`);
    const first = RANGES[config.default_range] ? config.default_range : "hour";
    if (!this._ui || this._raw?.default_range !== config.default_range)
      this._ui = { use: { range: first }, solar: { range: first } };
    this._raw = config;
    this._apply(this._resolve());
  }

  // Finds the sensors of an EyeBond Local inverter by the end of their entity id.
  _resolve() {
    const raw = this._raw, hass = this._hass, found = {};
    if (raw.device && hass?.entities) {
      const all = Object.values(hass.entities).filter((e) => e.platform === "eybond_local" && hass.states[e.entity_id]);
      const own = all.filter((e) => e.device_id === raw.device).map((e) => e.entity_id).sort((x, y) => x.length - y.length);
      for (const [key, ends] of Object.entries(EYEBOND))
        for (const end of ends) {
          const re = new RegExp(`[._]${end}(_\\d+)?$`);
          const id = own.find((x) => re.test(x));
          if (id) { found[key] = id; break; }
        }
    }
    const set = Object.fromEntries(Object.entries(raw).filter(([, v]) => v !== "" && v != null));
    const c = { ...found, ...set };
    if (c.hide_solar) for (const k of ["solar_energy", "solar_power", "pv1_power", "pv2_power"]) delete c[k];
    if (c.hide_battery) for (const k of ENTITY_KEYS) if (k.startsWith("battery_")) delete c[k];
    return c;
  }

  _apply(config) {
    this._config = config;
    this._tariffs = TARIFFS.map((t, i) => ({
      id: config[t.energy], price: config[t.price], name: config[t.name] || t.fallback, color: `var(--s${i + 1})`,
    })).filter((t) => t.id);
    this._watch = [...new Set(Object.values(config).filter((v) => typeof v === "string" && v.includes(".")))];
    this._stats = this._error = null;
    this._build();
    if (this._hass) {
      this._renderAll();
      this._load();
    }
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    this.toggleAttribute("dark", !!hass.themes?.darkMode);
    if (!this._raw) return;
    // Sensors can appear after the card loads, so look again when the list changes.
    if (this._raw.device && (!old || old.entities !== hass.entities || this._missing)) {
      const next = this._resolve();
      this._missing = !next.solar_power && !next.load_power;
      if (JSON.stringify(next) !== JSON.stringify(this._config)) { this._apply(next); return; }
    }
    if (!old) {
      this._renderAll();
      this._load();
    } else if (this._watch.some((id) => old.states[id] !== hass.states[id])) {
      this._renderLive();
      this._renderTotals();
      this._renderSolar();
      this._renderBattery();
      this._renderInverter();
    }
  }

  connectedCallback() {
    clearInterval(this._timer);
    this._timer = setInterval(() => this._load(), REFRESH);
    if (this._hass && this._config && this._stats) this._load();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
  }

  getCardSize() { return this._config?.solar_energy || this._raw?.device ? 20 : 9; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }

  // ---------- data ----------

  async _load() {
    const ids = [...new Set([...(this._tariffs || []).map((t) => t.id), ...["solar_energy", "export_energy", "load_energy", "battery_charge_energy", "battery_discharge_energy"].map((k) => this._config?.[k])].filter(Boolean))];
    if (!this._hass || !ids?.length) return;
    const run = ++this._run;
    const now = new Date();
    const [y, m, d] = [now.getFullYear(), now.getMonth(), now.getDate()];
    const get = (period, start) =>
      this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: start.toISOString(),
        statistic_ids: ids, period, types: ["change"], units: { energy: "kWh" },
      });
    const dayStart = new Date(Math.min(new Date(y, m - 1, 1), new Date(y, m, d - 29)));
    try {
      const [hour, day, month, five] = await Promise.all([
        get("hour", new Date(y, m, d - 1)),
        get("day", dayStart),
        get("month", new Date(y, m - 11, 1)),
        get("5minute", new Date(now - 3 * HOUR)),
      ]);
      if (run !== this._run) return;
      const clean = (rows) => (rows || []).filter((r) => r.change != null)
        .map((r) => ({ t: +new Date(r.start), v: r.change }));
      this._stats = {};
      for (const id of ids) {
        const h = clean(hour[id]);
        // Hourly statistics lag by up to an hour; 5-minute rows fill the gap.
        const tailFrom = h.length ? h[h.length - 1].t + HOUR : 0;
        const tail = clean(five[id]).filter((r) => r.t >= tailFrom);
        this._stats[id] = {
          hour: h.concat(tail), day: clean(day[id]).concat(tail), month: clean(month[id]).concat(tail),
        };
      }
      this._error = null;
    } catch (e) {
      if (run !== this._run) return;
      this._error = e?.message || String(e);
    }
    this._renderTotals();
    this._renderSolar();
    this._renderBattery();
    this._renderCharts();
  }

  _sum(id, period, from, to = Infinity) {
    return (this._stats?.[id]?.[period] || []).reduce((s, r) => (r.t >= +from && r.t < +to ? s + r.v : s), 0);
  }

  _price({ price }) {
    if (price == null || price === "") return null;
    let n = Number(String(price).replace(",", "."));
    if (Number.isNaN(n)) n = parseFloat(this._hass.states[price]?.state);
    return Number.isFinite(n) ? n : null;
  }

  _total(period, from, to) {
    let kwh = 0, cost = 0, priced = true;
    for (const t of this._tariffs) {
      const v = this._sum(t.id, period, from, to), p = this._price(t);
      kwh += v;
      if (p == null) priced = false; else cost += v * p;
    }
    return { kwh, cost: priced ? cost : null };
  }

  // Solar balance for a period. Without an export meter only production is known.
  _solar(period, from, to) {
    const c = this._config;
    const made = this._sum(c.solar_energy, period, from, to);
    if (!c.export_energy) return { made, sent: 0 };
    const sent = Math.min(made, this._sum(c.export_energy, period, from, to));
    const used = made - sent, grid = this._total(period, from, to);
    const price = this._price({ price: c.export_price });
    return {
      made, sent, used,
      share: !this._config.load_energy && this._tariffs.length && used + grid.kwh > 0 ? (used / (used + grid.kwh)) * 100 : null,
      income: price == null ? null : sent * price,
      // With several tariffs the hour of use decides the price, so savings are not guessed.
      saved: this._tariffs.length === 1 && this._price(this._tariffs[0]) != null ? used * this._price(this._tariffs[0]) : null,
    };
  }

  _num(id) {
    const s = id && this._hass.states[id];
    const v = s ? parseFloat(s.state) : NaN;
    return Number.isFinite(v) ? { v, unit: s.attributes.unit_of_measurement || "" } : null;
  }

  _watts(id) {
    const n = this._num(id);
    return n && n.v * ({ mW: 0.001, kW: 1e3, MW: 1e6 }[n.unit] || 1);
  }

  // ---------- formatting ----------

  get _lang() { return this._hass.locale?.language || this._hass.language || "en"; }
  _f(v, digits = 1) {
    return new Intl.NumberFormat(this._lang, { maximumFractionDigits: digits }).format(v);
  }
  _kwh(v) { return this._f(v, Math.abs(v) < 10 ? 2 : Math.abs(v) < 100 ? 1 : 0); }
  _money(v) {
    const cur = this._config.currency || this._hass.config?.currency || "EUR";
    try {
      return new Intl.NumberFormat(this._lang, { style: "currency", currency: cur, currencyDisplay: "narrowSymbol" }).format(v);
    } catch (_) {
      return `${this._f(v, 2)} ${cur}`;
    }
  }
  _power(w) {
    return Math.abs(w) >= 1000 ? [this._f(w / 1000, 2), "kW"] : [this._f(w, 0), "W"];
  }
  _date(t, opts) { return new Intl.DateTimeFormat(this._lang, opts).format(t); }

  // ---------- rendering ----------

  _build() {
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card>
      <div id="live"></div><div id="totals"></div><div id="chart-use"></div>
      <div class="solar"><div id="solar"></div><div id="chart-solar"></div></div>
      <div id="battery"></div><div id="inverter"></div></ha-card>`;
    const root = this.shadowRoot.querySelector("ha-card");
    this._el = (id) => this.shadowRoot.getElementById(id);
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (btn) {
        const { chart, range } = btn.dataset, ui = this._ui[chart];
        if (range) ui.range = range; else ui.table = !ui.table;
        this._renderCharts();
        this._el(`chart-${chart}`).querySelector(range ? `[data-range=${range}]` : "[data-table]")?.focus();
        return;
      }
      const entityId = e.target.closest("[data-entity]")?.dataset.entity;
      if (entityId)
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
    });
    const show = (e) => this._tip(e.target.closest?.(".col"));
    root.addEventListener("pointerover", show);
    root.addEventListener("focusin", show);
    root.addEventListener("focusout", () => this._tip(null));
    root.addEventListener("pointerleave", () => this._tip(null));
  }

  _renderAll() {
    this._renderLive();
    this._renderTotals();
    this._renderSolar();
    this._renderBattery();
    this._renderInverter();
    this._renderCharts();
  }

  get _solarOnly() {
    const c = this._config;
    return !!(c.solar_energy || c.solar_power) && !this._tariffs.length && !c.power && !c.load_power && !c.load_energy;
  }

  _cell(id, digits) {
    const n = this._num(id);
    return n ? `${this._f(n.v, digits)} ${esc(n.unit)}` : "–";
  }

  // Watts into the battery: positive when charging.
  _batteryWatts() {
    const w = this._watts(this._config.battery_power);
    return w == null ? null : this._config.battery_invert ? -w : w;
  }

  _periods() {
    const n = new Date(), [y, m, d] = [n.getFullYear(), n.getMonth(), n.getDate()];
    return [["hour", new Date(y, m, d)], ["day", new Date(y, m, 1)], ["month", new Date(y, 0, 1)]];
  }

  _periodTable(title, rows) {
    return `<table><tr><th>${title}</th><th>Today</th><th>Month</th><th>Year</th></tr>${rows.map(([name, f]) =>
      `<tr><td>${name}</td>${this._periods().map((p) => `<td>${f(...p)}</td>`).join("")}</tr>`).join("")}</table>`;
  }

  _homeTable() {
    const c = this._config;
    if (!c.load_energy || !this._stats) return "";
    const rows = [["Used, kWh", (...p) => this._kwh(this._sum(c.load_energy, ...p))]];
    if (this._tariffs.length) {
      rows.push(["From grid, kWh", (...p) => this._kwh(this._total(...p).kwh)]);
      rows.push(["Without grid", (...p) => {
        const used = this._sum(c.load_energy, ...p);
        return used > 0 ? `${this._f(Math.max(0, 1 - this._total(...p).kwh / used) * 100, 0)}%` : "–";
      }]);
    }
    return this._periodTable("Home", rows) + this._noHistory([c.load_energy]);
  }

  _renderBattery() {
    const c = this._config, el = this._el("battery");
    if (!c.battery_level && !c.battery_power) { el.className = ""; el.innerHTML = ""; return; }
    el.className = "part";
    const level = this._num(c.battery_level), w = this._batteryWatts();
    const state = w == null ? "" : Math.abs(w) < 10 ? "Idle" : `${w > 0 ? "Charging" : "Discharging"} ${this._power(Math.abs(w)).join(" ")}`;
    let html = `<div class="head"><span class="title">Battery</span><span class="muted">${state}</span></div>`;
    if (c.battery_level)
      html += `<div class="hero" data-entity="${esc(c.battery_level)}">${level ? this._f(level.v, 0) : "–"} <small>%</small></div>
        <div class="load bat"><i style="width:${level ? Math.max(0, Math.min(100, level.v)) : 0}%"></i></div>`;
    const cap = Number(c.battery_capacity) * 1000;
    if (cap > 0 && level && w != null && Math.abs(w) >= 50) {
      const h = (cap * (w > 0 ? 100 - level.v : level.v)) / 100 / Math.abs(w);
      const text = h >= 48 ? "more than 2 days" : `${Math.floor(h)} h ${Math.round((h % 1) * 59)} min`;
      html += `<div class="muted">${w > 0 ? "Full" : "Empty"} in about ${text} at this rate</div>`;
    }
    const values = [["battery_voltage", "Voltage", 1], ["battery_current", "Current", 1]].filter(([k]) => c[k]);
    if (values.length) html += this._values(values);
    if (this._stats) {
      const rows = [["battery_charge_energy", "Charged, kWh"], ["battery_discharge_energy", "Discharged, kWh"]].filter(([k]) => c[k]);
      if (rows.length)
        html += this._periodTable("Energy", rows.map(([k, n]) => [n, (...p) => this._kwh(this._sum(c[k], ...p))])) + this._noHistory(rows.map(([k]) => c[k]));
    }
    el.innerHTML = html;
  }

  _values(list) {
    return `<div class="values">${list.map(([k, n, d]) =>
      `<div data-entity="${esc(this._config[k])}"><span class="muted">${n}</span><b>${this._cell(this._config[k], d)}</b></div>`).join("")}</div>`;
  }

  _renderInverter() {
    const c = this._config, el = this._el("inverter");
    const list = [["load_percent", "Load", 0], ["output_voltage", "Output voltage", 1], ["inverter_temperature", "Temperature", 0],
      ["dcdc_temperature", "DC converter", 0]].filter(([k]) => c[k]);
    if (c.hide_inverter || (!list.length && !c.inverter_mode && !c.fault_count && !c.warning_count)) { el.className = ""; el.innerHTML = ""; return; }
    el.className = "part";
    const mode = c.inverter_mode && this._hass.states[c.inverter_mode]?.state;
    const off = !mode || ["unavailable", "unknown"].includes(mode);
    const alerts = [["fault_count", "Active faults"], ["warning_count", "Active warnings"]].filter(([k]) => this._num(c[k])?.v > 0);
    el.innerHTML = `<div class="head"><span class="title">Inverter</span>${
      c.inverter_mode ? `<span class="muted" data-entity="${esc(c.inverter_mode)}">${off ? "Not connected" : `Mode: ${esc(mode)}`}</span>` : ""}</div>
      ${list.length ? this._values(list) : ""}${alerts.map(([k, n]) =>
        `<div class="note alert" data-entity="${esc(c[k])}">${n}: ${this._f(this._num(c[k]).v, 0)}</div>`).join("")}`;
  }

  _bar(watts, limit, cls, overText) {
    const max = Number(limit) * 1000;
    if (!(max > 0) || watts == null) return "";
    const pct = (watts / max) * 100;
    return `<div class="load ${cls}${overText && pct > 100 ? " over" : ""}"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>
      <div class="muted">${overText && pct > 100 ? overText : ""}${this._f(pct, 0)}% of ${this._f(max / 1000)} kW</div>`;
  }

  _renderLive() {
    const c = this._config;
    if (this._solarOnly) { this._el("live").innerHTML = ""; return; }
    const phases = PHASES.filter((p) => c[`power_${p}`] || c[`voltage_${p}`] || c[`current_${p}`]);
    let watts = this._watts(c.power);
    if (!c.power) {
      const parts = PHASES.filter((p) => c[`power_${p}`]).map((p) => this._watts(c[`power_${p}`]));
      if (parts.length && parts.every((x) => x != null)) watts = parts.reduce((a, b) => a + b, 0);
    }
    if (watts != null && c.grid_invert) watts = -watts;
    let html = `<div class="head"><span class="title">${esc(c.title || "Electricity")}</span></div>`;
    if (c.load_power) {
      const home = this._watts(c.load_power), [v, u] = home == null ? ["–", ""] : this._power(home);
      const rated = this._watts(c.rated_power);
      html += `<div class="muted" style="margin-top:8px">Home uses now</div>
        <div class="hero" style="margin-top:0" data-entity="${esc(c.load_power)}">${v} <small>${u}</small></div>
        ${this._bar(home, c.max_power || (rated ? rated / 1000 : 0), "", "Over the limit: ")}`;
      const flow = (id, w, name, plus, minus) => id ? `<div data-entity="${esc(id)}"><span class="muted">${name}</span>
        <b>${w == null ? "–" : this._power(Math.abs(w)).join(" ")}</b><div class="muted">${w == null ? "" : Math.abs(w) < 10 ? "Idle" : w > 0 ? plus : minus}</div></div>` : "";
      html += `<div class="values">${flow(c.solar_power, this._watts(c.solar_power), "Solar", "Producing", "Idle")}
        ${flow(c.battery_power, this._batteryWatts(), "Battery", "Charging", "Discharging")}
        ${flow(c.power, watts, "Grid", "Importing", "Exporting")}</div>`;
    } else if (c.power || PHASES.some((p) => c[`power_${p}`])) {
      const [v, u] = watts == null ? ["–", ""] : this._power(watts);
      html += `<div class="hero" ${c.power ? `data-entity="${esc(c.power)}"` : ""}>${v} <small>${u}</small></div>`;
      html += this._bar(watts, c.max_power, "", "Over the limit: ");
    }
    const cell = (id, digits) => this._cell(id, digits);
    const grid = c.load_power ? "Grid " : "";
    const values = [["voltage", grid ? "Grid voltage" : "Voltage", 1], ["current", "Current", 2], ["power_factor", "Power factor", 2], ["frequency", grid ? "Grid frequency" : "Frequency", 2]]
      .filter(([k]) => c[k]);
    if (values.length)
      html += `<div class="values">${values.map(([k, n, d]) =>
        `<div data-entity="${esc(c[k])}"><span class="muted">${n}</span><b>${cell(c[k], d)}</b></div>`).join("")}</div>`;
    if (phases.length) {
      const cols = [["power", "Power"], ["voltage", "Voltage"], ["current", "Current"]].filter(([k]) => phases.some((p) => c[`${k}_${p}`]));
      html += `<table><tr><th>Phase</th>${cols.map(([, n]) => `<th>${n}</th>`).join("")}</tr>${phases.map((p) =>
        `<tr><td>${p.toUpperCase()}</td>${cols.map(([k]) => {
          const id = c[`${k}_${p}`];
          if (!id) return "<td>–</td>";
          const w = k === "power" ? this._watts(id) : null;
          return `<td data-entity="${esc(id)}">${w != null ? this._power(w).join(" ") : cell(id, k === "current" ? 2 : 1)}</td>`;
        }).join("")}</tr>`).join("")}</table>`;
    }
    this._el("live").innerHTML = html;
  }

  _renderTotals() {
    const el = this._el("totals");
    if (!this._tariffs.length) {
      const c = this._config;
      el.innerHTML = c.solar_energy || c.solar_power || c.load_power || c.battery_level ? this._homeTable() : `<div class="note">Choose your inverter or an energy sensor (kWh) in the card settings.</div>`;
      return;
    }
    // A counter that restarts every day has no meter reading worth showing.
    const daily = this._tariffs.every((t) => {
      const a = this._hass.states[t.id]?.attributes || {};
      return a.cycle || /[._](today|daily)(_\d+)?$/.test(t.id);
    });
    const readings = (withMonth, from) => this._config.hide_readings || daily ? "" : `<table><tr><th>Meter</th><th>Reading</th>${withMonth ? "<th>This month</th><th>Cost</th>" : ""}</tr>${
      this._tariffs.map((t) => {
        const n = this._num(t.id), p = this._price(t);
        const month = withMonth ? this._sum(t.id, "day", from) : 0;
        const name = this._tariffs.length > 1 ? t.name : this._config.name_1 || "Total";
        return `<tr data-entity="${esc(t.id)}"><td>${esc(name)}</td><td>${n ? `${this._f(n.v, 1)} ${esc(n.unit)}` : "–"}</td>${
          withMonth ? `<td>${this._kwh(month)} kWh</td><td>${p == null ? "–" : this._money(month * p)}</td>` : ""}</tr>`;
      }).join("")}</table>`;
    if (!this._stats) {
      el.innerHTML = readings(false) + (this._error ? `<div class="note">Could not load history: ${esc(this._error)}</div>` : "");
      return;
    }
    const now = new Date(), [y, m, d] = [now.getFullYear(), now.getMonth(), now.getDate()];
    const monthStart = new Date(y, m, 1), nextMonth = new Date(y, m + 1, 1);
    const today = this._total("hour", new Date(y, m, d));
    const yesterday = this._total("hour", new Date(y, m, d - 1), new Date(y, m, d));
    const month = this._total("day", monthStart);
    const last = this._total("day", new Date(y, m - 1, 1), monthStart);
    const year = this._total("month", new Date(y, 0, 1));
    const k = (nextMonth - monthStart) / (now - monthStart);
    const enough = now - monthStart >= 3 * 24 * HOUR;
    const tile = (name, v, sub) => this._tile(name, v?.kwh, v?.cost, sub);
    const empty = this._noHistory(this._tariffs.map((t) => t.id));
    const home = this._homeTable();
    el.innerHTML = `${home}<div class="tiles">
      ${tile(home ? "Grid today" : "Today", today, `Yesterday ${this._kwh(yesterday.kwh)}`)}
      ${tile("This month", month, `Last month ${this._kwh(last.kwh)}`)}
      ${this._config.hide_forecast ? "" : tile("Month forecast", enough ? { kwh: month.kwh * k, cost: month.cost == null ? null : month.cost * k } : null, enough ? "At the current pace" : "Ready after 3 days")}
      ${tile("This year", year, `Since ${this._date(new Date(y, 0, 1), { month: "short", day: "numeric" })}`)}
      </div>${readings(true, monthStart)}${
      empty}${
      this._error ? `<div class="note">Could not refresh history: ${esc(this._error)}</div>` : ""}`;
  }

  _tile(name, kwh, money, sub) {
    return `<div><span class="muted">${name}</span><b>${kwh != null ? `${this._kwh(kwh)} <small>kWh</small>` : "–"}</b>
      ${money != null ? `<div>${this._money(money)}</div>` : ""}<div class="muted">${sub}</div></div>`;
  }

  _noHistory(ids) {
    const empty = ids.filter((id) => !this._stats[id]?.month.length);
    return empty.length
      ? `<div class="note">No history for ${empty.map(esc).join(", ")}. The sensor needs state_class total_increasing (or total) and unit kWh.</div>` : "";
  }

  _renderSolar() {
    const c = this._config, el = this._el("solar");
    el.parentElement.classList.toggle("only", this._solarOnly);
    if (!c.solar_energy && !c.solar_power) { el.innerHTML = ""; el.parentElement.hidden = true; return; }
    el.parentElement.hidden = false;
    let html = `<div class="head"><span class="title">${esc(c.solar_title || "Solar")}</span></div>`;
    if (c.solar_power) {
      const w = this._watts(c.solar_power), [v, u] = w == null ? ["–", ""] : this._power(w);
      html += `<div class="hero" data-entity="${esc(c.solar_power)}">${v} <small>${u}</small></div>${this._bar(w, c.solar_max_power, "sun")}`;
    }
    const inputs = [["pv1_power", "Input 1", 0], ["pv2_power", "Input 2", 0]].filter(([k]) => c[k]);
    if (inputs.length) html += this._values(inputs);
    if (c.solar_energy && !this._stats && this._error && !this._tariffs.length)
      html += `<div class="note">Could not load history: ${esc(this._error)}</div>`;
    if (c.solar_energy && this._stats) {
      const n = new Date(), [y, m, d] = [n.getFullYear(), n.getMonth(), n.getDate()];
      const today = this._solar("hour", new Date(y, m, d));
      const month = this._solar("day", new Date(y, m, 1));
      const year = this._solar("month", new Date(y, 0, 1));
      const yesterday = this._sum(c.solar_energy, "hour", new Date(y, m, d - 1), new Date(y, m, d));
      const last = this._sum(c.solar_energy, "day", new Date(y, m - 1, 1), new Date(y, m, 1));
      html += `<div class="tiles">${this._tile("Produced today", today.made, null, `Yesterday ${this._kwh(yesterday)}`)}
        ${this._tile("This month", month.made, null, `Last month ${this._kwh(last)}`)}
        ${this._tile("This year", year.made, null, `Since ${this._date(new Date(y, 0, 1), { month: "short", day: "numeric" })}`)}</div>`;
      if (c.export_energy) {
        const cols = [today, month, year];
        const row = (name, f) => `<tr><td>${name}</td>${cols.map((x) => `<td>${f(x)}</td>`).join("")}</tr>`;
        html += `<table><tr><th>Balance</th><th>Today</th><th>Month</th><th>Year</th></tr>
          ${row(c.battery_level || c.battery_power ? "Used or stored, kWh" : "Self-used, kWh", (x) => this._kwh(x.used))}${row("Sent to grid, kWh", (x) => this._kwh(x.sent))}
          ${this._tariffs.length && !c.load_energy ? row("Solar share of use", (x) => (x.share == null ? "–" : `${this._f(x.share, 0)}%`)) : ""}
          ${today.saved != null ? row("Saved", (x) => this._money(x.saved)) : ""}
          ${today.income != null ? row("Export income", (x) => this._money(x.income)) : ""}</table>`;
      }
      html += this._noHistory([c.solar_energy, c.export_energy].filter(Boolean));
      if (this._error && !this._tariffs.length) html += `<div class="note">Could not refresh history: ${esc(this._error)}</div>`;
    }
    el.innerHTML = html;
  }

  _buckets(range, values) {
    const n = new Date(), [y, m, d] = [n.getFullYear(), n.getMonth(), n.getDate()];
    const [count, at, short, long, step] = {
      hour: [24, (i) => new Date(y, m, d, i), { hour: "2-digit", minute: "2-digit" }, { hour: "2-digit", minute: "2-digit" }, 6],
      day: [30, (i) => new Date(y, m, d - 29 + i), { day: "numeric", month: "short" }, { weekday: "short", day: "numeric", month: "short" }, 7],
      month: [12, (i) => new Date(y, m - 11 + i, 1), { month: "narrow" }, { month: "long", year: "numeric" }, 1],
    }[range];
    return Array.from({ length: count }, (_, i) => {
      const { parts, cost } = values(range, at(i), at(i + 1));
      return {
        parts, cost, total: parts.reduce((a, b) => a + b, 0),
        label: this._date(at(i), long), tick: i % step === 0 ? this._date(at(i), short) : "",
      };
    });
  }

  _renderCharts() {
    const c = this._config;
    this._data = {};
    this._renderChart("use", this._tariffs.length > 0, this._tariffs, c.load_energy ? "No grid energy recorded for this period yet." : "No consumption recorded for this period yet.",
      (...a) => ({ parts: this._tariffs.map((t) => this._sum(t.id, ...a)), cost: this._total(...a).cost }));
    const both = !!c.export_energy;
    this._renderChart("solar", !!c.solar_energy,
      both ? [{ name: c.battery_level || c.battery_power ? "Used or stored" : "Self-used", color: "var(--sun)" }, { name: "Sent to grid", color: "var(--sent)" }] : [{ name: "Produced", color: "var(--sun)" }],
      "No solar energy recorded for this period yet.",
      (...a) => { const x = this._solar(...a); return { parts: both ? [x.used, x.sent] : [x.made], cost: null }; });
  }

  _renderChart(key, on, series, emptyText, values) {
    const el = this._el(`chart-${key}`), ui = this._ui[key];
    if (!on || !this._stats || this._config.hide_chart) { el.innerHTML = ""; return; }
    const data = (this._data[key] = { series, rows: this._buckets(ui.range, values) }).rows;
    const peak = Math.max(...data.map((b) => b.total));
    let html = `<div class="bar"><div>${Object.entries(RANGES).map(([r, n]) =>
      `<button data-chart="${key}" data-range="${r}" aria-pressed="${ui.range === r}">${n}</button>`).join("")}</div>
      <button data-chart="${key}" data-table aria-pressed="${!!ui.table}">Table</button></div>`;
    const multi = series.length > 1, costs = data.some((b) => b.cost != null);
    if (!(peak > 0)) {
      html += `<div class="note">${emptyText}</div>`;
    } else if (ui.table) {
      html += `<table><tr><th>Period</th>${multi ? series.map((t) => `<th>${esc(t.name)}</th>`).join("") : ""}<th>kWh</th>${costs ? "<th>Cost</th>" : ""}</tr>${
        data.filter((b) => b.total).reverse().map((b) => `<tr><td>${esc(b.label)}</td>${multi ? b.parts.map((v) => `<td>${this._kwh(v)}</td>`).join("") : ""}
          <td>${this._kwh(b.total)}</td>${costs ? `<td>${this._money(b.cost)}</td>` : ""}</tr>`).join("")}</table>`;
    } else {
      const raw = peak / 3, mag = 10 ** Math.floor(Math.log10(raw));
      const step = [1, 2, 2.5, 5, 10].find((s) => s * mag >= raw) * mag;
      const top = Math.ceil(peak / step - 1e-9) * step;
      if (multi) html += `<div class="legend">${series.map((t) => `<span><i class="dot" style="background:${t.color}"></i>${esc(t.name)}</span>`).join("")}</div>`;
      html += `<div class="muted" style="margin-top:12px">kWh</div><div class="plot">`;
      for (let v = 0; v <= top + step / 2; v += step)
        html += `<div class="grid" style="bottom:${(v / top) * 100}%"><span>${this._f(v, 3)}</span></div>`;
      html += `<div class="cols">${data.map((b, i) => {
        const last = b.parts.reduce((a, v, j) => (v > 0 ? j : a), -1);
        return `<div class="col" tabindex="0" role="img" data-chart="${key}" data-i="${i}" aria-label="${esc(b.label)}: ${this._kwh(b.total)} kWh">${
          b.parts.map((v, j) => (v > 0 ? `<div class="seg ${j === last ? "top" : ""}" style="height:${(v / top) * 100}%;background-color:${series[j].color}"></div>` : "")).join("")}
          ${b.tick ? `<em>${esc(b.tick)}</em>` : ""}</div>`;
      }).join("")}</div><div class="tip" hidden></div></div>`;
    }
    el.innerHTML = html;
  }

  _tip(col) {
    for (const t of this.shadowRoot.querySelectorAll(".tip")) t.hidden = true;
    if (!col) return;
    const tip = col.closest(".plot").querySelector(".tip");
    const { series, rows } = this._data[col.dataset.chart], b = rows[col.dataset.i];
    tip.hidden = false;
    tip.innerHTML = `${esc(b.label)}<b>${this._kwh(b.total)} kWh${b.cost != null ? ` · ${this._money(b.cost)}` : ""}</b>${
      series.length > 1 ? series.map((t, j) => `<div><i class="dot" style="background:${t.color}"></i>${esc(t.name)} ${this._kwh(b.parts[j])}</div>`).join("") : ""}`;
    const width = tip.parentElement.clientWidth;
    const x = col.offsetLeft + col.offsetWidth / 2 - tip.offsetWidth / 2;
    tip.style.left = `${Math.max(0, Math.min(width - tip.offsetWidth, x))}px`;
  }
}

if (!customElements.get("energy-meter-card")) {
  customElements.define("energy-meter-card", EnergyMeterCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "energy-meter-card",
    name: "Energy Meter Card",
    description: "Grid, solar, battery and inverter: live values, cost and history",
  });
  console.info(`energy-meter-card ${VERSION}`);
}
