import express from 'express';
import { addOrder, getOrder, getOrdersByEmail, confirmOrder } from '../controllers/orderController.js';
import { getSalesReport, getSalesReportByPeriod, getProductIncome, getTopProduct } from '../controllers/adminController.js';
import { authMiddleware, adminMiddleware, customerMiddleware } from '../middleware/middleware.js';

const router = express.Router();

// for admins
router.get('/orders/confirmOrder', /* authMiddleware, adminMiddleware, */ confirmOrder);
router.get('/orders/getOrdersByEmail', /* authMiddleware, adminMiddleware, */ getOrdersByEmail);
router.get('/orders/getOrder', /* authMiddleware, adminMiddleware, */ getOrder);
router.get('/orders/sales/report', /* authMiddleware, adminMiddleware, */ getSalesReport);
router.get('/orders/sales/report', /* authMiddleware, adminMiddleware, */ getSalesReportByPeriod);
router.get('/orders/sales/product-income', /* authMiddleware, adminMiddleware, */ getProductIncome);
router.get('/orders/sales/top-product', /* authMiddleware, adminMiddleware, */ getTopProduct);

// for customers
router.post('/orders/addOrder', /* authMiddleware, customerMiddleware, */ addOrder);

export default router;