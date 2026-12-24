/*
 * energy-meter-card - energy cards for Home Assistant: overview, power flow,
 * counters, percentage rings and parameter groups in one file
 *
 * Install with HACS (custom repository, type Dashboard), or see README.md.
 * Everything is set in the visual editor. Pick an EyeBond Local inverter as
 * `device` to fill in all sensors, or choose sensors one by one. A sensor chosen
 * by hand always wins over the automatic one.
 */
const VERSION = "0.4.0";

// Texts are written in English in the code. Other languages are looked up here by
// the English text; a missing text stays English. To add a language, add a block.
const TEXTS = { ru: {
  "Now": "Сейчас",
  "Hide source selection": "Скрыть выбор источника",
  "Source": "Источник",
  "Buttons on the card": "Кнопки на карточке",
  "Charged {x} kWh": "Заряжено {x} кВт·ч",
  "Sent {x} kWh": "Отдано {x} кВт·ч",
  "Chosen sensor": "Выбранный датчик",
  "Load Energy": "Потребление",
  "PV Energy": "Выработка",
  "Grid Import Energy": "Из сети",
  "Grid Export Energy": "В сеть",
  "Battery Charge Energy": "Заряд батареи",
  "Battery Discharge Energy": "Разряд батареи",
  "PV to Home Energy": "От солнца в дом",
  "Battery to Home Energy": "Из батареи в дом",
  "Grid to Home Energy": "Из сети в дом",
  "Day": "День",
  "All": "Всё",
  "Hide period buttons": "Скрыть кнопки периода",
  "Period shown first": "Период при открытии",
  "Earlier": "Раньше",
  "Later": "Позже",
  "Last year": "Прошлый год",
  "Before that {x} kWh": "До этого {x} кВт·ч",
  "Loading": "Загрузка",
  "Title": "Заголовок",
  "Inverter (EyeBond Local)": "Инвертор (EyeBond Local)",
  "Grid power is negative when importing": "Мощность сети отрицательная при потреблении",
  "Home power now": "Мощность дома сейчас",
  "Home energy used (kWh)": "Потребление дома (кВт·ч)",
  "Inverter load (%)": "Нагрузка инвертора (%)",
  "Inverter rated power": "Номинальная мощность инвертора",
  "Solar input 1 power": "Мощность солнечного входа 1",
  "Solar input 2 power": "Мощность солнечного входа 2",
  "Battery level (%)": "Заряд батареи (%)",
  "Battery power": "Мощность батареи",
  "Battery power is negative when charging": "Мощность батареи отрицательная при заряде",
  "Battery voltage": "Напряжение батареи",
  "Battery current": "Ток батареи",
  "Energy into the battery (kWh)": "Энергия в батарею (кВт·ч)",
  "Energy out of the battery (kWh)": "Энергия из батареи (кВт·ч)",
  "Usable battery capacity, for time left": "Полезная ёмкость батареи, для расчёта времени",
  "Operating mode": "Режим работы",
  "Inverter temperature": "Температура инвертора",
  "DC converter temperature": "Температура DC-преобразователя",
  "Output voltage": "Выходное напряжение",
  "Active faults": "Активные ошибки",
  "Active warnings": "Активные предупреждения",
  "Hide solar section": "Скрыть раздел «Солнце»",
  "Hide battery section": "Скрыть раздел «Батарея»",
  "Hide inverter section": "Скрыть раздел «Инвертор»",
  "Grid meter energy, total or tariff 1 (kWh)": "Счётчик сети, общий или тариф 1 (кВт·ч)",
  "Energy, tariff 2 (kWh)": "Энергия, тариф 2 (кВт·ч)",
  "Energy, tariff 3 (kWh)": "Энергия, тариф 3 (кВт·ч)",
  "Price per kWh, tariff 1 (number or entity id)": "Цена за кВт·ч, тариф 1 (число или ID объекта)",
  "Price per kWh, tariff 2 (number or entity id)": "Цена за кВт·ч, тариф 2 (число или ID объекта)",
  "Price per kWh, tariff 3 (number or entity id)": "Цена за кВт·ч, тариф 3 (число или ID объекта)",
  "Name of tariff 1": "Название тарифа 1",
  "Name of tariff 2": "Название тарифа 2",
  "Name of tariff 3": "Название тарифа 3",
  "Currency code (empty = Home Assistant setting)": "Код валюты (пусто = из настроек Home Assistant)",
  "Power limit, for the load bar": "Предел мощности, для шкалы нагрузки",
  "Grid power now": "Мощность сети сейчас",
  "Solar section title": "Заголовок раздела «Солнце»",
  "Solar energy produced (kWh)": "Выработка солнца (кВт·ч)",
  "Solar power now": "Мощность солнца сейчас",
  "Solar system size, for the output bar": "Мощность солнечной станции, для шкалы",
  "Energy sent to the grid (kWh)": "Отдача в сеть (кВт·ч)",
  "Price paid to you per kWh (number or entity id)": "Цена продажи за кВт·ч (число или ID объекта)",
  "Period shown first in charts": "Период графиков по умолчанию",
  "Hide charts": "Скрыть графики",
  "Hide month forecast": "Скрыть прогноз на месяц",
  "Hide meter readings": "Скрыть показания счётчика",
  "Voltage": "Напряжение",
  "Current": "Ток",
  "Power": "Мощность",
  "Power factor": "Коэффициент мощности",
  "Frequency": "Частота",
  "{x}, phase {p}": "{x}, фаза {p}",
  "Type a number, for example 6.5, or a sensor such as sensor.price": "Введите число, например 6.5, или датчик, например sensor.price",
  "Fills in all sensors of the inverter. Sensors you choose below replace the automatic ones.": "Подставляет все датчики инвертора. Датчики, выбранные ниже, заменяют автоматические.",
  "Energy taken from the grid. A total or a counter that restarts every day.": "Энергия, взятая из сети. Общий счётчик или счётчик, который сбрасывается каждый день.",
  "Positive when importing, negative when exporting.": "Плюс при потреблении, минус при отдаче.",
  "Positive when charging, negative when discharging.": "Плюс при заряде, минус при разряде.",
  "A total or a counter that restarts every day.": "Общий счётчик или счётчик, который сбрасывается каждый день.",
  "Needed for self-used solar, solar share and export income.": "Нужен для расчёта своего потребления, доли солнца и дохода от продажи.",
  "For example RUB, EUR or USD.": "Например, RUB, EUR или USD.",
  "Today": "Сегодня",
  "30 days": "30 дней",
  "12 months": "12 месяцев",
  "Over the limit: ": "Выше предела: ",
  "{a}% of {b} kW": "{a}% от {b} кВт",
  "No history for {x}. The sensor needs state_class total_increasing (or total) and unit kWh.": "Нет истории для {x}. Датчику нужен state_class total_increasing (или total) и единица kWh.",
  "Home energy": "Энергия дома",
  "Electricity": "Электричество",
  "Grid meter": "Счётчик сети",
  "Home": "Дом",
  "Solar": "Солнце",
  "Battery": "Батарея",
  "Inverter": "Инвертор",
  "Prices and tariffs": "Цены и тарифы",
  "Voltage, current and power limit": "Напряжение, ток и предел мощности",
  "Three phases": "Три фазы",
  "Display": "Вид",
  "Month": "Месяц",
  "Year": "Год",
  "Used, kWh": "Потребление, кВт·ч",
  "From grid, kWh": "Из сети, кВт·ч",
  "Without grid": "Без сети",
  "Idle": "Простой",
  "Charging": "Заряд",
  "Discharging": "Разряд",
  "Full in about {x} at this rate": "До полного заряда около {x} при такой мощности",
  "Empty in about {x} at this rate": "До разряда около {x} при такой мощности",
  "more than 2 days": "более 2 дней",
  "{h} h {m} min": "{h} ч {m} мин",
  "Charged, kWh": "Заряжено, кВт·ч",
  "Discharged, kWh": "Разряжено, кВт·ч",
  "Energy": "Энергия",
  "Load": "Нагрузка",
  "Temperature": "Температура",
  "DC converter": "DC-преобразователь",
  "Not connected": "Нет связи",
  "Mode: {x}": "Режим: {x}",
  "Home uses now": "Дом потребляет сейчас",
  "Producing": "Вырабатывает",
  "Grid": "Сеть",
  "Importing": "Потребление",
  "Exporting": "Отдача",
  "Grid voltage": "Напряжение сети",
  "Grid frequency": "Частота сети",
  "Phase": "Фаза",
  "Choose your inverter or an energy sensor (kWh) in the card settings.": "Выберите инвертор или датчик энергии (кВт·ч) в настройках карточки.",
  "Meter": "Счётчик",
  "Reading": "Показания",
  "This month": "Этот месяц",
  "Cost": "Стоимость",
  "Total": "Всего",
  "Could not load history: {x}": "Не удалось загрузить историю: {x}",
  "Grid today": "Сеть сегодня",
  "Yesterday {x}": "Вчера {x}",
  "Last month {x}": "Прошлый месяц {x}",
  "Month forecast": "Прогноз на месяц",
  "At the current pace": "При текущем расходе",
  "Ready after 3 days": "Появится через 3 дня",
  "This year": "Этот год",
  "Since {x}": "С {x}",
  "Could not refresh history: {x}": "Не удалось обновить историю: {x}",
  "Input 1": "Вход 1",
  "Input 2": "Вход 2",
  "Produced today": "Выработано сегодня",
  "Balance": "Баланс",
  "Used or stored, kWh": "Дом и батарея, кВт·ч",
  "Self-used, kWh": "Своё потребление, кВт·ч",
  "Sent to grid, kWh": "Отдано в сеть, кВт·ч",
  "Solar share of use": "Доля солнца",
  "Saved": "Экономия",
  "Export income": "Доход от продажи",
  "No grid energy recorded for this period yet.": "За этот период нет данных об энергии из сети.",
  "No consumption recorded for this period yet.": "За этот период нет данных о потреблении.",
  "Used or stored": "Дом и батарея",
  "Self-used": "Своё потребление",
  "Sent to grid": "Отдано в сеть",
  "Produced": "Выработано",
  "No solar energy recorded for this period yet.": "За этот период нет данных о выработке.",
  "Table": "Таблица",
  "Period": "Период",
  "All time": "За всё время",
  "What to show": "Что показывать",
  "Or choose any sensor": "Или выберите любой датчик",
  "Icon": "Значок",
  "Add to the total (kWh)": "Прибавить к общему (кВт·ч)",
  "Hide small chart": "Скрыть мини-график",
  "Turn off moving dots": "Отключить движение точек",
  "Values under the diagram": "Значения под схемой",
  "Value at 0%": "Значение при 0%",
  "Value at 100%": "Значение при 100%",
  "Warn below (%)": "Предупреждать ниже (%)",
  "Warn above (%)": "Предупреждать выше (%)",
  "Ready-made groups from the inverter": "Готовые группы инвертора",
  "Your own groups": "Свои группы",
  "Layout": "Расположение",
  "Price per kWh (number or entity id)": "Цена за кВт·ч (число или ID объекта)",
  "The card finds the sensors by itself.": "Карточка сама найдёт датчики.",
  "Replaces the choice above.": "Заменяет выбор выше.",
  "Use it to match the number on your real meter.": "Чтобы число совпало с вашим счётчиком.",
  "Shows the cost. Type a number, for example 6.5, or a sensor such as sensor.price": "Показывает стоимость. Введите число, например 6.5, или датчик, например sensor.price",
  "Pick any sensors, in the order you want.": "Выберите любые датчики в нужном порядке.",
  "Yesterday": "Вчера",
  "Last month": "Прошлый месяц",
  "Choose your inverter or a sensor in the card settings.": "Выберите инвертор или датчик в настройках карточки.",
  "Power flow": "Потоки энергии",
  "Sensors": "Датчики",
  "{x} kWh today": "{x} кВт·ч сегодня",
  "No data": "Нет данных",
  "Warnings: {x}": "Предупреждения: {x}",
  "Home use": "Дом",
  "From the grid": "Из сети",
  "Solar produced": "Солнце",
  "Sent to the grid": "В сеть",
  "Into the battery": "В батарею",
  "Out of the battery": "Из батареи",
  "Cost and total": "Стоимость и общий итог",
  "Chart": "График",
  "Battery level": "Заряд батареи",
  "Inverter load": "Нагрузка",
  "Covered without the grid": "Доля без сети",
  "Solar used at home": "Солнце для дома",
  "Energy sources": "Источники",
  "Scale and warnings": "Шкала и предупреждения",
  "Low": "Мало",
  "High": "Много",
  "Energy today": "Энергия сегодня",
  "Parameters": "Параметры",
  "List": "Список",
  "Tiles": "Плитки",
  "Tabs, one group at a time": "Вкладки, по одной группе",
  "Group name": "Название группы",
  "Group": "Группа",
  "Choose an inverter and ready-made groups, or add your own groups in the card settings.": "Выберите инвертор и готовые группы или добавьте свои группы в настройках карточки.",
  "Energy Meter Card": "Энергия: всё в одной карточке",
  "Everything in one card: grid, solar, battery, inverter, cost and history": "Сеть, солнце, батарея, инвертор, стоимость и история",
  "Energy Flow Card": "Энергия: потоки",
  "Live power between solar, battery, grid and home": "Мощность между солнцем, батареей, сетью и домом",
  "Energy Counter Card": "Энергия: счётчик",
  "One energy counter for a day, month, year or all time": "Один счётчик за день, месяц, год или всё время",
  "Energy Percent Card": "Энергия: проценты",
  "Battery, load or solar share as a percentage ring": "Батарея, нагрузка или доля солнца в процентах",
  "Energy Group Card": "Энергия: группы параметров",
  "Your parameters, grouped the way you like": "Ваши параметры, сгруппированные как удобно",
  "kWh": "кВт·ч",
  "Wh": "Вт·ч",
  "MWh": "МВт·ч",
  "kW": "кВт",
  "W": "Вт",
  "V": "В",
  "A": "А",
  "Hz": "Гц",
  "VA": "ВА",
  "Power On": "Включение",
  "Standby": "Ожидание",
  "Mains": "От сети",
  "Off-Grid": "Автономный",
  "Bypass": "Байпас",
  "Fault": "Ошибка",
  "Operating Mode": "Режим работы",
  "System Status": "Состояние системы",
  "Site Mode": "Режим объекта",
  "Power Flow": "Потоки энергии",
  "Protection Status": "Состояние защиты",
  "Alarm Context": "Сигналы тревоги",
  "Battery Connection": "Подключение батареи",
  "Active Fault Count": "Активные ошибки",
  "Active Warning Count": "Активные предупреждения",
  "Warning Details": "Подробности предупреждений",
  "Rated Power": "Номинальная мощность",
  "Grid Voltage": "Напряжение сети",
  "Grid Frequency": "Частота сети",
  "Grid Power": "Мощность сети",
  "Inverter Voltage": "Напряжение инвертора",
  "Inverter Current": "Ток инвертора",
  "Inverter Frequency": "Частота инвертора",
  "Inverter Power": "Мощность инвертора",
  "Inverter Charging Power": "Мощность заряда от сети",
  "Output Voltage": "Выходное напряжение",
  "Output Current": "Выходной ток",
  "Output Frequency": "Выходная частота",
  "Load Power": "Мощность нагрузки",
  "Output Apparent Power": "Полная выходная мощность",
  "Load Percent": "Нагрузка",
  "Battery Voltage": "Напряжение батареи",
  "Battery Percent": "Заряд батареи",
  "Battery Current": "Ток батареи",
  "Battery Power": "Мощность батареи",
  "Battery Average Current": "Средний ток батареи",
  "Battery Average Power": "Средняя мощность батареи",
  "Charge Average Current": "Средний ток заряда",
  "PV Voltage": "Напряжение панелей",
  "PV Current": "Ток панелей",
  "PV Power": "Мощность панелей",
  "PV1 Power": "Мощность входа 1",
  "PV1 Voltage": "Напряжение входа 1",
  "PV1 Current": "Ток входа 1",
  "PV2 Power": "Мощность входа 2",
  "PV2 Voltage": "Напряжение входа 2",
  "PV2 Current": "Ток входа 2",
  "PV Charging Power": "Мощность заряда от солнца",
  "PV Charging Current": "Ток заряда от солнца",
  "DCDC Temperature": "Температура DC-преобразователя",
  "Inverter Temperature": "Температура инвертора",
  "Load Energy Today": "Потребление сегодня",
  "PV Energy Today": "Выработка сегодня",
  "Grid Import Energy Today": "Из сети сегодня",
  "Grid Export Energy Today": "В сеть сегодня",
  "Battery Charge Energy Today": "Заряд сегодня",
  "Battery Discharge Energy Today": "Разряд сегодня",
  "PV to Home Energy Today": "От солнца в дом сегодня",
  "Battery to Home Energy Today": "Из батареи в дом сегодня",
  "Grid to Home Energy Today": "Из сети в дом сегодня"
} };

let LANG = document.documentElement.lang || "en";
function tr(text, values) {
  let out = TEXTS[LANG.toLowerCase().split("-")[0]]?.[text] ?? text;
  for (const k in values) out = out.split(`{${k}}`).join(values[k]);
  return out;
}

const TARIFFS = [
  { energy: "energy", price: "price", name: "name_1", fallback: "T1" },
  { energy: "energy_2", price: "price_2", name: "name_2", fallback: "T2" },
  { energy: "energy_3", price: "price_3", name: "name_3", fallback: "T3" },
];
const PHASES = ["a", "b", "c"];
const HOUR = 3600e3;

// Card option -> names of the sensor in the EyeBond Local integration. The first
// ones are its internal keys (unique id), the others are entity id endings.
const daily = (n) => [`estimated_${n}_energy_daily`, `estimated_${n}_energy_today`];
const EYEBOND = {
  energy: daily("grid_import"),
  export_energy: daily("grid_export"),
  power: ["grid_power"],
  voltage: ["grid_voltage"],
  frequency: ["grid_frequency"],
  load_power: ["output_power", "load_power"],
  load_energy: daily("load"),
  load_percent: ["load_percent"],
  rated_power: ["rated_power"],
  solar_power: ["pv_power"],
  solar_energy: daily("pv"),
  pv1_power: ["pv1_power"],
  pv2_power: ["pv2_power"],
  battery_level: ["battery_percent"],
  battery_power: ["battery_power", "battery_average_power"],
  battery_voltage: ["battery_voltage"],
  battery_current: ["battery_current", "battery_average_current"],
  battery_charge_energy: daily("battery_charge"),
  battery_discharge_energy: daily("battery_discharge"),
  solar_to_home: daily("pv_to_home"),
  battery_to_home: daily("battery_to_home"),
  grid_to_home: daily("grid_to_home"),
  inverter_mode: ["operating_mode"],
  inverter_temperature: ["inverter_temperature"],
  dcdc_temperature: ["dcdc_temperature"],
  output_voltage: ["output_voltage"],
  fault_count: ["fault_count", "active_fault_count"],
  warning_count: ["warning_count", "active_warning_count"],
};

// The entity registry holds each sensor's unique id ("<entry id>_<key>"), which
// does not change when the sensor is renamed. It is read once and shared.
const registry = { entities: null, byDevice: null, loading: null };

function loadRegistry(hass) {
  if (registry.entities === hass.entities) return registry.loading || Promise.resolve();
  registry.entities = hass.entities;
  registry.loading = hass.callWS({ type: "config/entity_registry/list" }).then((list) => {
    registry.byDevice = {};
    for (const e of list) {
      if (e.platform !== "eybond_local" || e.disabled_by || !e.device_id) continue;
      const key = e.unique_id.startsWith(`${e.config_entry_id}_`) ? e.unique_id.slice(e.config_entry_id.length + 1) : e.unique_id;
      (registry.byDevice[e.device_id] ||= {})[key] = e.entity_id;
    }
  }).catch(() => {});
  return registry.loading;
}

// Returns a function that finds the inverter's sensor for a list of names.
function finder(hass, device) {
  const known = registry.byDevice?.[device] || {};
  const own = Object.values(hass?.entities || {})
    .filter((e) => e.platform === "eybond_local" && e.device_id === device && hass.states[e.entity_id])
    .map((e) => e.entity_id).sort((x, y) => x.length - y.length);
  return (names) => {
    for (const n of names) if (known[n] && hass.states[known[n]]) return known[n];
    for (const n of names) {
      const re = new RegExp(`[._]${n}(_\\d+)?$`), id = own.find((x) => re.test(x));
      if (id) return id;
    }
    return undefined;
  };
}

function findInverter(hass) {
  return Object.values(hass?.entities || {}).find((e) => e.platform === "eybond_local" && /[._](pv_power|battery_percent|operating_mode)(_\d+)?$/.test(e.entity_id))?.device_id;
}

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
  hide_period: "Hide period buttons",
  hide_source: "Hide source selection",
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
const PHASE_LABELS = {};
for (const p of PHASES)
  for (const [k, n] of [["power", "Power"], ["voltage", "Voltage"], ["current", "Current"]])
    PHASE_LABELS[`${k}_${p}`] = [n, p.toUpperCase()];

const label = (name) => (PHASE_LABELS[name]
  ? tr("{x}, phase {p}", { x: tr(PHASE_LABELS[name][0]), p: PHASE_LABELS[name][1] }) : tr(LABELS[name]));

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
const number = (name, unit) => ({ name, selector: { number: { min: 0, step: 0.1, mode: "box", unit_of_measurement: tr(unit) } } });
const flag = (name) => ({ name, selector: { boolean: {} } });
const RANGES = { hour: "Today", day: "30 days", month: "12 months" };

const sensor = (name, device_class) => ({
  name,
  selector: { entity: { filter: { domain: "sensor", device_class } } },
});
const any = (name) => ({ name, selector: { entity: { filter: { domain: "sensor" } } } });
const text = (name) => ({ name, selector: { text: {} } });

const BASE_CSS = `
:host { --s1:#5579b8; --s2:#c68a12; --s3:#2f9e78; --sun:var(--s2); --sent:var(--s1); --bat:var(--s3); --grid:var(--s1); --warn:var(--error-color,#db4437);
  --ink:var(--primary-text-color,#191919); --ink2:var(--secondary-text-color,#666);
  --line:var(--divider-color,#e0e0e0); --surface:var(--ha-card-background,var(--card-background-color,#fff)); }
:host([dark]) { --s1:#6489c9; --s2:#c48c2c; --s3:#35a183; }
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
[data-off] { display:none !important; }
.tabs { display:flex; flex-wrap:wrap; gap:4px; }
#view .tabs { margin-bottom:12px; }
.one .solar,.one .part,.solar.only { margin-top:0; padding-top:0; border-top:0; }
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

class EnergyBase extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._run = 0;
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
      const find = finder(hass, raw.device);
      for (const [key, names] of Object.entries(EYEBOND)) {
        const id = find(names);
        if (id) found[key] = id;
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
    this._watch = this._watched(config);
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
    if (hass.language) LANG = hass.language;
    this.toggleAttribute("dark", !!hass.themes?.darkMode);
    if (!this._raw) return;
    // Sensors can appear after the card loads, so look again when the list changes.
    if (this._raw.device && (!old || old.entities !== hass.entities || this._missing)) {
      loadRegistry(hass).then(() => this._refind());
      const next = this._resolve();
      this._missing = !next.solar_power && !next.load_power;
      if (JSON.stringify(next) !== JSON.stringify(this._config)) { this._apply(next); return; }
    }
    if (!old) {
      this._renderAll();
      this._load();
    } else if (old.language !== hass.language) {
      this._renderAll();
    } else if (this._watch.some((id) => old.states[id] !== hass.states[id])) {
      this._renderStates();
    }
  }

  _refind() {
    const next = this._resolve();
    if (JSON.stringify(next) !== JSON.stringify(this._config)) this._apply(next);
  }

  connectedCallback() {
    clearInterval(this._timer);
    this._timer = setInterval(() => this._load(), REFRESH);
    if (this._hass && this._config && this._stats) this._load();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
  }

  _watched(config) {
    return [...new Set(Object.values(config).filter((v) => typeof v === "string" && v.includes(".")))];
  }

  // ---------- data ----------

  async _load() {
    const ids = [...new Set(this._statIds().filter(Boolean))];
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
        get("month", this._allTime ? new Date(2015, 0, 1) : new Date(y, m - 11, 1)),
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
    this._renderHistory();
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
    return Math.abs(w) >= 1000 ? [this._f(w / 1000, 2), tr("kW")] : [this._f(w, 0), tr("W")];
  }

  _date(t, opts) { return new Intl.DateTimeFormat(this._lang, opts).format(t); }

  _cell(id, digits) {
    const n = this._num(id);
    return n ? `${this._f(n.v, digits)} ${esc(tr(n.unit))}` : "–";
  }

  // Watts into the battery: positive when charging.
  _batteryWatts() {
    const w = this._watts(this._config.battery_power);
    return w == null ? null : this._config.battery_invert ? -w : w;
  }

  _values(list) {
    return `<div class="values">${list.map(([k, n, d]) =>
      `<div data-entity="${esc(this._config[k])}"><span class="muted">${n}</span><b>${this._cell(this._config[k], d)}</b></div>`).join("")}</div>`;
  }

  _bar(watts, limit, cls, overText) {
    const max = Number(limit) * 1000;
    if (!(max > 0) || watts == null) return "";
    const pct = (watts / max) * 100;
    return `<div class="load ${cls}${overText && pct > 100 ? " over" : ""}"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>
      <div class="muted">${overText && pct > 100 ? overText : ""}${tr("{a}% of {b} kW", { a: this._f(pct, 0), b: this._f(max / 1000) })}</div>`;
  }

  _noHistory(ids) {
    const empty = ids.filter((id) => !this._stats[id]?.month.length);
    return empty.length
      ? `<div class="note">${tr("No history for {x}. The sensor needs state_class total_increasing (or total) and unit kWh.", { x: empty.map(esc).join(", ") })}</div>` : "";
  }

  // Cards override these: which sensors need history, and what to draw when.
  _statIds() { return []; }
  _renderAll() { this._render(); }
  _renderStates() { this._render(); }
  _renderHistory() { this._render(); }
  _render() {}

  _build() {
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${CARD_CSS}</style><ha-card><div id="root"></div></ha-card>`;
    this._el = (id) => this.shadowRoot.getElementById(id);
    this.shadowRoot.querySelector("ha-card").addEventListener("click", (e) => {
      const tab = e.target.closest("[data-tab]");
      if (tab) {
        this._tab = Number(tab.dataset.tab);
        this._renderAll();
        this.shadowRoot.querySelector(`[data-tab="${this._tab}"]`)?.focus();
        return;
      }
      const btn = e.target.closest("button");
      if (btn) this._press(btn);
      else if (!e.target.closest("select")) this._moreInfo(e);
    });
    this.shadowRoot.querySelector("ha-card").addEventListener("change", (e) => {
      if (e.target.matches("select")) this._pickSource(e.target.value);
    });
  }

  _press() {}
  _pickSource() {}

  _moreInfo(e) {
    const entityId = e.target.closest("[data-entity]")?.dataset.entity;
    if (entityId)
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
}

class EnergyMeterCard extends EnergyBase {
  _statIds() {
    const c = this._config;
    return [...this._tariffs.map((t) => t.id), c.solar_energy, c.export_energy, c.load_energy, c.battery_charge_energy, c.battery_discharge_energy];
  }

  // Shows all sections, or only the one picked with the buttons on top.
  _renderView() {
    const c = this._config, parts = {
      home: [tr(c.load_power || c.load_energy ? "Home" : "Grid"), !this._solarOnly && (this._tariffs.length || c.power || c.load_power), ["live", "totals", "chart-use"]],
      solar: [tr("Solar"), c.solar_power || c.solar_energy, ["solar-part"]],
      battery: [tr("Battery"), c.battery_level || c.battery_power, ["battery"]],
      inverter: [tr("Inverter"), !c.hide_inverter && (c.inverter_mode || c.load_percent), ["inverter"]],
    };
    const list = Object.entries(parts).filter(([, p]) => p[1]), choose = !c.hide_source && list.length > 1;
    const view = choose && parts[this._view]?.[1] ? this._view : "all";
    this._el("view").innerHTML = choose ? `<div class="tabs">${[["all", [tr("All")]], ...list].map(([k, p]) =>
      `<button data-view="${k}" aria-pressed="${k === view}">${p[0]}</button>`).join("")}</div>` : "";
    this.shadowRoot.querySelector("ha-card").classList.toggle("one", view !== "all");
    for (const [k, p] of Object.entries(parts))
      for (const id of p[2]) this._el(id).toggleAttribute("data-off", view !== "all" && view !== k);
  }

  _renderStates() {
    this._renderLive();
    this._renderTotals();
    this._renderSolar();
    this._renderBattery();
    this._renderInverter();
  }

  _renderHistory() {
    this._renderTotals();
    this._renderSolar();
    this._renderBattery();
    this._renderCharts();
  }

  static getStubConfig(hass) {
    const inverter = findInverter(hass);
    if (inverter) return { title: "Home energy", device: inverter };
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
        group(tr("Grid meter"), "mdi:transmission-tower", [
          sensor("energy", "energy"), sensor("power", "power"), flag("grid_invert"),
        ], "grid"),
        group(tr("Home"), "mdi:home-lightning-bolt", [
          sensor("load_power", "power"), sensor("load_energy", "energy"),
        ], "home"),
        group(tr("Solar"), "mdi:solar-power", [
          sensor("solar_energy", "energy"), sensor("solar_power", "power"),
          number("solar_max_power", "kW"),
          sensor("pv1_power", "power"), sensor("pv2_power", "power"),
          sensor("export_energy", "energy"), text("export_price"), text("solar_title"),
        ], "solar"),
        group(tr("Battery"), "mdi:battery", [
          sensor("battery_level", "battery"), sensor("battery_power", "power"), flag("battery_invert"),
          sensor("battery_voltage", "voltage"), sensor("battery_current", "current"),
          sensor("battery_charge_energy", "energy"), sensor("battery_discharge_energy", "energy"),
          number("battery_capacity", "kWh"),
        ], "battery"),
        group(tr("Inverter"), "mdi:power-plug", [
          any("inverter_mode"), any("load_percent"), sensor("rated_power", "power"),
          sensor("output_voltage", "voltage"), sensor("inverter_temperature", "temperature"),
          sensor("dcdc_temperature", "temperature"), any("fault_count"), any("warning_count"),
        ], "inverter"),
        group(tr("Prices and tariffs"), "mdi:cash", [
          text("price"), text("name_1"),
          sensor("energy_2", "energy"), text("price_2"), text("name_2"),
          sensor("energy_3", "energy"), text("price_3"), text("name_3"),
          text("currency"),
        ], "tariffs"),
        group(tr("Voltage, current and power limit"), "mdi:sine-wave", [
          sensor("voltage", "voltage"), sensor("current", "current"),
          sensor("power_factor", "power_factor"), sensor("frequency", "frequency"),
          number("max_power", "kW"),
        ], "line"),
        group(tr("Three phases"), "mdi:transmission-tower", PHASES.flatMap((p) =>
          ["power", "voltage", "current"].map((k) => sensor(`${k}_${p}`, k))), "phases"),
        group(tr("Display"), "mdi:eye", [
          { name: "default_range", selector: { select: { mode: "dropdown",
            options: Object.entries(RANGES).map(([value, label]) => ({ value, label: tr(label) })) } } },
          flag("hide_source"), flag("hide_period"),
          flag("hide_solar"), flag("hide_battery"), flag("hide_inverter"),
          flag("hide_chart"), flag("hide_forecast"), flag("hide_readings"),
        ], "display"),
      ],
      computeLabel: (s) => label(s.name),
      computeHelper: (s) => tr(HELP[s.name]),
    };
  }

  getCardSize() { return this._config?.solar_energy || this._raw?.device ? 20 : 9; }

  getGridOptions() { return { columns: 12, min_columns: 6 }; }

  // ---------- rendering ----------

  _build() {
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}</style><ha-card>
      <div id="view"></div><div id="live"></div><div id="totals"></div><div id="chart-use"></div>
      <div class="solar" id="solar-part"><div id="solar"></div><div id="chart-solar"></div></div>
      <div id="battery"></div><div id="inverter"></div></ha-card>`;
    const root = this.shadowRoot.querySelector("ha-card");
    this._el = (id) => this.shadowRoot.getElementById(id);
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (btn?.dataset.view) {
        this._view = btn.dataset.view;
        this._renderView();
        this._el("view").querySelector(`[data-view="${this._view}"]`)?.focus();
        return;
      }
      if (btn) {
        const { chart, range } = btn.dataset, ui = this._ui[chart];
        if (range) ui.range = range; else ui.table = !ui.table;
        this._renderCharts();
        this._el(`chart-${chart}`).querySelector(range ? `[data-range=${range}]` : "[data-table]")?.focus();
        return;
      }
      this._moreInfo(e);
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
    this._renderView();
  }

  get _solarOnly() {
    const c = this._config;
    return !!(c.solar_energy || c.solar_power) && !this._tariffs.length && !c.power && !c.load_power && !c.load_energy;
  }

  _periods() {
    const n = new Date(), [y, m, d] = [n.getFullYear(), n.getMonth(), n.getDate()];
    return [["hour", new Date(y, m, d)], ["day", new Date(y, m, 1)], ["month", new Date(y, 0, 1)]];
  }

  _periodTable(title, rows) {
    return `<table><tr><th>${title}</th><th>${tr("Today")}</th><th>${tr("Month")}</th><th>${tr("Year")}</th></tr>${rows.map(([name, f]) =>
      `<tr><td>${name}</td>${this._periods().map((p) => `<td>${f(...p)}</td>`).join("")}</tr>`).join("")}</table>`;
  }

  _homeTable() {
    const c = this._config;
    if (!c.load_energy || !this._stats) return "";
    const rows = [[tr("Used, kWh"), (...p) => this._kwh(this._sum(c.load_energy, ...p))]];
    if (this._tariffs.length) {
      rows.push([tr("From grid, kWh"), (...p) => this._kwh(this._total(...p).kwh)]);
      rows.push([tr("Without grid"), (...p) => {
        const used = this._sum(c.load_energy, ...p);
        return used > 0 ? `${this._f(Math.max(0, 1 - this._total(...p).kwh / used) * 100, 0)}%` : "–";
      }]);
    }
    return this._periodTable(tr("Home"), rows) + this._noHistory([c.load_energy]);
  }

  _renderBattery() {
    const c = this._config, el = this._el("battery");
    if (!c.battery_level && !c.battery_power) { el.className = ""; el.innerHTML = ""; return; }
    el.className = "part";
    const level = this._num(c.battery_level), w = this._batteryWatts();
    const state = w == null ? "" : Math.abs(w) < 10 ? tr("Idle") : `${w > 0 ? tr("Charging") : tr("Discharging")} ${this._power(Math.abs(w)).join(" ")}`;
    let html = `<div class="head"><span class="title">${tr("Battery")}</span><span class="muted">${state}</span></div>`;
    if (c.battery_level)
      html += `<div class="hero" data-entity="${esc(c.battery_level)}">${level ? this._f(level.v, 0) : "–"} <small>%</small></div>
        <div class="load bat"><i style="width:${level ? Math.max(0, Math.min(100, level.v)) : 0}%"></i></div>`;
    const cap = Number(c.battery_capacity) * 1000;
    if (cap > 0 && level && w != null && Math.abs(w) >= 50) {
      const h = (cap * (w > 0 ? 100 - level.v : level.v)) / 100 / Math.abs(w);
      const text = h >= 48 ? tr("more than 2 days") : tr("{h} h {m} min", { h: Math.floor(h), m: Math.round((h % 1) * 59) });
      html += `<div class="muted">${tr(w > 0 ? "Full in about {x} at this rate" : "Empty in about {x} at this rate", { x: text })}</div>`;
    }
    const values = [["battery_voltage", tr("Voltage"), 1], ["battery_current", tr("Current"), 1]].filter(([k]) => c[k]);
    if (values.length) html += this._values(values);
    if (this._stats) {
      const rows = [["battery_charge_energy", tr("Charged, kWh")], ["battery_discharge_energy", tr("Discharged, kWh")]].filter(([k]) => c[k]);
      if (rows.length)
        html += this._periodTable(tr("Energy"), rows.map(([k, n]) => [n, (...p) => this._kwh(this._sum(c[k], ...p))])) + this._noHistory(rows.map(([k]) => c[k]));
    }
    el.innerHTML = html;
  }

  _renderInverter() {
    const c = this._config, el = this._el("inverter");
    const list = [["load_percent", tr("Load"), 0], ["output_voltage", tr("Output voltage"), 1], ["inverter_temperature", tr("Temperature"), 0],
      ["dcdc_temperature", tr("DC converter"), 0]].filter(([k]) => c[k]);
    if (c.hide_inverter || (!list.length && !c.inverter_mode && !c.fault_count && !c.warning_count)) { el.className = ""; el.innerHTML = ""; return; }
    el.className = "part";
    const mode = c.inverter_mode && this._hass.states[c.inverter_mode]?.state;
    const off = !mode || ["unavailable", "unknown"].includes(mode);
    const alerts = [["fault_count", tr("Active faults")], ["warning_count", tr("Active warnings")]].filter(([k]) => this._num(c[k])?.v > 0);
    el.innerHTML = `<div class="head"><span class="title">${tr("Inverter")}</span>${
      c.inverter_mode ? `<span class="muted" data-entity="${esc(c.inverter_mode)}">${off ? tr("Not connected") : tr("Mode: {x}", { x: esc(tr(mode)) })}</span>` : ""}</div>
      ${list.length ? this._values(list) : ""}${alerts.map(([k, n]) =>
        `<div class="note alert" data-entity="${esc(c[k])}">${n}: ${this._f(this._num(c[k]).v, 0)}</div>`).join("")}`;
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
    let html = `<div class="head"><span class="title">${esc(tr(c.title || "Electricity"))}</span></div>`;
    if (c.load_power) {
      const home = this._watts(c.load_power), [v, u] = home == null ? ["–", ""] : this._power(home);
      const rated = this._watts(c.rated_power);
      html += `<div class="muted" style="margin-top:8px">${tr("Home uses now")}</div>
        <div class="hero" style="margin-top:0" data-entity="${esc(c.load_power)}">${v} <small>${u}</small></div>
        ${this._bar(home, c.max_power || (rated ? rated / 1000 : 0), "", tr("Over the limit: "))}`;
      const flow = (id, w, name, plus, minus) => id ? `<div data-entity="${esc(id)}"><span class="muted">${name}</span>
        <b>${w == null ? "–" : this._power(Math.abs(w)).join(" ")}</b><div class="muted">${w == null ? "" : Math.abs(w) < 10 ? tr("Idle") : w > 0 ? plus : minus}</div></div>` : "";
      html += `<div class="values">${flow(c.solar_power, this._watts(c.solar_power), tr("Solar"), tr("Producing"), tr("Idle"))}
        ${flow(c.battery_power, this._batteryWatts(), tr("Battery"), tr("Charging"), tr("Discharging"))}
        ${flow(c.power, watts, tr("Grid"), tr("Importing"), tr("Exporting"))}</div>`;
    } else if (c.power || PHASES.some((p) => c[`power_${p}`])) {
      const [v, u] = watts == null ? ["–", ""] : this._power(watts);
      html += `<div class="hero" ${c.power ? `data-entity="${esc(c.power)}"` : ""}>${v} <small>${u}</small></div>`;
      html += this._bar(watts, c.max_power, "", tr("Over the limit: "));
    }
    const cell = (id, digits) => this._cell(id, digits);
    const grid = c.load_power ? "Grid " : "";
    const values = [["voltage", grid ? tr("Grid voltage") : tr("Voltage"), 1], ["current", tr("Current"), 2], ["power_factor", tr("Power factor"), 2], ["frequency", grid ? tr("Grid frequency") : tr("Frequency"), 2]]
      .filter(([k]) => c[k]);
    if (values.length)
      html += `<div class="values">${values.map(([k, n, d]) =>
        `<div data-entity="${esc(c[k])}"><span class="muted">${n}</span><b>${cell(c[k], d)}</b></div>`).join("")}</div>`;
    if (phases.length) {
      const cols = [["power", tr("Power")], ["voltage", tr("Voltage")], ["current", tr("Current")]].filter(([k]) => phases.some((p) => c[`${k}_${p}`]));
      html += `<table><tr><th>${tr("Phase")}</th>${cols.map(([, n]) => `<th>${n}</th>`).join("")}</tr>${phases.map((p) =>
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
      el.innerHTML = c.solar_energy || c.solar_power || c.load_power || c.battery_level ? this._homeTable() : `<div class="note">${tr("Choose your inverter or an energy sensor (kWh) in the card settings.")}</div>`;
      return;
    }
    // A counter that restarts every day has no meter reading worth showing.
    const daily = this._tariffs.every((t) => {
      const a = this._hass.states[t.id]?.attributes || {};
      return a.cycle || /[._](today|daily)(_\d+)?$/.test(t.id);
    });
    const readings = (withMonth, from) => this._config.hide_readings || daily ? "" : `<table><tr><th>${tr("Meter")}</th><th>${tr("Reading")}</th>${withMonth ? `<th>${tr("This month")}</th><th>${tr("Cost")}</th>` : ""}</tr>${
      this._tariffs.map((t) => {
        const n = this._num(t.id), p = this._price(t);
        const month = withMonth ? this._sum(t.id, "day", from) : 0;
        const name = this._tariffs.length > 1 ? t.name : this._config.name_1 || tr("Total");
        return `<tr data-entity="${esc(t.id)}"><td>${esc(name)}</td><td>${n ? `${this._f(n.v, 1)} ${esc(tr(n.unit))}` : "–"}</td>${
          withMonth ? `<td>${this._kwh(month)} ${tr("kWh")}</td><td>${p == null ? "–" : this._money(month * p)}</td>` : ""}</tr>`;
      }).join("")}</table>`;
    if (!this._stats) {
      el.innerHTML = readings(false) + (this._error ? `<div class="note">${tr("Could not load history: {x}", { x: esc(this._error) })}</div>` : "");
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
      ${tile(home ? tr("Grid today") : tr("Today"), today, tr("Yesterday {x}", { x: this._kwh(yesterday.kwh) }))}
      ${tile(tr("This month"), month, tr("Last month {x}", { x: this._kwh(last.kwh) }))}
      ${this._config.hide_forecast ? "" : tile(tr("Month forecast"), enough ? { kwh: month.kwh * k, cost: month.cost == null ? null : month.cost * k } : null, enough ? tr("At the current pace") : tr("Ready after 3 days"))}
      ${tile(tr("This year"), year, tr("Since {x}", { x: this._date(new Date(y, 0, 1), { month: "short", day: "numeric" }) }))}
      </div>${readings(true, monthStart)}${
      empty}${
      this._error ? `<div class="note">${tr("Could not refresh history: {x}", { x: esc(this._error) })}</div>` : ""}`;
  }

  _tile(name, kwh, money, sub) {
    return `<div><span class="muted">${name}</span><b>${kwh != null ? `${this._kwh(kwh)} <small>${tr("kWh")}</small>` : "–"}</b>
      ${money != null ? `<div>${this._money(money)}</div>` : ""}<div class="muted">${sub}</div></div>`;
  }

  _renderSolar() {
    const c = this._config, el = this._el("solar");
    el.parentElement.classList.toggle("only", this._solarOnly);
    if (!c.solar_energy && !c.solar_power) { el.innerHTML = ""; el.parentElement.hidden = true; return; }
    el.parentElement.hidden = false;
    let html = `<div class="head"><span class="title">${esc(c.solar_title || tr("Solar"))}</span></div>`;
    if (c.solar_power) {
      const w = this._watts(c.solar_power), [v, u] = w == null ? ["–", ""] : this._power(w);
      html += `<div class="hero" data-entity="${esc(c.solar_power)}">${v} <small>${u}</small></div>${this._bar(w, c.solar_max_power, "sun")}`;
    }
    const inputs = [["pv1_power", tr("Input 1"), 0], ["pv2_power", tr("Input 2"), 0]].filter(([k]) => c[k]);
    if (inputs.length) html += this._values(inputs);
    if (c.solar_energy && !this._stats && this._error && !this._tariffs.length)
      html += `<div class="note">${tr("Could not load history: {x}", { x: esc(this._error) })}</div>`;
    if (c.solar_energy && this._stats) {
      const n = new Date(), [y, m, d] = [n.getFullYear(), n.getMonth(), n.getDate()];
      const today = this._solar("hour", new Date(y, m, d));
      const month = this._solar("day", new Date(y, m, 1));
      const year = this._solar("month", new Date(y, 0, 1));
      const yesterday = this._sum(c.solar_energy, "hour", new Date(y, m, d - 1), new Date(y, m, d));
      const last = this._sum(c.solar_energy, "day", new Date(y, m - 1, 1), new Date(y, m, 1));
      html += `<div class="tiles">${this._tile(tr("Produced today"), today.made, null, tr("Yesterday {x}", { x: this._kwh(yesterday) }))}
        ${this._tile(tr("This month"), month.made, null, tr("Last month {x}", { x: this._kwh(last) }))}
        ${this._tile(tr("This year"), year.made, null, tr("Since {x}", { x: this._date(new Date(y, 0, 1), { month: "short", day: "numeric" }) }))}</div>`;
      if (c.export_energy) {
        const cols = [today, month, year];
        const row = (name, f) => `<tr><td>${name}</td>${cols.map((x) => `<td>${f(x)}</td>`).join("")}</tr>`;
        html += `<table><tr><th>${tr("Balance")}</th><th>${tr("Today")}</th><th>${tr("Month")}</th><th>${tr("Year")}</th></tr>
          ${row(c.battery_level || c.battery_power ? tr("Used or stored, kWh") : tr("Self-used, kWh"), (x) => this._kwh(x.used))}${row(tr("Sent to grid, kWh"), (x) => this._kwh(x.sent))}
          ${this._tariffs.length && !c.load_energy ? row(tr("Solar share of use"), (x) => (x.share == null ? "–" : `${this._f(x.share, 0)}%`)) : ""}
          ${today.saved != null ? row(tr("Saved"), (x) => this._money(x.saved)) : ""}
          ${today.income != null ? row(tr("Export income"), (x) => this._money(x.income)) : ""}</table>`;
      }
      html += this._noHistory([c.solar_energy, c.export_energy].filter(Boolean));
      if (this._error && !this._tariffs.length) html += `<div class="note">${tr("Could not refresh history: {x}", { x: esc(this._error) })}</div>`;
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
    this._renderChart("use", this._tariffs.length > 0, this._tariffs, c.load_energy ? tr("No grid energy recorded for this period yet.") : tr("No consumption recorded for this period yet."),
      (...a) => ({ parts: this._tariffs.map((t) => this._sum(t.id, ...a)), cost: this._total(...a).cost }));
    const both = !!c.export_energy;
    this._renderChart("solar", !!c.solar_energy,
      both ? [{ name: c.battery_level || c.battery_power ? tr("Used or stored") : tr("Self-used"), color: "var(--sun)" }, { name: tr("Sent to grid"), color: "var(--sent)" }] : [{ name: tr("Produced"), color: "var(--sun)" }],
      tr("No solar energy recorded for this period yet."),
      (...a) => { const x = this._solar(...a); return { parts: both ? [x.used, x.sent] : [x.made], cost: null }; });
  }

  _renderChart(key, on, series, emptyText, values) {
    const el = this._el(`chart-${key}`), ui = this._ui[key];
    if (!on || !this._stats || this._config.hide_chart) { el.innerHTML = ""; return; }
    const data = (this._data[key] = { series, rows: this._buckets(ui.range, values) }).rows;
    const peak = Math.max(...data.map((b) => b.total));
    let html = `<div class="bar"><div>${this._config.hide_period ? tr(RANGES[ui.range]) : Object.entries(RANGES).map(([r, n]) =>
      `<button data-chart="${key}" data-range="${r}" aria-pressed="${ui.range === r}">${tr(n)}</button>`).join("")}</div>
      <button data-chart="${key}" data-table aria-pressed="${!!ui.table}">${tr("Table")}</button></div>`;
    const multi = series.length > 1, costs = data.some((b) => b.cost != null);
    if (!(peak > 0)) {
      html += `<div class="note">${emptyText}</div>`;
    } else if (ui.table) {
      html += `<table><tr><th>${tr("Period")}</th>${multi ? series.map((t) => `<th>${esc(t.name)}</th>`).join("") : ""}<th>${tr("kWh")}</th>${costs ? `<th>${tr("Cost")}</th>` : ""}</tr>${
        data.filter((b) => b.total).reverse().map((b) => `<tr><td>${esc(b.label)}</td>${multi ? b.parts.map((v) => `<td>${this._kwh(v)}</td>`).join("") : ""}
          <td>${this._kwh(b.total)}</td>${costs ? `<td>${this._money(b.cost)}</td>` : ""}</tr>`).join("")}</table>`;
    } else {
      const raw = peak / 3, mag = 10 ** Math.floor(Math.log10(raw));
      const step = [1, 2, 2.5, 5, 10].find((s) => s * mag >= raw) * mag;
      const top = Math.ceil(peak / step - 1e-9) * step;
      if (multi) html += `<div class="legend">${series.map((t) => `<span><i class="dot" style="background:${t.color}"></i>${esc(t.name)}</span>`).join("")}</div>`;
      html += `<div class="muted" style="margin-top:12px">${tr("kWh")}</div><div class="plot">`;
      for (let v = 0; v <= top + step / 2; v += step)
        html += `<div class="grid" style="bottom:${(v / top) * 100}%"><span>${this._f(v, 3)}</span></div>`;
      html += `<div class="cols">${data.map((b, i) => {
        const last = b.parts.reduce((a, v, j) => (v > 0 ? j : a), -1);
        return `<div class="col" tabindex="0" role="img" data-chart="${key}" data-i="${i}" aria-label="${esc(b.label)}: ${this._kwh(b.total)} ${tr("kWh")}">${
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
    tip.innerHTML = `${esc(b.label)}<b>${this._kwh(b.total)} ${tr("kWh")}${b.cost != null ? ` · ${this._money(b.cost)}` : ""}</b>${
      series.length > 1 ? series.map((t, j) => `<div><i class="dot" style="background:${t.color}"></i>${esc(t.name)} ${this._kwh(b.parts[j])}</div>`).join("") : ""}`;
    const width = tip.parentElement.clientWidth;
    const x = col.offsetLeft + col.offsetWidth / 2 - tip.offsetWidth / 2;
    tip.style.left = `${Math.max(0, Math.min(width - tip.offsetWidth, x))}px`;
  }
}

// ---------- shared pieces of the smaller cards ----------

const CARD_CSS = `
ha-card { height:100%; box-sizing:border-box; }
ha-icon { --mdc-icon-size:20px; }
.tile { flex:none; display:grid; place-items:center; width:36px; height:36px; border-radius:10px;
  color:var(--c,var(--ink2)); background:color-mix(in srgb,var(--c,var(--ink2)) 14%,transparent); }
.top { display:flex; align-items:center; gap:10px; min-width:0; }
.top .title { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.chip { font-size:12px; padding:3px 8px; border-radius:8px; color:var(--ink2); background:color-mix(in srgb,var(--ink2) 12%,transparent); }
.chip.warn { color:var(--warn); }
.flow { display:grid; grid-template-columns:minmax(120px,auto) minmax(32px,1fr) auto; align-items:center; margin-top:12px; }
.src { display:flex; align-items:center; gap:10px; height:76px; }
.src b,.home b { display:block; font-size:17px; font-weight:500; white-space:nowrap; }
.src .muted { display:block; white-space:nowrap; }
.flow svg.lines { display:block; width:100%; }
.lines path { fill:none; stroke-width:2; vector-effect:non-scaling-stroke; stroke:var(--line); }
.lines path.run { stroke:var(--c); stroke-width:4; stroke-linecap:round; stroke-dasharray:.1 14; animation:run var(--t,3s) linear infinite; }
.lines path.back { animation-direction:reverse; }
.still path.run { animation:none; }
@keyframes run { from { stroke-dashoffset:56.4; } to { stroke-dashoffset:0; } }
@media (prefers-reduced-motion:reduce) { .lines path.run { animation:none; } }
.home { text-align:center; }
.home .ring { width:120px; height:120px; }
.ring { position:relative; display:inline-block; vertical-align:top; }
.ring svg { display:block; width:100%; height:100%; transform:rotate(-90deg); }
.ring circle { fill:none; stroke:var(--line); }
.ring .mid { position:absolute; inset:0; display:grid; place-content:center; justify-items:center; text-align:center; line-height:1.25; }
.big { font-size:28px; line-height:1.2; font-weight:500; white-space:nowrap; }
.big small { font-size:14px; font-weight:400; color:var(--ink2); }
[hidden] { display:none !important; }
.counter .title { white-space:normal; font-size:15px; line-height:1.25; }
.spark { display:flex; align-items:flex-end; gap:2px; height:40px; margin:12px 0 8px; border-bottom:1px solid var(--line); }
.spark i { flex:1; min-width:0; border-radius:2px 2px 0 0; background:var(--c); opacity:.4; }
.spark i.now { opacity:1; }
.pick { display:flex; margin:12px -4px 0; }
.pick button { flex:1 1 auto; font-size:12px; padding:4px; }
.step { display:flex; align-items:center; min-height:32px; margin:4px -8px 0; }
.step span { flex:1; text-align:center; font-size:13px; }
.step button { display:grid; place-items:center; width:36px; height:32px; padding:0; }
.step button:disabled { opacity:.3; cursor:default; }
.counter .big { margin-top:4px; }
.src-pick { position:relative; flex:1; min-width:0; display:flex; align-items:center; }
.src-pick select { appearance:none; -webkit-appearance:none; width:100%; min-height:36px; margin:0; padding:4px 24px 4px 8px; border:0; border-radius:8px;
  font:inherit; font-size:15px; font-weight:500; line-height:1.25; color:var(--ink); background:color-mix(in srgb,var(--ink2) 9%,transparent); cursor:pointer; text-overflow:ellipsis; }
.src-pick option { color:var(--ink); background:var(--surface); }
.src-pick select:focus-visible { outline:2px solid var(--s1); outline-offset:1px; }
.src-pick ha-icon { position:absolute; right:4px; pointer-events:none; color:var(--ink2); --mdc-icon-size:18px; }
.gauge { margin-top:12px; display:flex; flex-direction:column; align-items:center; gap:8px; text-align:center; }
.gauge .ring { width:100%; max-width:148px; aspect-ratio:1; }
.gauge .title { font-size:14px; }
.keys { display:grid; grid-template-columns:auto auto auto; gap:4px 12px; font-size:12px; color:var(--ink2); text-align:left; }
.keys > * { white-space:nowrap; }
@container (max-width:200px) { .top .tile:has(+ .src-pick) { display:none; } .src-pick select { font-size:14px; } .keys { gap:4px 6px; font-size:11px; } .keys .dot { width:8px; height:8px; margin-right:4px; } }
.keys b { color:var(--ink); font-weight:500; text-align:right; }
.group { margin-top:16px; }
.group h3 { display:flex; align-items:center; gap:10px; margin:0 0 4px; font-size:14px; font-weight:500; }
.row { display:flex; align-items:center; gap:12px; min-height:38px; border-top:1px solid var(--line); font-size:14px; }
.row:first-child { border-top:0; }
.row ha-icon { color:var(--ink2); }
.row span { flex:1; min-width:0; }
.row b { font-weight:500; text-align:right; font-variant-numeric:tabular-nums; }
.row meter-bar { flex:none; width:56px; height:5px; border-radius:3px; overflow:hidden; background:var(--line); }
meter-bar i { display:block; height:100%; background:var(--c,var(--bat)); }
.cells { display:grid; grid-template-columns:repeat(auto-fill,minmax(104px,1fr)); gap:8px; margin-top:8px; }
.cells > div { padding:10px; border-radius:10px; background:color-mix(in srgb,var(--ink2) 9%,transparent); min-width:0; }
.cells b { display:block; margin-top:2px; font-size:16px; font-weight:500; overflow-wrap:anywhere; }
.tabs { display:flex; flex-wrap:wrap; gap:4px; margin-top:12px; }
`;

const COLORS = { solar: "var(--sun)", battery: "var(--bat)", grid: "var(--grid)", home: "var(--ink2)", inverter: "var(--ink2)", today: "var(--ink2)" };
const ICONS = { solar: "mdi:solar-power-variant", battery: "mdi:battery", grid: "mdi:transmission-tower", home: "mdi:home-lightning-bolt-outline", inverter: "mdi:sine-wave", today: "mdi:calendar-today" };
const PERIODS = { today: "Today", month: "This month", year: "This year", total: "All time" };
const select = (name, options, multiple) => ({
  name, selector: { select: { mode: multiple ? "list" : "dropdown", ...(multiple ? { multiple: true } : {}),
    options: Object.entries(options).map(([value, label]) => ({ value, label: tr(label) })) } },
});
const DEVICE = { name: "device", selector: { device: { filter: [{ integration: "eybond_local" }] } } };
const section = (title, icon, schema) => ({ type: "expandable", name: title, title: tr(title), icon, flatten: true, schema });
const NEW_LABELS = {
  metric: "What to show", entity: "Or choose any sensor", period: "Period", icon: "Icon", offset: "Add to the total (kWh)",
  hide_chart: "Hide small chart", hide_period: "Hide period buttons", hide_source: "Hide source selection", hide_motion: "Turn off moving dots", params: "Values under the diagram",
  min: "Value at 0%", max: "Value at 100%", low: "Warn below (%)", high: "Warn above (%)",
  presets: "Ready-made groups from the inverter", groups: "Your own groups", view: "Layout", price: "Price per kWh (number or entity id)",
};
const NEW_HELP = {
  device: "The card finds the sensors by itself.", entity: "Replaces the choice above.",
  offset: "Use it to match the number on your real meter.", price: "Shows the cost. Type a number, for example 6.5, or a sensor such as sensor.price",
  params: "Pick any sensors, in the order you want.",
};
const form = (schema) => ({
  schema, computeLabel: (s) => tr(NEW_LABELS[s.name]) || label(s.name), computeHelper: (s) => tr(NEW_HELP[s.name]),
});

// A ring made of parts: [{ share: 0..1, color }].
function ring(parts, width, inside) {
  const r = 50 - width / 2, len = 2 * Math.PI * r;
  const shown = parts.filter((p) => p.share > 0.002), gap = shown.length > 1 ? 1.5 : 0;
  let at = 0;
  return `<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}" stroke-width="${width}"/>${shown.map((p) => {
    const arc = Math.max(0.5, p.share * len - gap), from = at;
    at += p.share * len;
    return `<circle cx="50" cy="50" r="${r}" stroke-width="${width}" style="stroke:${p.color}" stroke-dasharray="${arc} ${len}" stroke-dashoffset="${-from}"/>`;
  }).join("")}</svg><div class="mid">${inside}</div></div>`;
}

class SmallCard extends EnergyBase {
  constructor() {
    super();
    this._allTime = true;
    this._back = 0;
  }

  // Cards list the periods they offer; the first one is the default.
  get _periods() { return ["today", "month", "year", "total"]; }
  get _shown() {
    const p = this._period || this._config.period;
    return this._periods.includes(p) ? p : this._periods[0];
  }

  setConfig(config) {
    // A new default in the settings wins over the choice made on the card.
    if (this._raw?.period !== config?.period) this._period = null;
    if (this._raw?.metric !== config?.metric || this._raw?.entity !== config?.entity) this._source = null;
    this._back = 0;
    super.setConfig(config);
  }

  _press(btn) {
    const { period, move } = btn.dataset;
    if (period) { this._period = period; this._back = 0; }
    if (move) this._back = Math.max(0, this._back + Number(move));
    this._render();
    const again = this.shadowRoot.querySelector(period ? `[data-period="${period}"]` : `[data-move="${move}"]`);
    (again?.disabled ? this.shadowRoot.querySelector(".step button:not(:disabled)") : again)?.focus();
    this._loadPast();
  }

  _pickSource(value) {
    this._source = value;
    this._render();
    if (this._statIds().some((id) => id && !this._stats?.[id])) this._load();
    this._loadPast();
  }

  // Hours and days of earlier periods are loaded only when someone opens them.
  _pastKey() { return `${this._statIds()}|${this._shown}|${+this._range(this._shown, this._back)[1]}`; }
  async _loadPast() {
    const ids = [...new Set(this._statIds().filter(Boolean))], back = this._back;
    if (!back || !ids.length) return;
    const [step, , before] = this._range(this._shown, back), key = this._pastKey();
    if (step === "month" || this._past?.key === key) return;
    const [, end] = this._range(this._shown, back - 1);
    const rows = {};
    let error = null;
    try {
      const res = await this._hass.callWS({
        type: "recorder/statistics_during_period", start_time: before.toISOString(), end_time: end.toISOString(),
        statistic_ids: ids, period: step, types: ["change"], units: { energy: "kWh" },
      });
      for (const id of ids) rows[id] = (res[id] || []).filter((x) => x.change != null).map((x) => ({ t: +new Date(x.start), v: x.change }));
    } catch (e) {
      error = e?.message || String(e);
    }
    // Skip the answer if something else was opened while this one was loading.
    if (key !== this._pastKey()) return;
    this._past = { key, rows, error };
    this._render();
  }

  // The chosen period: its limits, and sum(id) for the energy in it.
  _window() {
    const period = this._shown, back = this._back, range = this._range(period, back), [step, from] = range;
    const end = back ? this._range(period, back - 1)[1] : Infinity;
    const past = back && step !== "month" ? (this._past?.key === this._pastKey() ? this._past : null) : undefined;
    const error = past?.error || (!this._stats && this._error) || null;
    const ready = !!this._stats && past !== null && !past?.error;
    const sum = (id, x = from, y = end) => {
      if (!id || !ready) return null;
      return past ? (past.rows[id] || []).reduce((t, q) => (q.t >= +x && q.t < +y ? t + q.v : t), 0) : this._sum(id, step, x, y);
    };
    const name = !back ? tr(PERIODS[period]) : this._date(from, period === "today" ? { day: "numeric", month: "short", year: "numeric" } : period === "month" ? { month: "long", year: "numeric" } : { year: "numeric" });
    return { period, back, range, step, from, ready, error, sum, name };
  }

  _periodBar(w) {
    if (this._config.hide_period) return "";
    const names = { now: "Now", today: "Day", month: "Month", year: "Year", total: "All" };
    const starts = this._statIds().map((id) => this._stats?.[id]?.month[0]?.t).filter(Boolean), first = Math.min(...starts);
    const move = (n, icon, text, off) => `<button data-move="${n}" aria-label="${tr(text)}" title="${tr(text)}" ${off ? "disabled" : ""}><ha-icon icon="${icon}"></ha-icon></button>`;
    return `<div class="pick">${this._periods.map((k) => `<button data-period="${k}" aria-pressed="${k === w.period}">${tr(names[k])}</button>`).join("")}</div>${
      w.period === "now" ? "" : `<div class="step">${w.period === "total" ? `<span>${w.name}</span>` : `${move(1, "mdi:chevron-left", "Earlier", !starts.length || +w.from <= first)}<span>${esc(w.name)}</span>${move(-1, "mdi:chevron-right", "Later", !w.back)}`}</div>`}`;
  }

  // options: { value: label }. Returns "" when there is nothing to choose.
  _sourcePick(options, current) {
    const list = Object.entries(options);
    if (this._config.hide_source || list.length < 2) return "";
    return `<span class="src-pick"><select aria-label="${tr("Source")}">${list.map(([v, n]) =>
      `<option value="${esc(v)}" ${v === current ? "selected" : ""}>${esc(n)}</option>`).join("")}</select><ha-icon icon="mdi:chevron-down"></ha-icon></span>`;
  }

  // The controls are redrawn only when they change, so an open list stays open.
  _paint(head, body) {
    const el = this._el("root");
    if (!el.querySelector(":scope > #head")) {
      el.innerHTML = `<div id="head"></div><div id="body"></div>`;
      this._headHtml = this._bodyHtml = null;
    }
    if (head !== this._headHtml) this._el("head").innerHTML = this._headHtml = head;
    if (body !== this._bodyHtml) this._el("body").innerHTML = this._bodyHtml = body;
  }

  _tile2(kind, icon) {
    return `<span class="tile" style="--c:${COLORS[kind] || COLORS.home}"><ha-icon icon="${esc(icon || ICONS[kind] || "mdi:counter")}"></ha-icon></span>`;
  }

  // Name without the device name in front of it.
  _name(id, w) {
    const s = this._hass.states[id], full = s?.attributes.friendly_name || id;
    const d = this._hass.devices?.[this._hass.entities?.[id]?.device_id], dev = d?.name_by_user || d?.name;
    const name = dev && full.startsWith(`${dev} `) ? full.slice(dev.length + 1) : full;
    return this._hass.entities?.[id]?.platform === "eybond_local" ? tr(name.replace(/^Estimated (.+) Today$/, w && w.period !== "now" ? "$1" : "$1 Today")) : name;
  }

  _state(id) {
    const s = this._hass.states[id];
    if (!s || ["unknown", "unavailable"].includes(s.state)) return "–";
    const n = this._num(id);
    if (!n || !/^-?[\d.]+(e-?\d+)?$/i.test(s.state)) return esc(tr(this._hass.formatEntityState?.(s) || s.state));
    if (s.attributes.device_class === "power") return this._power(this._watts(id)).join(" ");
    return `${n.unit === "kWh" ? this._kwh(n.v) : this._f(n.v, Math.abs(n.v) >= 1000 ? 0 : 1 + (n.unit === "Hz"))} ${esc(tr(n.unit))}`;
  }

  _isEnergy(id) { return this._hass.states[id]?.attributes.device_class === "energy"; }

  // Energy sensors show the chosen period, everything else its current value.
  _value(id, w) {
    if (!w || w.period === "now" || !this._isEnergy(id)) return this._state(id);
    const v = w.sum(id);
    return v == null ? "–" : `${this._kwh(v)} ${tr("kWh")}`;
  }

  _rows(ids, w) {
    return ids.map((id) => {
      const s = this._hass.states[id], n = this._num(id);
      const icon = s?.attributes.icon || { power: "mdi:flash", energy: "mdi:counter", voltage: "mdi:sine-wave", current: "mdi:current-ac", temperature: "mdi:thermometer", battery: "mdi:battery", frequency: "mdi:pulse" }[s?.attributes.device_class] || "mdi:information-outline";
      return `<div class="row" data-entity="${esc(id)}"><ha-icon icon="${esc(icon)}"></ha-icon><span>${esc(this._name(id, w))}</span>${
        n?.unit === "%" ? `<meter-bar><i style="width:${Math.max(0, Math.min(100, n.v))}%"></i></meter-bar>` : ""}<b>${this._value(id, w)}</b></div>`;
    }).join("");
  }

  // [step, start, start of the period before, bars, start of a bar, current bar, name of the period before]
  _range(period, back = 0) {
    const n = new Date();
    const y = n.getFullYear() - (period === "year" ? back : 0), m = n.getMonth() - (period === "month" ? back : 0), d = n.getDate() - (period === "today" ? back : 0);
    return {
      today: ["hour", new Date(y, m, d), new Date(y, m, d - 1), 24, (i) => new Date(y, m, d, i), n.getHours(), tr("Yesterday")],
      month: ["day", new Date(y, m, 1), new Date(y, m - 1, 1), new Date(y, m + 1, 0).getDate(), (i) => new Date(y, m, 1 + i), n.getDate() - 1, tr("Last month")],
      year: ["month", new Date(y, 0, 1), new Date(y - 1, 0, 1), 12, (i) => new Date(y, i, 1), m, tr("Last year")],
      now: ["hour", new Date(y, m, d), null, 24, (i) => new Date(y, m, d, i), 0, ""],
      total: ["month", new Date(2015, 0, 1), null, 12, (i) => new Date(y, m - 11 + i, 1), 11, ""],
    }[period] || this._range("today");
  }

  _empty() { return `<div class="note">${tr("Choose your inverter or a sensor in the card settings.")}</div>`; }
}

// ---------- power flow ----------

class EnergyFlowCard extends SmallCard {
  static getStubConfig(hass) { return { title: "Power flow", device: findInverter(hass) || "" }; }

  static getConfigForm() {
    return form([
      text("title"), DEVICE,
      { name: "params", selector: { entity: { multiple: true, filter: { domain: "sensor" } } } },
      section(tr("Sensors"), "mdi:tune", [
        sensor("load_power", "power"), sensor("solar_power", "power"), sensor("battery_power", "power"), flag("battery_invert"),
        sensor("battery_level", "battery"), sensor("power", "power"), flag("grid_invert"),
        sensor("load_energy", "energy"), sensor("solar_energy", "energy"),
      ]),
      select("period", { now: "Now", today: "Today", month: "This month", year: "This year" }),
      section(tr("Display"), "mdi:eye", [flag("hide_period"), flag("hide_solar"), flag("hide_battery"), flag("hide_motion")]),
    ]);
  }

  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  _watched(c) { return [...super._watched(c), ...(c.params || [])]; }
  get _periods() { return ["now", "today", "month", "year"]; }
  _statIds() {
    const c = this._config;
    return [c.load_energy, c.solar_energy, c.energy, c.export_energy, c.battery_charge_energy, c.battery_discharge_energy, c.solar_to_home, c.battery_to_home, c.grid_to_home];
  }

  _render() {
    const c = this._config;
    const solar = this._watts(c.solar_power), battery = this._batteryWatts();
    let grid = this._watts(c.power);
    if (grid != null && c.grid_invert) grid = -grid;
    const home = this._watts(c.load_power);
    const today = (id) => id && this._stats ? tr("{x} kWh today", { x: this._kwh(this._sum(id, ...this._range("today").slice(0, 2))) }) : "";
    const word = (w, plus, minus) => (w == null ? tr("No data") : Math.abs(w) < 10 ? tr("Idle") : w > 0 ? plus : minus);
    const level = this._num(c.battery_level);
    // flow: watts towards the home (positive) or away from it (negative)
    const w = this._window(), live = w.period === "now";
    const kwh = (id) => w.sum(id), show = (v) => (v == null ? "–" : `${this._kwh(v)} ${tr("kWh")}`);
    const nodes = !live ? [
      c.solar_energy && { kind: "solar", id: c.solar_energy, name: tr("Solar"), text: show(kwh(c.solar_energy)), flow: kwh(c.solar_energy) || 0, part: kwh(c.solar_to_home), sub: tr("Produced") },
      c.battery_discharge_energy && { kind: "battery", id: c.battery_discharge_energy, name: tr("Out of the battery"), text: show(kwh(c.battery_discharge_energy)), flow: kwh(c.battery_discharge_energy) || 0, part: kwh(c.battery_to_home),
        sub: c.battery_charge_energy && w.ready ? tr("Charged {x} kWh", { x: this._kwh(kwh(c.battery_charge_energy)) }) : "" },
      c.energy && { kind: "grid", id: c.energy, name: tr("From the grid"), text: show(kwh(c.energy)), flow: kwh(c.energy) || 0, part: kwh(c.grid_to_home),
        sub: c.export_energy && w.ready ? tr("Sent {x} kWh", { x: this._kwh(kwh(c.export_energy)) }) : "" },
    ].filter(Boolean) : [
      c.solar_power && { kind: "solar", id: c.solar_power, name: tr("Solar"), w: solar, flow: Math.max(0, solar || 0), sub: today(c.solar_energy) || word(solar, tr("Producing"), tr("Idle")) },
      c.battery_power && { kind: "battery", id: c.battery_power, name: `${tr("Battery")}${level ? ` ${this._f(level.v, 0)}%` : ""}`, w: battery, flow: -(battery || 0), sub: word(battery, tr("Charging"), tr("Discharging")),
        icon: level ? `mdi:battery${level.v >= 95 ? "" : level.v < 10 ? "-outline" : `-${Math.floor(level.v / 10) * 10}`}` : "" },
      c.power && { kind: "grid", id: c.power, name: tr("Grid"), w: grid, flow: grid || 0, sub: word(grid, tr("Importing"), tr("Exporting")) },
    ].filter(Boolean);
    if (!nodes.length && !c.load_power) { this._paint("", live ? this._empty() : this._periodBar(w) + this._empty()); return; }

    // Home is covered by solar first, then the battery, then the grid.
    let left = home || 0;
    const parts = nodes.reduce((t, n) => t + Math.max(0, n.part || 0), 0);
    const shares = nodes.map((n) => {
      if (!live) return { share: parts > 0 ? Math.max(0, n.part || 0) / parts : 0, color: COLORS[n.kind] };
      const part = Math.min(left, Math.max(0, n.flow));
      left -= part;
      return { share: home > 0 ? part / home : 0, color: COLORS[n.kind] };
    });
    const h = 76, H = nodes.length * h;
    const path = (i) => { const y = h * (i + 0.5); return `M0,${y} C55,${y} 45,${H / 2} 100,${H / 2}`; };
    const speed = (w) => Math.max(1.6, 5 - Math.abs(w) / 1200).toFixed(1);
    const mode = this._hass.states[c.inverter_mode]?.state, warn = (this._num(c.fault_count)?.v || 0) + (this._num(c.warning_count)?.v || 0);
    const chip = warn > 0 ? `<span class="chip warn" data-entity="${esc(this._num(c.fault_count)?.v > 0 ? c.fault_count : c.warning_count)}">${tr("Warnings: {x}", { x: warn })}</span>`
      : mode ? `<span class="chip" data-entity="${esc(c.inverter_mode)}">${["unavailable", "unknown"].includes(mode) ? tr("Not connected") : esc(tr(mode))}</span>` : "";
    const used = live ? home : kwh(c.load_energy);
    this._paint(`<div class="top"><span class="title">${esc(tr(c.title || "Power flow"))}</span>${chip}</div>${this._periodBar(w)}`, `
      <div class="flow ${c.hide_motion || !live ? "still" : ""}"><div>${nodes.map((n) => `<div class="src" data-entity="${esc(n.id)}">${this._tile2(n.kind, n.icon)}
        <div><span class="muted">${n.name}</span><b>${n.text || (n.w == null ? "–" : this._power(Math.abs(n.w)).join(" "))}</b><span class="muted">${n.sub}</span></div></div>`).join("")}</div>
      <svg class="lines" height="${H}" viewBox="0 0 100 ${H || 1}" preserveAspectRatio="none" aria-hidden="true">${
        nodes.map((_, i) => `<path d="${path(i)}"/>`).join("")}${
        nodes.map((n, i) => (Math.abs(n.flow) >= (live ? 10 : 0.01) ? `<path class="run ${n.flow < 0 ? "back" : ""}" d="${path(i)}" style="--c:${COLORS[n.kind]};--t:${speed(n.flow)}s"/>` : "")).join("")}</svg>
      <div class="home" data-entity="${esc(live ? c.load_power : c.load_energy)}">${ring(shares, 9, `<ha-icon icon="${ICONS.home}"></ha-icon><b>${live ? (used == null ? "–" : this._power(used).join(" ")) : show(used)}</b><span class="muted">${tr("Home")}</span>`)}
        <div class="muted" style="margin-top:6px">${live ? today(c.load_energy) : ""}</div></div></div>
      ${w.error && !live ? `<div class="note">${tr("Could not load history: {x}", { x: esc(w.error) })}</div>` : ""}
      ${c.params?.length ? `<div style="margin-top:12px">${this._rows(c.params)}</div>` : ""}`);
  }
}

// ---------- counter ----------

const COUNTERS = {
  home: ["load_energy", "Home use", "home"], grid: ["energy", "From the grid", "grid"], solar: ["solar_energy", "Solar produced", "solar"],
  export: ["export_energy", "Sent to the grid", "grid"], charge: ["battery_charge_energy", "Into the battery", "battery"], discharge: ["battery_discharge_energy", "Out of the battery", "battery"],
};

class EnergyCounterCard extends SmallCard {
  static getStubConfig(hass) { return { device: findInverter(hass) || "", metric: "solar", period: "today" }; }

  static getConfigForm() {
    return form([
      DEVICE, select("metric", Object.fromEntries(Object.entries(COUNTERS).map(([k, v]) => [k, v[1]]))),
      sensor("entity", "energy"), select("period", PERIODS), text("title"),
      { name: "icon", selector: { icon: {} } },
      section(tr("Cost and total"), "mdi:cash", [text("price"), text("currency"), { name: "offset", selector: { number: { step: 0.1, mode: "box", unit_of_measurement: tr("kWh") } } }]),
      section(tr("Buttons on the card"), "mdi:gesture-tap-button", [flag("hide_source"), flag("hide_period"), flag("hide_chart")]),
    ]);
  }

  get _metric() {
    const c = this._config, s = this._source;
    if (s && (s === "entity" ? c.entity : COUNTERS[s])) return s;
    return c.entity ? "entity" : COUNTERS[c.metric] ? c.metric : "home";
  }
  get _id() { return this._metric === "entity" ? this._config.entity : this._config[COUNTERS[this._metric][0]]; }
  _statIds() { return [this._id]; }
  getCardSize() { return 4; }

  getGridOptions() { return { columns: 6, min_columns: 4 }; }

  _render() {
    const c = this._config, id = this._id, metric = this._metric, own = metric === "entity";
    const [, label, kind] = own ? [null, null, "home"] : COUNTERS[metric];
    const configured = c.entity ? "entity" : COUNTERS[c.metric] ? c.metric : "home";
    // A title from the settings belongs to the source chosen there.
    const names = {};
    if (c.entity) names.entity = this._name(c.entity);
    for (const [k, v] of Object.entries(COUNTERS)) if (c[v[0]]) names[k] = tr(v[1]);
    if (c.title && names[configured]) names[configured] = tr(c.title);
    if (!id) { this._paint(this._sourcePick({ [metric]: tr(label), ...names }, metric), this._empty()); return; }
    const w = this._window(), { period, back, ready, step } = w, [, from, before, count, at, now, beforeName] = w.range;
    let kwh = w.sum(id);
    const s = this._hass.states[id], live = this._num(id);
    if (period === "total") {
      // A lifetime counter already knows its total; a daily one is added up from history.
      const restarts = s?.attributes.cycle || /[._](today|daily)(_\d+)?$/.test(id);
      if (!restarts && live) kwh = live.v * ({ Wh: 0.001, MWh: 1000 }[live.unit] || 1);
      if (kwh != null && metric === configured) kwh += Number(c.offset) || 0;
    }
    const price = this._price(own || metric === configured || metric === "grid" ? c : {}), color = COLORS[kind];
    let bars = "";
    if (!c.hide_chart && ready) {
      const v = Array.from({ length: count }, (_, i) => w.sum(id, at(i), at(i + 1))), top = Math.max(...v);
      if (top > 0) bars = `<div class="spark" style="--c:${color}" role="img" aria-label="${tr("Chart")}">${v.map((x, i) =>
        `<i class="${back || i === now ? "now" : ""}" title="${esc(this._date(at(i), step === "hour" ? { hour: "2-digit", minute: "2-digit" } : step === "day" ? { day: "numeric", month: "short" } : { month: "long", year: "numeric" }))}: ${this._kwh(x)} ${tr("kWh")}" style="height:${x > 0 ? Math.max(4, (x / top) * 100) : 0}%"></i>`).join("")}</div>`;
    }
    const prev = before && ready ? w.sum(id, before, from) : 0;
    const foot = !ready && !w.error ? tr("Loading")
      : !before || !ready || (period === "year" && !(prev > 0)) ? ""
      : back ? tr("Before that {x} kWh", { x: this._kwh(prev) }) : `${beforeName} ${this._kwh(prev)} ${tr("kWh")}`;
    const pick = this._sourcePick(names, metric), bar = this._periodBar(w);
    this._paint(`<div class="counter"><div class="top">${this._tile2(kind, (metric === configured && c.icon) || (own ? "mdi:counter" : ""))}
        ${pick || `<div class="title">${esc(names[metric])}</div>`}</div>${bar || `<div class="muted" style="margin-top:8px">${esc(w.name)}</div>`}</div>`, `
      <div class="counter" data-entity="${esc(id)}"><div class="big">${kwh == null ? "–" : this._kwh(kwh)} <small>${tr("kWh")}</small></div>${price != null && kwh != null ? `<div>${this._money(kwh * price)}</div>` : ""}
      ${bars}<div class="muted">${foot}</div>${w.error ? `<div class="note">${tr("Could not load history: {x}", { x: esc(w.error) })}</div>` : this._stats ? this._noHistory([id]) : ""}</div>`);
  }
}

// ---------- percentage ring ----------

const GAUGES = {
  battery: ["Battery level", "battery"], load: ["Inverter load", "home"], independent: ["Without grid", "battery"],
  self_used: ["Solar used at home", "solar"], sources: ["Energy sources", "home"],
};

class EnergyGaugeCard extends SmallCard {
  static getStubConfig(hass) { return { device: findInverter(hass) || "", metric: "battery" }; }

  static getConfigForm() {
    return form([
      DEVICE, select("metric", Object.fromEntries(Object.entries(GAUGES).map(([k, v]) => [k, v[0]]))),
      select("period", PERIODS), any("entity"), text("title"),
      section(tr("Scale and warnings"), "mdi:gauge", ["min", "max", "low", "high"].map((name) => ({ name, selector: { number: { step: "any", mode: "box" } } }))),
      section(tr("Buttons on the card"), "mdi:gesture-tap-button", [flag("hide_source"), flag("hide_period")]),
    ]);
  }

  getCardSize() { return 4; }
  getGridOptions() { return { columns: 6, min_columns: 3 }; }
  get _metric() {
    const c = this._config, s = this._source;
    if (s && (s === "entity" ? c.entity : GAUGES[s])) return s;
    return c.entity ? "entity" : GAUGES[c.metric] ? c.metric : "battery";
  }

  _statIds() {
    const c = this._config;
    return { independent: [c.load_energy, c.energy], self_used: [c.solar_energy, c.export_energy], sources: [c.solar_to_home, c.battery_to_home, c.grid_to_home] }[this._metric] || [];
  }

  _render() {
    const c = this._config, metric = this._metric;
    const [label, kind] = GAUGES[metric] || ["", "grid"], w = this._window();
    let pct = null, sub = "", id = metric === "entity" ? c.entity : null, color = COLORS[kind];
    if (!id && !c.device && !Object.keys(EYEBOND).some((k) => c[k])) { this._paint("", this._empty()); return; }
    const configured = c.entity ? "entity" : GAUGES[c.metric] ? c.metric : "battery", names = {};
    if (c.entity) names.entity = this._name(c.entity);
    const has = { battery: c.battery_level, load: c.load_percent, independent: c.load_energy && c.energy, self_used: c.solar_energy && c.export_energy, sources: c.solar_to_home || c.battery_to_home || c.grid_to_home };
    for (const [k, v] of Object.entries(GAUGES)) if (has[k] || k === metric) names[k] = tr(v[0]);
    if (c.title) names[configured] = tr(c.title);
    const pick = this._sourcePick(names, metric), history = this._statIds().length > 0, bar = history ? this._periodBar(w) : "";
    const head = `<div class="top">${pick || `<div class="title" style="text-align:center;white-space:normal">${esc(names[metric])}</div>`}</div>${bar}`;
    const under = history && !bar ? esc(w.name) : "";
    const note = history && w.error ? `<div class="note">${tr("Could not load history: {x}", { x: esc(w.error) })}</div>` : "";
    if (metric === "sources" && !id) {
      const parts = [[tr("Solar"), c.solar_to_home, COLORS.solar], [tr("Battery"), c.battery_to_home, COLORS.battery], [tr("Grid"), c.grid_to_home, COLORS.grid]]
        .filter((p) => p[1]).map(([name, x, col]) => ({ name, v: w.sum(x) || 0, color: col }));
      const all = parts.reduce((a, p) => a + p.v, 0);
      for (const p of parts) p.share = all > 0 ? p.v / all : 0;
      const extra = `<div class="keys">${parts.map((p) => `<span><i class="dot" style="background:${p.color}"></i>${p.name}</span><b>${this._f(p.share * 100, 0)}%</b><span>${this._kwh(p.v)} ${tr("kWh")}</span>`).join("")}</div>`;
      this._paint(head, `<div class="gauge">${ring(parts, 10, `<span class="big">${w.ready ? this._kwh(all) : "–"}</span><span class="muted">${tr("kWh")}</span>`)}<div class="muted">${under}</div>${extra}${note}</div>`);
      return;
    }
    if (id) {
      const n = this._num(id), lo = Number(c.min) || 0, hi = c.max == null ? 100 : Number(c.max);
      if (n && hi !== lo) pct = ((n.v - lo) / (hi - lo)) * 100;
      sub = n && n.unit !== "%" ? this._state(id) : "";
    } else if (metric === "battery" || metric === "load") {
      id = metric === "battery" ? c.battery_level : c.load_percent;
      pct = this._num(id)?.v ?? null;
      const p = metric === "battery" ? this._batteryWatts() : this._watts(c.load_power);
      sub = p == null ? "" : metric === "load" ? this._power(p).join(" ") : Math.abs(p) < 10 ? tr("Idle") : `${p > 0 ? tr("Charging") : tr("Discharging")} ${this._power(Math.abs(p)).join(" ")}`;
    } else {
      const [whole, away] = (metric === "independent" ? [c.load_energy, c.energy] : [c.solar_energy, c.export_energy]).map((x) => w.sum(x));
      sub = under;
      if (whole > 0 && away != null) pct = Math.max(0, 1 - away / whole) * 100;
    }
    const mine = metric === configured ? c : {};
    const low = mine.low ?? (metric === "battery" ? 20 : null), high = mine.high ?? (metric === "load" ? 90 : null);
    const bad = pct != null && ((low != null && pct < low) || (high != null && pct > high));
    const inside = `<span class="big">${pct == null ? "–" : this._f(pct, 0)}<small> %</small></span>${bad ? `<span class="muted" style="color:var(--warn)">${low != null && pct < low ? tr("Low") : tr("High")}</span>` : ""}`;
    this._paint(head, `<div class="gauge" ${id ? `data-entity="${esc(id)}"` : ""}>
      ${ring([{ share: Math.max(0, Math.min(1, (pct || 0) / 100)), color: bad ? "var(--warn)" : color }], 10, inside)}<div class="muted">${sub}</div>${note}</div>`);
  }
}

// ---------- parameter groups ----------

const PRESETS = {
  solar: ["Solar", ["pv_power"], ["pv1_power"], ["pv1_voltage"], ["pv1_current"], ["pv2_power"], ["pv2_voltage"], ["pv2_current"], ["pv_charging_power"]],
  battery: ["Battery", ["battery_percent"], ["battery_power", "battery_average_power"], ["battery_voltage"], ["battery_current", "battery_average_current"]],
  grid: ["Grid", ["grid_power"], ["grid_voltage"], ["grid_frequency"]],
  home: ["Home", ["output_power", "load_power"], ["load_percent"], ["output_voltage"], ["output_current"], ["output_frequency"]],
  inverter: ["Inverter", ["operating_mode"], ["inverter_temperature"], ["dcdc_temperature"], ["fault_count", "active_fault_count"], ["warning_count", "active_warning_count"]],
  today: ["Energy today", daily("load"), daily("pv"), daily("grid_import"), daily("grid_export"), daily("battery_charge"), daily("battery_discharge")],
};

class EnergyGroupCard extends SmallCard {
  static getStubConfig(hass) { return { title: "Parameters", device: findInverter(hass) || "", presets: ["battery", "grid"], view: "list" }; }

  static getConfigForm() {
    return form([
      text("title"), select("view", { list: tr("List"), tiles: tr("Tiles"), tabs: tr("Tabs, one group at a time") }), DEVICE,
      select("presets", Object.fromEntries(Object.entries(PRESETS).map(([k, v]) => [k, v[0]])), true),
      { name: "groups", selector: { object: { multiple: true, label_field: "name", fields: {
        name: { label: tr("Group name"), required: true, selector: { text: {} } },
        icon: { label: tr("Icon"), selector: { icon: {} } },
        entities: { label: tr("Sensors"), selector: { entity: { multiple: true } } },
      } } } },
      select("period", { now: "Now", ...PERIODS }),
      section(tr("Buttons on the card"), "mdi:gesture-tap-button", [flag("hide_source"), flag("hide_period")]),
    ]);
  }

  setConfig(config) {
    if (config?.groups && !Array.isArray(config.groups)) throw new Error("groups must be a list");
    super.setConfig(config);
  }

  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }

  _groups(c = this._config) {
    const find = c.device && this._hass ? finder(this._hass, c.device) : () => undefined;
    return [
      ...(c.presets || []).filter((k) => PRESETS[k]).map((k) => ({ name: tr(PRESETS[k][0]), kind: k, ids: PRESETS[k].slice(1).map(find).filter(Boolean) })),
      ...(c.groups || []).filter(Boolean).map((g) => ({ name: g.name || tr("Group"), kind: "home", icon: g.icon || "mdi:format-list-bulleted", ids: [g.entities || []].flat() })),
    ];
  }

  _watched(c) { return this._groups(c).flatMap((g) => g.ids); }
  get _periods() { return ["now", "today", "month", "year", "total"]; }
  _statIds() { return this._groups().flatMap((g) => g.ids).filter((id) => this._isEnergy(id)); }
  _refind() { this._apply(this._resolve()); }

  _render() {
    const c = this._config, groups = this._groups().filter((g) => g.ids.length);
    const title = c.title ? `<div class="title">${esc(tr(c.title))}</div>` : "";
    if (!groups.length) { this._paint(title, `<div class="note">${tr("Choose an inverter and ready-made groups, or add your own groups in the card settings.")}</div>`); return; }
    // Tabs show one group; the other layouts also offer all groups together.
    const choose = !c.hide_source && groups.length > 1, tabs = c.view === "tabs";
    const names = [...(tabs ? [] : [tr("All")]), ...groups.map((g) => g.name)];
    const tab = Math.min(this._tab || 0, names.length - 1), one = tabs ? tab : tab - 1;
    const visible = choose && one >= 0 ? [groups[one]] : groups;
    const w = this._window(), energy = visible.some((g) => g.ids.some((id) => this._isEnergy(id)));
    const shown = energy ? w : null, past = shown && w.period !== "now";
    const body = (g) => c.view === "tiles"
      ? `<div class="cells">${g.ids.map((id) => `<div data-entity="${esc(id)}"><span class="muted">${esc(this._name(id, shown))}</span><b>${this._value(id, shown)}</b></div>`).join("")}</div>`
      : `<div>${this._rows(g.ids, shown)}</div>`;
    this._paint(`${title}${choose ? `<div class="tabs">${names.map((n, i) => `<button data-tab="${i}" aria-pressed="${i === tab}">${esc(n)}</button>`).join("")}</div>` : ""}${energy ? this._periodBar(w) : ""}`,
      (choose && tabs ? `<div style="margin-top:8px">${body(visible[0])}</div>`
        : visible.map((g) => `<div class="group"><h3>${this._tile2(g.kind, g.icon)}${esc(past && g.kind === "today" ? tr("Energy") : g.name)}</h3>${body(g)}</div>`).join(""))
      + (past && w.error ? `<div class="note">${tr("Could not load history: {x}", { x: esc(w.error) })}</div>` : ""));
  }
}

for (const [type, cls, name, description] of [
  ["energy-meter-card", EnergyMeterCard, "Energy Meter Card", "Everything in one card: grid, solar, battery, inverter, cost and history"],
  ["energy-flow-card", EnergyFlowCard, "Energy Flow Card", "Live power between solar, battery, grid and home"],
  ["energy-counter-card", EnergyCounterCard, "Energy Counter Card", "One energy counter for a day, month, year or all time"],
  ["energy-gauge-card", EnergyGaugeCard, "Energy Percent Card", "Battery, load or solar share as a percentage ring"],
  ["energy-group-card", EnergyGroupCard, "Energy Group Card", "Your parameters, grouped the way you like"],
]) {
  if (customElements.get(type)) continue;
  customElements.define(type, cls);
  window.customCards = window.customCards || [];
  window.customCards.push({ type, preview: true, get name() { return tr(name); }, get description() { return tr(description); } });
}
console.info(`energy-meter-card ${VERSION}`);
