# SwiftEats 🍔

SwiftEats is a modern, responsive, and high-performance food delivery web application built using **React 19**, **TypeScript**, and **Tailwind CSS**. It provides a sleek, dark-mode supported, and user-friendly experience for searching restaurants, browsing menus, and managing a real-time shopping cart.

---

## ✨ Features

- **🍔 Interactive Homepage**: Search restaurants by name, browse by food categories (e.g., Pizza, Burgers, Desserts, Sushi), and explore top-rated restaurant listings.
- **📋 Detailed Restaurant Menus**: Rich menu pages listing menu categories, food items, ingredients, prices, ratings, and dietary info (e.g., Vegetarian tags).
- **🛒 Real-Time Cart Management**: Dynamic shopping cart powered by React Context, allowing users to add/remove items, adjust quantities, view subtotal updates, and see checkout summaries.
- **🌓 Light & Dark Theme**: Seamless toggle between light and dark modes powered by a custom theme provider.
- **📱 Responsive Layout**: Fully optimized for mobile, tablet, and desktop screens with smooth animations and layout transitions.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Tooling/Build System**: [Vite 7](https://vite.dev/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Styling & UI**: 
  - [Tailwind CSS v4](https://tailwindcss.com/)
  - [Shadcn UI](https://ui.shadcn.com/) (accessible UI primitives)
  - [Lucide React](https://lucide.dev/) (icons)
- **State Management**: React Context API (`CartContext`)

---

## 📂 Project Structure

```text
swifteats/
├── .github/workflows/   # CI/CD Workflows (deleted/configured as needed)
├── public/              # Static public assets (Vite logo, icons)
├── src/
│   ├── components/      # Reusable UI components (Navbar, ModeToggle)
│   │   └── ui/          # Shadcn UI low-level components (Buttons, Cards, Dialogs)
│   ├── context/         # React context files (CartContext)
│   ├── data/            # Mock restaurant and food data
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility files (Tailwind merges, cn helpers)
│   ├── pages/           # Page components (HomePage, RestaurantPage, CartPage)
│   ├── App.tsx          # Main routing and wrapper component
│   ├── main.tsx         # React root mounting file
│   └── index.css        # Global CSS stylesheet (Tailwind directives)
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite project configuration
```

---

## 🚀 Getting Started

To get a local copy of this project up and running, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) and `npm` installed.

### 1. Clone & Install
```bash
# Install package dependencies
npm install
```

### 2. Start Local Development
Runs the app in development mode with hot-reloading at `http://localhost:5173`.
```bash
npm run dev
```

### 3. Build for Production
Compiles the application into highly optimized static assets in the `dist/` directory.
```bash
npm run build
```

---

## ☁️ Deployment

### Cloudflare Pages (Recommended)
This repository is configured to be deployed seamlessly with **Cloudflare Pages** via Git Integration:
1. Push your latest code changes to the `main` branch on GitHub.
2. In the **Cloudflare Dashboard**, select **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Select this repository and use the following build configurations:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
4. Click **Save and Deploy**. Cloudflare will automatically build and publish your site on every push!