import express from 'express';
import { addOrder, getOrder, getOrdersByEmail, confirmOrder } from '../controllers/orderController.js';
import { getSalesReport, getSalesReportByPeriod, getProductIncome, getTopProduct } from '../controllers/adminController.js';
import { authMiddleware, adminMiddleware, customerMiddleware } from '../middleware/middleware.js';

const router = express.Router();

// for admins
router.get('/confirmOrder', /* authMiddleware, adminMiddleware, */ confirmOrder);
router.get('/getOrdersByEmail', /* authMiddleware, adminMiddleware, */ getOrdersByEmail);
router.get('/getOrder', /* authMiddleware, adminMiddleware, */ getOrder);
router.get('/sales/report', /* authMiddleware, adminMiddleware, */ getSalesReport);
router.get('/sales/report', /* authMiddleware, adminMiddleware, */ getSalesReportByPeriod);
router.get('/sales/product-income', /* authMiddleware, adminMiddleware, */ getProductIncome);
router.get('/sales/top-product', /* authMiddleware, adminMiddleware, */ getTopProduct);

// for customers
router.post('/addOrder', /* authMiddleware, customerMiddleware, */ addOrder);

export default router;