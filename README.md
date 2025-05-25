🌱 FINAL PROJECT: FARM-TO-TABLE

Group Members:

Jeoff Nathaniel Conde
Athalia Lexine Marfil
Ashley Mark Sabandal

Section: C-#3L

🌱 Project Description

Farm-to-Table is a full-stack e-commerce platform designed for the Department of Agriculture (DA) to connect Filipino farmers directly with consumers. The application enables the DA to list agricultural products (crops or poultry), manage inventory, view sales reports, and fulfill customer orders. Customers can register, browse the catalog, manage a shopping cart, and place orders—enabling a transparent, farm-direct shopping experience.

🌱 Installation Guide

1. Clone the Repository
git clone https://github.com/CMSC-100-2S24-25-C3L/final-project-requirements-cmsc100-group4.git  
cd final-project-requirements-cmsc100-group4

3. Setup the Backend
cd server  
npm install  
Create a .env file inside the server folder with:
MONGODB_URI=your_mongodb_uri  
JWT_SECRET=your_jwt_secret  
PORT=5000

Run the backend and frontend server:
npm run dev  

3. Setup the Frontend
cd ../client  
npm install  
npm start


🌱 Customer
Register and log in using email
Browse products by type, name, price, or quantity
Add items to cart (with item count and total price)
Place orders (Cash on Delivery)
Cancel pending orders

🌱 Department of Agriculture (Admin)
Log in using a built-in account
Access admin dashboard
Manage product listings (add/edit/delete)
View/manage registered customer accounts
Confirm or cancel orders
Generate weekly, monthly, and annual sales reports

🌱 Key Features
User authentication & role-based access
Product inventory management
Dynamic sorting and filtering
Cart management with persistence
Order confirmation and cancellation
Sales reporting with time filters


🌱 How to Use

1. Clone the repo and install dependencies (see above).
2. Start backend and frontend servers.
3. Register as a customer or log in as admin.
4. Explore features depending on your role:
5. Customers: Shop and manage orders.
6. Admin: Oversee catalog, users, orders, and reports.
