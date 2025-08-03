# 🛒 Full-Stack Product Catalogue App

A responsive full-stack web application to manage a product catalogue, built with:

- **Frontend**: React.js + React Router + Hooks
- **Backend**: Node.js, Express.js
- **Database**: MongoDB + Mongoose
- **API Testing**: Postman
- **Features**: Full CRUD, review system, responsive UI

---

## 📁 Project Structure

product-catalogue/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── productController.js
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProductList.js
│   │   ├── pages/
│   │   │   ├── AddItem.js
│   │   │   └── ViewItems.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── README.md
└── .gitignore


---

## 🚀 Features

- View, add, edit, delete products (CRUD)
- Star-based rating system
- In-stock/out-of-stock status
- Add customer reviews
- Responsive UI with form validation
- React Router navigation
- RESTful Express API with MongoDB integration

---

## ⚙️ Technologies Used

### Front-End
- React.js (Hooks, Router)
- Axios for API calls
- HTML + CSS

### Back-End
- Node.js + Express.js
- MongoDB (via Mongoose)
- CORS, body-parser middleware
- dotenv for environment variables

---

## 🔌 API Endpoints

| Method | Endpoint                     | Description                  |
|--------|------------------------------|------------------------------|
| GET    | `/api/products`              | Fetch all products           |
| GET    | `/api/products/:id`          | Fetch a single product       |
| POST   | `/api/products`              | Create a new product         |
| PUT    | `/api/products/:id`          | Update an existing product   |
| DELETE | `/api/products/:id`          | Delete a product             |
| POST   | `/api/products/:id/reviews`  | Add a product review         |

Tested using **Postman**.

---

## 🧪 Setup Instructions

### 1. Clone the repository

```bash
git clone <your - repo-url>
cd product-catalogue
