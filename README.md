# BMI + FFMI Calculator (React)

A small, lightweight React app that calculates **Body Mass Index (BMI)** and **Fat-Free Mass Index (FFMI)** from user inputs. Perfect for quick body composition checks during workouts or coaching sessions.

---

## Features

* Calculate **BMI** from weight and height.
* Calculate **FFMI** using weight, height, and body fat percentage (body fat optional — if not provided, FFMI will not be calculated).
* Simple, responsive UI built with React.
* Input validation and friendly error messages.

---

## Formulae

* **BMI** = weight (kg) / (height (m))²
* **FFMI** = lean mass (kg) / (height (m))²

  * where lean mass = weight × (1 − body fat fraction)
  * Optionally you may apply a height correction (commonly used):
    `FFMI_adj = FFMI + 6.3 × (1.8 − height(m))`

> Note: The app displays the unadjusted FFMI by default and shows the formula used.

---

## Demo

Enter your weight (kg), height (cm), and body fat (%) to see your BMI and FFMI instantly.

---

## Installation

```bash
# clone the repo
git clone <repo-url>
cd bmi-ffmi-calculator

# install dependencies
npm install

# start dev server
npm start
```

The app runs at `http://localhost:3000` by default.

---

## Usage

1. Enter weight in kilograms (kg).
2. Enter height in centimeters (cm).
3. Optionally enter body fat percentage (e.g. `18` for 18%).
4. Click **Calculate** (or results may update live).

The app shows:

* BMI value and rough category (Underweight / Normal / Overweight / Obese).
* FFMI value (if body fat provided) and an explanation of what it means.

---

## Development

* Built with React (Create React App / Vite — whichever you prefer).
* Components are small and reusable; feel free to add unit toggles (lb/in) or charts.

Recommended improvements:

* Add unit switcher (imperial/metric).
* Persist history to localStorage.
* Add accessibility improvements and keyboard support.

---

## Contributing

PRs welcome. Please:

1. Fork the repo
2. Create a feature branch
3. Open a PR with a clear description

---

## License

MIT

---

## Author

Created by you — feel free to update the author field.
