<h1 align="center">🍔 FoodHub — Food Ordering Web App</h1>
<p align="center">
  A responsive, multi-page food-ordering web application with restaurant browsing, cart management, checkout, and order tracking.
</p>
<p align="center">
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/Tailwind-06B6D4?style=flat&logo=tailwindcss&logoColor=white"/>
</p>

## 📌 Overview
FoodHub is a modern food-ordering front-end built with React, TypeScript, and Vite. It simulates a complete ordering experience — from browsing restaurants and adding items to a cart, to checkout and live order tracking — with a polished, accessible UI powered by shadcn/ui and Tailwind CSS.

The project focuses on clean component architecture, client-side routing, and global state management, demonstrating practical front-end engineering patterns used in production apps.

## ✨ Features
- **🏠 Restaurant Browsing** — Home page with restaurant listings and dynamic detail pages (`/restaurant/:id`)
- **🛒 Cart System** — Global cart state via React Context; add, remove, and update quantities
- **💳 Checkout Flow** — Dedicated checkout page for reviewing and placing orders
- **📦 Order Tracking** — Track-order page for following an order's status
- **🔐 Auth UI** — Login / signup interface
- **📱 Fully Responsive** — Mobile-first design that adapts cleanly across devices
- **🔔 Toast Notifications** — User feedback with Sonner toasts

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Routing | React Router |
| State (server) | TanStack React Query |
| State (cart) | React Context API |
| UI Components | shadcn/ui (Radix UI primitives) |
| Styling | Tailwind CSS |
| Notifications | Sonner |

## 🏗 Architecture

```
src/
├── pages/          # Route-level pages (Index, Restaurant, Cart, Checkout, TrackOrder, Auth)
├── components/     # Reusable UI components (shadcn/ui based)
├── contexts/       # CartContext for global cart state
└── App.tsx         # Router + providers setup
```

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/yugj-arch/eatflow-portfolio.git
cd eatflow-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

## 📄 License
This project is open source and available for learning and reference.

<p align="center">Built by <a href="https://github.com/yugj-arch">Yug Jain</a></p>
