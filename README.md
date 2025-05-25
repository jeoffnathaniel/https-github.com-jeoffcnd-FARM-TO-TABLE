## 🌱 FINAL PROJECT: FARM-TO-TABLE

👥 Group Members

Jeoff Nathaniel Conde <br/>
Athalia Lexine Marfil <br/>
Ashley Mark Sabandal <br/>
Section: C-#3L <br/>

<br/>

## Project Description 🌱 

Farm-to-Table is a full-stack e-commerce platform built for the Department of Agriculture (DA) to connect Filipino farmers directly with consumers.
<br/>


The application enables: 

DA (Admin) to list and manage agricultural products (crops or poultry), inventory, customer orders, and view sales reports.
Customers to register, browse the catalog, manage a shopping cart, and place orders—providing a transparent, farm-direct shopping experience.
<br/>

## Installation Guide 🌱 

Clone the Repository
git clone https://github.com/CMSC-100-2S24-25-C3L/final-project-requirements-cmsc100-group4.git
cd final-project-requirements-cmsc100-group4
<br/>

Setup the Backend
cd server
npm install
<br/>

Create a .env file inside the server folder with the following:
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
PORT=5000
<br/>

Run the backend:
npm run dev
<br/>


Setup the Frontend
cd ../client
npm install
npm run dev
<br/>


## Customer Features 🌱 
- Register and log in using email
- Browse products by type, name, price, or quantity
- Add items to cart (view item count and total price)
- Place orders (Cash on Delivery)
- Cancel pending orders
<br/>

## Department of Agriculture (Admin) Features 🌱 
- Log in using a built-in account
- Access admin dashboard
- Manage product listings (add/edit/delete)
- View/manage customer accounts
- Confirm or cancel customer orders
- Generate weekly, monthly, and annual sales reports
<br/>

## Key Features 🌱 

- User authentication with role-based access
- Product inventory management
- Dynamic sorting and filtering
- Cart management with persistence
- Order confirmation and cancellation
- Sales reporting with time filters
<br/>

## How to Use 🌱 

- Clone the repository and install dependencies (see above).
- Start both backend and frontend servers.
- Register as a customer or log in as admin.
- Use features based on your role:
- Customers: Shop, place/cancel orders.
- Admins: Manage catalog, users, orders, and reports.
<br/>
