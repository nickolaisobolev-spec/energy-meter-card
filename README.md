# Energy Meter Card

A Home Assistant dashboard card for grid, solar, battery and inverter: live power, cost, tariffs and history.

![Energy Meter Card with example data](preview.png)

## Install with HACS

1. In HACS, open the menu at the top right and choose **Custom repositories**.
2. Repository: `https://github.com/nickolaisobolev-spec/energy-meter-card`. Type: **Dashboard**.
3. Open **Energy Meter Card** in HACS and click **Download**.
4. Reload the browser.

## Install by hand

1. Copy `energy-meter-card.js` to `config/www/`.
2. Add a dashboard resource with URL `/local/energy-meter-card.js` and type **JavaScript module**.

## Set up

Edit a dashboard, add **Energy Meter Card** and use the form. No YAML is needed.

- With the [EyeBond Local](https://github.com/groove-max/ha-eybond-local) integration, pick your inverter and the card finds its sensors.
- With other devices, choose the sensors one by one.
- Sensors you choose by hand replace the automatic ones. Empty sections stay hidden.

## Notes

- Energy sensors need `state_class: total_increasing` or `total`.
- Costs for all periods use the current price.
- Battery power is positive when charging, grid power is positive when importing. Switches in the form reverse either one.

This project is not affiliated with EyeBond, Sandisolar or Home Assistant.
