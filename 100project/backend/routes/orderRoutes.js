import express from 'express';
import { addOrder, getOrder, getOrdersByEmail, confirmOrder, getOrderCount, cancelOrder, cancelOrdersWithMissingProducts } from '../controllers/orderController.js';
import { getSalesReport, getSalesReportByPeriod, getProductIncome, getTopProduct } from '../controllers/adminController.js';
import { authMiddleware, adminMiddleware, customerMiddleware } from '../middleware/middleware.js';


const router = express.Router();

// for admins
router.get('/', /* authMiddleware, adminMiddleware, */ getOrdersByEmail); 
router.get('/count', /* authMiddleware, adminMiddleware, */ getOrderCount);
router.get('/:id', /* authMiddleware, adminMiddleware, */ getOrder); 
router.put('/confirm', /* authMiddleware, adminMiddleware, */ confirmOrder);
router.get('/sales/report', /* authMiddleware, adminMiddleware, */ getSalesReport); 
router.get('/sales/report/period', /* authMiddleware, adminMiddleware, */ getSalesReportByPeriod); 
router.get('/sales/product-income', /* authMiddleware, adminMiddleware, */ getProductIncome); 
router.get('/sales/top-product', /* authMiddleware, adminMiddleware, */ getTopProduct);
router.patch('/cancel/:transactionId', /* authMiddleware, customerMiddleware, */ cancelOrder);

// for customers
router.post('/addOrder', /* authMiddleware, customerMiddleware, */ addOrder);

// batch cancel
router.post('/cancel-missing', /* authMiddleware, adminMiddleware, */ cancelOrdersWithMissingProducts);

export default router;