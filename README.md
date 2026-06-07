# KICKVAULT ⚽⚡
> *Where Champions Gear Up*

**KICKVAULT** is a premium, brutalist-inspired online football store frontend application. It features a bold black-and-lime aesthetic, modular layout blocks, heavy offset shadows, and dynamic micro-animations tailored for the modern athlete.

---

## 🚀 Live Development Server
The client application is configured to run at:
* **URL**: [http://localhost:5173/](http://localhost:5173/)

---

## ⚡ Key Features

* **10 Interactive Pages**:
  * `/` (Home) — Responsive hero layout with scroll-based parallax, custom text tickers, featured products, category spotlights, brand statements, stats counters, and newsletter subscription forms.
  * `/shop` — Catalog showing list/grid view toggles, query search, category/brand sidebar filters, sorting options, and pagination load-more behaviors.
  * `/shop/:id` (Product Detail) — Full zoomable product gallery, size/color selectors, quantity selectors, dynamic tabs (Description, Specs, Size Guide, Reviews), and related product grids.
  * `/collections` — Dedicated category browsing index.
  * `/cart` — Dynamic cart items count list, quantity adjustment, subtotal/shipping estimation, order summary, and recommended products list.
  * `/checkout` — Shipping address validation, billing details, custom brutalist credit card UI, and order reviews.
  * `/about` — Brand story statement, team directories, and interactive vertical timeline elements.
  * `/contact` — Accessible message forms, physical address details, and stylized custom map blocks.
  * `/login` — Sign-in form with pattern validations, visual loading states, and custom access hints.
  * `/register` — Account registration forms with confirmation password checks.
* **Authentication State (Mock Frontend)**:
  * Manages active login/registration sessions using the custom `AuthContext`.
  * Persists registered user credentials inside `localStorage`.
  * Prepopulated with a default credentials set for instant access.
* **Global Cart & Wishlist State**:
  * Persists cart and wishlist modifications across browser refreshes via `CartContext` and `localStorage`.
* **Animations & Transitions**:
  * Dynamic scroll reveal animations via `useScrollReveal` (built on top of `IntersectionObserver`).
  * Custom keyframe scans and hover jolts that emphasize the brutalist style.
* **Accessibility (WCAG 2.1 AA Compliant)**:
  * Includes skip-to-content links.
  * Native keyboard tab navigable grids, buttons, and input fields.
  * Full screen reader accessibility using appropriate `aria-*` tags and semantic HTML5 headers.
  * Gracefully respects user system settings via `prefers-reduced-motion` media queries.

---

## 🛠️ Tech Stack

* **Build Tool**: Vite (8.x)
* **Library**: React (18.x)
* **Routing**: React Router DOM (v6)
* **Icon Set**: React Icons
* **Styling**: Vanilla CSS Modules (scoped layouts) + Global Utility tokens
* **State Management**: React Context API

---

## 📂 Project Structure

```
client/
├── public/
│   └── images/              # Custom generated high-resolution product assets
├── src/
│   ├── assets/              # Static global logo assets
│   ├── components/
│   │   ├── layout/          # Global header navigation and footer components
│   │   └── ui/              # Scroll-reveals, stat counters, buttons, product cards
│   ├── context/
│   │   ├── CartContext.jsx  # Cart & wishlist state management + localStorage
│   │   └── AuthContext.jsx  # Frontend-only user authentication state + credentials
│   ├── data/
│   │   └── products.js      # Mock product catalog containing sizes, brands, reviews
│   ├── hooks/
│   │   └── useScrollReveal.js # IntersectionObserver animations utility hook
│   ├── pages/               # Page components and their CSS module styling
│   ├── styles/
│   │   ├── global.css       # Layout containers, base headers, reset rules
│   │   ├── animations.css   # Scroll entrance animations and hover triggers
│   │   └── utilities.css    # Reusable grid, flex, text, and button utilities
│   ├── App.jsx              # App routes routing & providers layout
│   └── main.jsx             # Entry script
├── index.html               # Main template, loaded with SEO and Open Graph metadata
├── package.json             # Scripts and dependencies
└── vite.config.js           # Vite bundler configurations
```

---

## ⚙️ How to Install & Run

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 1. Install Dependencies
Navigate to the client directory and run:
```bash
npm install
```

### 2. Run the Development Server
Launch the local dev environment:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

### 3. Build for Production
To build the application for deployment (outputs static assets in `/dist`):
```bash
npm run build
```

### 4. Preview Production Build
Locally serve and preview the compiled production distribution:
```bash
npm run preview
```

---

## 🔑 Mock Credentials (for testing Login)
Use this preconfigured account to access the checkout and authenticated profile features immediately:

* **Email**: `champion@kickvault.com`
* **Password**: `password123`
* **Name**: `Marcus Rashford`

Alternatively, navigate to the **Register** page to create a custom account that will persist inside your browser's local storage.
