# 🍽️ Ansh Restaurant — Full Stack Demo Website

A modern, production-ready restaurant website for **Ansh Restaurant**, located in **Siwan, Bihar, India**.  
Built with the MERN stack (MongoDB, Express, React, Node.js) as a demo for restaurant owners.

---

## ✨ Features

### Frontend
- 🏠 **Home Page** — Hero section, popular dishes, about, reviews, Google Map, WhatsApp CTA
- 🍛 **Menu Page** — All dishes with category filters, search, grouped view
- 📞 **Contact Page** — Contact form, address, map, WhatsApp order button
- 📱 **Fully Responsive** — Mobile-first design using Tailwind CSS
- 🎨 **Premium Design** — Playfair Display + Cormorant Garamond fonts, saffron/spice color palette
- 💬 **WhatsApp Float Button** — Animated, always visible for quick ordering
- 🔍 **Search & Filter** — Real-time menu search with category filters
- ⚡ **Smooth Animations** — Staggered fade-ins, hover effects, scroll animations

### Backend
- 🔌 **REST API** — Full CRUD for menu items (`GET`, `POST`, `PUT`, `DELETE`)
- 🗄️ **MongoDB** — Mongoose schema with validation and indexing
- 🌱 **Seed Route** — One-click demo data seeding (`POST /api/menu/seed`)
- 🔒 **CORS** — Configured for local development
- 🛡️ **Error Handling** — Centralised error responses

---

## 🗂️ Project Structure

```
restaurant-platform/
├── client/                    # React Frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── MenuCard.jsx
│   │   │   ├── FoodCategory.jsx
│   │   │   └── WhatsAppFloat.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Menu.jsx
│   │   │   └── Contact.jsx
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── server/                    # Node.js + Express Backend
    ├── src/
    │   ├── config/
    │   │   └── db.js
    │   ├── models/
    │   │   └── MenuItem.js
    │   ├── controllers/
    │   │   └── menuController.js
    │   ├── routes/
    │   │   └── menuRoutes.js
    │   └── server.js
    ├── .env
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **npm** or **yarn**

---

### 1. Clone or Extract the Project

```bash
cd restaurant-platform
```

---

### 2. Start the Backend (Server)

```bash
cd server
npm install
```

Configure your `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ansh-restaurant
NODE_ENV=development
```

Start the server:
```bash
node src/server.js
```

The API will be available at: `http://localhost:5000`

**Seed demo data (optional but recommended):**
```bash
curl -X POST http://localhost:5000/api/menu/seed
```
Or open in browser: `http://localhost:5000/api/menu/seed` (via Postman as POST)

---

### 3. Start the Frontend (Client)

Open a new terminal:
```bash
cd client
npm install
npm run dev
```

The website will be available at: `http://localhost:5173`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/menu` | Get all menu items |
| `GET` | `/api/menu?category=Biryani` | Filter by category |
| `GET` | `/api/menu?available=true` | Filter by availability |
| `GET` | `/api/menu/:id` | Get single item by ID |
| `POST` | `/api/menu` | Create a new menu item |
| `PUT` | `/api/menu/:id` | Update a menu item |
| `DELETE` | `/api/menu/:id` | Delete a menu item |
| `POST` | `/api/menu/seed` | Seed 24 demo items |

### Example: Create a Menu Item (POST `/api/menu`)
```json
{
  "name": "Chicken Biryani",
  "price": 180,
  "category": "Biryani",
  "description": "Aromatic basmati rice layered with tender chicken and saffron.",
  "image": "https://example.com/biryani.jpg",
  "available": true
}
```

### Valid Categories
- `Starters`
- `Main Course`
- `Paneer`
- `Biryani`
- `Chinese`
- `Beverages`

---

## 🎨 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM v6 |
| HTTP Client | Axios |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Fonts | Playfair Display, Cormorant Garamond, DM Sans |

---

## 📱 Pages Overview

### Home (`/`)
- Full-screen hero with restaurant name and CTA buttons
- Stats strip (years, menu items, customers)
- Popular Dishes pulled from API (fallback to demo data if offline)
- About section with restaurant story
- Customer reviews
- Google Map embed + location details

### Menu (`/menu`)
- Visual category filter with food images
- Sticky search + category pill bar
- Items grouped by category (or flat filtered view)
- Each card shows: image, name, price, description, WhatsApp order link

### Contact (`/contact`)
- Contact info cards (address, phone, email, hours)
- WhatsApp order CTA
- Functional contact form with loading and success states
- Full-width Google Map

---

## 🌱 Seeding Demo Data

After starting the server, seed 24 authentic menu items:

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/menu/seed
```

**Using Postman:**
- `POST http://localhost:5000/api/menu/seed`

This adds items across all 6 categories: Starters, Main Course, Paneer, Biryani, Chinese, Beverages.

---

## 📞 Restaurant Info (Demo)

| Field | Value |
|-------|-------|
| Name | Ansh Restaurant |
| Location | Station Road, Near Clock Tower, Siwan, Bihar – 841226 |
| Phone | +91 98765 43210 |
| Email | anshrestaurant@gmail.com |
| Hours | Mon–Sun: 10:00 AM – 10:30 PM |

---

## 🔧 Environment Variables

### Server (`server/.env`)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ansh-restaurant
NODE_ENV=development
```

### Client (`client/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 💡 Notes for Production

1. Add authentication middleware for `POST`, `PUT`, `DELETE` routes
2. Remove the `/seed` endpoint
3. Use environment variables for the WhatsApp number
4. Add rate limiting with `express-rate-limit`
5. Set up MongoDB Atlas for cloud database
6. Deploy frontend to Vercel / Netlify, backend to Railway / Render

---

*Built with ❤️ for Ansh Restaurant, Siwan, Bihar, India*
