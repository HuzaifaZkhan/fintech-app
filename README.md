# FinVestPK — Dynamic Financial Product Discovery Platform

A React-based web application built for the Web Programming course at FAST National University (BS FinTech Program).

## 📌 Project Overview

FinVestPK is a financial product discovery platform where users can:
- Browse financial products (savings, investments, insurance, crypto)
- Filter products by risk level, return %, liquidity, time horizon and budget
- Create a personal financial profile
- Get personalized product recommendations based on their profile
- Build and track a financial portfolio with real-time calculations

## 🚀 Features

- **Home Page** — Featured products, category navigation, platform stats
- **Products Page** — Full product listing with 6 combined filters (AND logic)
- **Product Detail** — Complete info, return projection calculator, decision insights
- **User Profile** — Financial profile form with validation and localStorage persistence
- **Portfolio** — Add products with custom amounts, edit allocations, view risk distribution
- **Recommendations** — Profile-based product matching with sorting logic

## 🛠️ Tech Stack

- React 18 (Hooks, Context API, React Router v6)
- Plain CSS (no UI libraries)
- Fake Store API (transformed into financial products)

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/finvest-pk.git

# Go into the project folder
cd finvest-pk

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation with portfolio badge
│   ├── ProductCard.js     # Card with hover overlay animation
│   ├── FilterPanel.js     # All 6 filters
│   ├── RiskBadge.js       # Colored risk indicator
│   └── PortfolioSummary.js# Portfolio stats + risk bars
├── context/
│   ├── PortfolioContext.js # Global portfolio state + calculations
│   └── UserProfileContext.js # Global user profile state
├── pages/
│   ├── Home.js            # Landing page
│   ├── Products.js        # Product listing
│   ├── ProductDetail.js   # Single product view
│   ├── UserProfile.js     # Profile form
│   ├── Portfolio.js       # Portfolio management
│   ├── Recommendations.js # Personalized recommendations
│   └── NotFound.js        # 404 page
├── utils/
│   ├── transformData.js   # Fake Store API → financial products
│   └── recommendations.js # Recommendation engine + projection calculator
└── styles/
    └── global.css         # CSS variables, global styles
```

## 🧠 Financial Logic

### Data Transformation
Raw Fake Store API data is systematically mapped to financial attributes:
- `electronics` → Investment (medium risk, 7–12% return)
- `jewelery` → Savings (low risk, 3–7% return)
- `men's clothing` → Insurance (low risk, locked liquidity)
- `women's clothing` → Crypto (high risk, 12–27% return)

Returns are **deterministic** — calculated using `product.id % 10` as a seed so the same product always gets the same return value.

### Recommendation Engine
Products are filtered in 5 steps:
1. Risk tolerance mapping (conservative → low+medium, moderate → low+medium, aggressive → all)
2. Investment horizon matching
3. Liquidity preference matching
4. Budget filtering (minInvestment ≤ monthlyCapacity)
5. Sorting (conservative = safest first, others = highest return first)

### Portfolio Calculations
- **Total Invested** = sum of all allocated amounts
- **Weighted Return** = Σ (allocation/total × expectedReturn) for all items
- **Risk Distribution** = % of total in low/medium/high risk products
- Warning shown if high-risk > 70%

## 📸 Screenshots

*(Add screenshots of each page after running the app)*

## 👨‍💻 Author

FAST National University — BS FinTech, Web Programming Assignment
