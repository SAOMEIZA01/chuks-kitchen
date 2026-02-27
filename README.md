# Chuks Kitchen – Food Ordering Backend API

## 📌 Project Overview

Chuks Kitchen is a digital food ordering platform designed for customers to:

- Register and verify accounts
- Browse available meals
- Add meals to cart
- Place orders
- Track order status

This project implements the backend logic and APIs required to power the system.

The goal of this deliverable is to demonstrate:

- Backend system thinking
- API design and implementation
- Edge case handling
- Logical order lifecycle modeling
- Clear technical documentation

---

## 🏗 System Architecture

The system follows a simple layered backend structure:

Frontend (Web/Mobile)
        ↓
Express API Server
        ↓
Controllers (Business Logic)
        ↓
In-Memory Data Store

### Key Design Decisions

- Express.js used for API routing.
- In-memory arrays used for data storage (for simplicity).
- Controllers separated from routes to maintain clean structure.
- Business logic implemented before responding to client.

In production, the in-memory store would be replaced with a real database.

---

## 📂 Project Structure

chuks-kitchen-backend/
│
├── server.js
├── data/
│ └── store.js
├── controllers/
| |── user-controller.js
| |── food-controller.js
| |── cart-controller.js
| |── order-controller.js
├── routes/
| |── user-routes.js
| |── food-routes.js
| |── cart-routes.js
| |── order-routes.js
└── README.md


---

## 🔌 API Endpoints

### 👤 User APIs

#### POST /api/signup
Registers a new user.

# Request:
```json
{
  "email": "john@mail.com"
}

# Response:
{
  "message": "User created. Verify OTP.",
  "userId": 1
}

### POST /api/verify

Verifies user account using OTP.

# Request:
{
  "userId": 1,
  "otp": "1234"
}

🍽 Food APIs
GET /api/foods

Returns all available food items.

POST /api/foods

Adds a new food item (Admin simulation).

🛒 Cart APIs
POST /api/cart/add

Adds food to user's cart.

GET /api/cart/:userId

Returns user's cart.

POST /api/cart/clear

Clears user's cart.

📦 Order APIs
POST /api/orders

Creates an order from user's cart.

Validates cart

Re-validates availability

Calculates total

Creates order

Clears cart

GET /api/orders/:id

Fetches order details.

PATCH /api/orders/:id/status

Updates order status.

🔄 Order Status Lifecycle

The order progresses through the following states:

Pending → Confirmed → Preparing → Out for Delivery → Completed

It may also be Cancelled from:

Pending

Confirmed

This lifecycle ensures proper tracking and operational clarity.

🧠 Flow Explanation
1️⃣ User Registration Flow

User submits email or phone.

Backend validates input.

Duplicate check performed.

User stored with isVerified = false.

OTP generated (mocked).

User verifies using OTP.

Account marked as verified.

2️⃣ Cart & Order Flow

When placing an order:

Backend fetches cart.

Checks if cart is empty.

Re-validates food availability.

Calculates total price.

Creates order with status = "Pending".

Clears cart.

Re-validation prevents overselling if food becomes unavailable after being added to cart.

⚠ Edge Case Handling

The system handles:

Duplicate email/phone → 409 Conflict

Invalid OTP → 400 Bad Request

Food unavailable → 400

Empty cart → 400

Order not found → 404

Missing required fields → 400

📌 Assumptions

OTP is mocked (static value: 1234)

No authentication system implemented

One cart per user

No real payment integration

In-memory storage only

📈 Scalability Considerations

If the system scales from 100 → 10,000+ users:

Replace in-memory storage with PostgreSQL or MongoDB

Implement JWT authentication

Add Redis caching

Add indexing for food and orders

Implement background jobs for order processing

Deploy behind load balancer

Add rate limiting and security middleware

🚀 How to Run the Project

Install dependencies:

npm install

Start server:

node server.js

Server runs on:

http://localhost:5000
🎯 Deliverable Objective

This implementation demonstrates:

Backend API structuring

Business logic modeling

Order lifecycle design

Edge case handling

Clear documentation for technical and non-technical teams

👨‍💻 Author

ABDULRAZAQ SHUAIBU – Trueminds Internship Deliverable 1