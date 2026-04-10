
# EatFlow 🍔🚀

![EatFlow Banner](https://via.placeholder.com/1000x300?text=EatFlow+-+Online+Food+Delivery+System)

## 📌 Overview
EatFlow is a responsive, full-stack online food delivery web application designed to provide a seamless browsing, ordering, and checkout experience. The system leverages a scalable backend architecture to manage user authentication, real-time menu rendering, and order processing efficiently.

This repository demonstrates practical implementation of frontend-backend integration, state management, and cloud database interactions.

## ✨ Features
* **Secure User Authentication:** Implemented secure login/signup flows using cloud authentication.
* **Dynamic Menu Management:** Real-time fetching and rendering of restaurant items from a NoSQL database.
* **Interactive Cart System:** Dynamic state management for adding, removing, and calculating cart totals before checkout.
* **Responsive UI/UX:** Mobile-first design principles ensuring a consistent experience across desktop and mobile devices.

## 🛠 Tech Stack
* **Frontend:** HTML5, CSS3, JavaScript (ES6+)
* **Backend/BaaS:** Firebase (Authentication, Firestore Database)
* **Hosting/Deployment:** [e.g., Firebase Hosting / Vercel / GitHub Pages]

## 🏗 System Architecture (High-Level)
1. **Client Layer:** Handles DOM manipulation, event listening, and UI state (Cart, User Session).
2. **Integration Layer:** RESTful/SDK-based communication handling asynchronous requests for data fetching and user state.
3. **Data Layer (Firebase):** Manages user credentials securely and stores operational data (menu items, order history).

---

## 🚀 Local Development & Setup

To evaluate or run this project locally, follow these steps:

### Prerequisites
* A modern web browser (Chrome, Firefox, Safari)
* A local development server (e.g., VS Code Live Server, Python SimpleHTTPServer, or Node `http-server`)
* A Firebase account (for setting up your own database instance)

### 1. Clone the Repository
```bash
git clone [https://github.com/yugj-arch/eatflow-portfolio.git](https://github.com/yugj-arch/eatflow-portfolio.git)
cd eatflow-portfolio
