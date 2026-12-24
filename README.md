# Energy Meter Card

Calm, clear energy cards for Home Assistant. Pick your inverter and the cards find its sensors.

![All cards with example data](preview.png)

![The same cards in dark mode](preview-dark.png)

![Choosing the period on the counter card](preview-counter.png)

## Source and period on the card

Every card has its own controls where they are useful. Each can be hidden in the card settings.

| Card | Source | Period |
|---|---|---|
| Flow | always shows all | now, day, month, year |
| Counter | home, grid, solar, export, battery in and out | day, month, year, all time |
| Percent | battery, load, without grid, solar at home, energy sources | day, month, year, all time, for values that have history |
| Graph | power, energy, battery level, voltage, temperature, your own sensors | day, week, month, year |
| Group | your groups | now, day, month, year, all time, for energy sensors |
| Meter | home, solar, battery, inverter | on the charts |

## Graph card

![Graphs of power, energy, battery level and your own sensors](preview-graph.png)

- Lines, filled lines, steps and bars. Bars are stacked, or side by side if you prefer.
- What feeds the home is above zero; battery charging and energy sent to the grid are below.
- Sensors with different units get their own graph on the same time axis, so scales are never mixed.
- **Scale buttons** under the graph: **Fit** to the data, **No peaks** to cut what lasts less than about an hour, or **From zero** with round numbers. Set the starting choice under **Axis and look**, or hide the buttons. The power graph fits to its data unless you choose otherwise.
- Point at the graph for exact values, tap a name in the legend to hide it, or open the table.
- Turn on **Follow the energy date picker** to use the dates of Home Assistant's own date picker on the same dashboard.
- Sensors without long-term statistics can be shown for the last days only.

![Scale buttons under the graph: from zero, fit, and no peaks](preview-scale.png)

## Languages

The cards and their settings follow your Home Assistant language: English and Russian. Other languages show English.

![The cards in Russian](preview-ru.png)

## Cards

| Card | What it shows |
|---|---|
| **Energy Flow Card** (`energy-flow-card`) | Live power between solar, battery, grid and home, with any values you choose below |
| **Energy Counter Card** (`energy-counter-card`) | One kWh counter with cost and a small chart. Choose day, month, year or all time on the card, and step back to earlier periods |
| **Energy Percent Card** (`energy-gauge-card`) | A ring for battery level, inverter load, share without the grid, solar used at home, energy sources or any sensor |
| **Energy Graph Card** (`energy-graph-card`) | Lines and bars over time: power, energy, battery level, voltage, temperature or your own sensors |
| **Energy Group Card** (`energy-group-card`) | Parameters in groups: ready-made or your own, as a list, tiles or tabs |
| **Energy Meter Card** (`energy-meter-card`) | Everything in one card, with tariffs, three phases and history |

## Install with HACS

1. In HACS, open the menu at the top right and choose **Custom repositories**.
2. Repository: `https://github.com/nickolaisobolev-spec/energy-meter-card`. Type: **Dashboard**.
3. Open **Energy Meter Card** in HACS and click **Download**.
4. Reload the browser.

## Install by hand

1. Copy `energy-meter-card.js` to `config/www/`.
2. Add a dashboard resource with URL `/local/energy-meter-card.js` and type **JavaScript module**.

## Set up

Edit a dashboard, search for **Energy**, add a card and use the form. No YAML is needed.

- With the [EyeBond Local](https://github.com/groove-max/ha-eybond-local) integration, pick your inverter and the card finds its sensors.
- With other devices, choose the sensors one by one.
- Sensors you choose by hand replace the automatic ones. Empty sections stay hidden.

## Notes

- Energy sensors need `state_class: total_increasing` or `total`.
- Costs for all periods use the current price.
- Battery power is positive when charging, grid power is positive when importing. Switches in the form reverse either one.

- Sensors are found by the internal ID that EyeBond Local gives them, so renaming a sensor does not break the cards.

## Credits

The way sensors are matched by their internal ID follows [EyeBond Local Card](https://github.com/groove-max/ha-eybond-local-card) by groove-max (MIT). Ideas for the graph card come from [Energy Custom Graph](https://github.com/Thyraz/energy-custom-graph) by Thyraz (MIT) and [Mini Graph Card](https://github.com/kalkih/mini-graph-card) by kalkih (MIT). The code and design here are written separately.

This project is not affiliated with EyeBond, Sandisolar or Home Assistant.
