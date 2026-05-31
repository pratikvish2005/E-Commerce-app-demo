# PRD - E-Commerce Web Application

## 1. Project Overview

### Project Name

**E-Commerce Web Application**

### Description

Build a basic full-stack e-commerce web application where users can browse products, add products to cart, place orders, and admins can manage products and orders.

The application should provide a responsive, clean, and beginner-friendly shopping experience while demonstrating real-world full-stack concepts such as authentication, APIs, database integration, CRUD operations, and role-based access.

---

## 2. Objectives

### Primary Goals

* Learn full-stack development structure
* Understand frontend-backend integration
* Practice authentication and authorization
* Implement product management system
* Learn order tracking workflow
* Work with database operations (CRUD)

### Expected Outcome

By completing this project, users should understand:

* API development
* Authentication flow
* Database integration
* State management
* Responsive UI implementation
* Order lifecycle handling

---

## 3. Tech Stack

### Frontend

* React.js (Recommended)
* HTML
* CSS / Tailwind CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

Choose one:

* MongoDB (Recommended for beginners)
* MySQL
* PostgreSQL

### Authentication

* JWT Authentication
* Password hashing using bcrypt

---

## 4. User Roles

### 1. User

Can:

* Register/Login
* Browse products
* Search products
* View product details
* Add items to cart
* Remove items from cart
* Place orders
* View order history

### 2. Admin

Can:

* Add products
* Edit products
* Delete products
* Manage inventory
* View all orders
* Update order status

---

## 5. Core Features

### 5.1 Authentication System

#### User Registration

Fields:

* Name
* Email
* Password

#### Login

Features:

* Secure login
* JWT authentication
* Session persistence

#### Role-Based Access

Roles:

* User
* Admin

Only admins can access dashboard routes.

---

### 5.2 Product Management

Admin should be able to:

#### Add Product

Fields:

* Product Name
* Description
* Price
* Category
* Stock Quantity
* Product Image URL

#### Update Product

* Edit product information

#### Delete Product

* Remove product

#### View Products

Display:

* Image
* Name
* Price
* Category
* Availability

---

### 5.3 Product Catalog

Users can:

* Browse products
* Search products
* Filter by category
* View product details

Product Card Includes:

* Product Image
* Product Name
* Price
* Add to Cart Button

---

### 5.4 Shopping Cart

Users can:

* Add products to cart
* Increase/decrease quantity
* Remove items
* View total price

Cart Details:

* Product Name
* Quantity
* Price
* Total Cost

---

### 5.5 Checkout System

Features:

* Order summary
* Delivery information form
* Place order button

Fields:

* Full Name
* Address
* Phone Number

Order Status:

* Pending
* Processing
* Delivered

---

### 5.6 Order Tracking

Users can:

* View order history
* Track order status

Admin can:

* Change order status

---

## 6. Pages Structure

### Public Pages

1. Home Page
2. Login Page
3. Register Page
4. Product Details Page

### User Pages

5. Cart Page
6. Checkout Page
7. My Orders Page
8. Profile Page

### Admin Pages

9. Admin Dashboard
10. Manage Products
11. Manage Orders

---

## 7. API Endpoints

### Auth APIs

POST `/api/auth/register`

POST `/api/auth/login`

GET `/api/auth/profile`

---

### Product APIs

GET `/api/products`

GET `/api/products/:id`

POST `/api/products`

PUT `/api/products/:id`

DELETE `/api/products/:id`

---

### Cart APIs

POST `/api/cart/add`

DELETE `/api/cart/remove/:id`

GET `/api/cart`

---

### Order APIs

POST `/api/orders`

GET `/api/orders/my-orders`

GET `/api/orders`

PUT `/api/orders/:id`

---

## 8. Database Models

### User Model

Fields:

* id
* name
* email
* password
* role

---

### Product Model

Fields:

* id
* name
* description
* price
* image
* category
* stock

---

### Order Model

Fields:

* id
* userId
* products
* totalPrice
* shippingAddress
* status
* createdAt

---

## 9. UI/UX Requirements

### Design Style

* Modern
* Clean
* Minimal
* Responsive

### Responsive Support

* Mobile
* Tablet
* Desktop

### UI Components

* Navbar
* Footer
* Product Cards
* Search Bar
* Cart Sidebar
* Forms
* Dashboard Tables
* Buttons
* Toast Notifications
* Loading States

---

## 10. Folder Structure

frontend/
├── src/
│ ├── components/
│ ├── pages/
│ ├── services/
│ ├── context/
│ ├── routes/
│ └── assets/

backend/
├── controllers/
├── routes/
├── middleware/
├── models/
├── config/
├── utils/

---

## 11. Validation Rules

* Email must be valid
* Password minimum 6 characters
* Product price > 0
* Quantity cannot be negative
* Required fields cannot be empty

---

## 12. Security Requirements

* Password hashing
* JWT authentication
* Protected routes
* Role-based authorization
* Input validation

---

## 13. Future Improvements (Optional)

* Payment Gateway Integration
* Wishlist
* Product Reviews
* Coupon System
* Dark Mode
* Email Notifications
* Product Ratings
* Real-time inventory updates

---

## 14. Success Criteria

Project is successful if:

* Users can login/register
* Products can be added and managed
* Cart works properly
* Orders can be placed
* Admin can manage orders
* Responsive UI works across devices
* APIs function correctly
