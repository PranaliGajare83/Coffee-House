# Verdant Roast — Starbucks-Inspired Coffee House Clone

A responsive, frontend-only coffee shop web application built with **React.js**, **JavaScript (ES6+)**, **Vite**, **Tailwind CSS**, and **Lucide React** icons. Developed as a third-year **BSc IT academic portfolio project**.

> **Disclaimer:** This is an unofficial educational clone created strictly for academic demonstration. It is not affiliated with, endorsed by, or connected to Starbucks Corporation. No real payments, customer accounts, or external APIs are used.

## Features

- **Home Page**: Editorial hero banner, featured signature beverages, rewards promotional spotlight, and responsive footer.
- **Interactive Menu**: 10 handcrafted beverages across 4 categories (**Hot Coffee**, **Cold Coffee**, **Frappuccino**, and **Tea**) with INR (`₹`) pricing, category filter tabs, and live search by beverage name or tasting notes.
- **Product Customization Modal**: Select cup size (**Tall**, **Grande**, **Venti**) with live INR price adjustments, choose milk/base preference, and set quantity before adding to the bag.
- **Persistent Shopping Bag**: Slide-over cart drawer with item quantity steppers, item removal, empty-bag state, automatic subtotal and 5% GST calculation, sample order confirmation, and automatic **LocalStorage** persistence (`verdant_roast_cart_v1`).
- **Rewards Guide**: Sample loyalty tier comparison (**Green Member** & **Gold Reserve**), redeemable star milestones, and an interactive **Sample Star Estimator**.
- **About & Craft**: Coffeehouse storytelling, roastery craft pillars, and BSc IT portfolio architecture overview.
- **Responsive Design**: Optimized across mobile, tablet, laptop, and desktop viewports with accessible focus states and fallback visuals.

## Technology Stack

- **React 19** (`react`, `react-dom`)
- **JavaScript** (`.jsx` and `.js` modules — no TypeScript)
- **Vite** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (`lucide-react`)
- **Browser LocalStorage API** for cart state persistence

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── README.md
└── src/
    ├── assets/
    │   └── images/
    ├── components/
    │   ├── BeverageIllustration.jsx
    │   ├── CartDrawer.jsx
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   ├── ProductModal.jsx
    │   └── ToastNotification.jsx
    ├── data/
    │   ├── menuData.js
    │   └── rewardsData.js
    ├── pages/
    │   ├── AboutPage.jsx
    │   ├── HomePage.jsx
    │   ├── MenuPage.jsx
    │   └── RewardsPage.jsx
    ├── styles/
    │   └── theme.css
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
3. **Create a production build:**
   ```bash
   npm run build
   ```
4. **Preview the production build:**
   ```bash
   npm run preview
   ```
