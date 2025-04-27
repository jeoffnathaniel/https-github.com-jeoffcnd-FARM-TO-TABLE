import express from 'express';
import { getSalesReport, getSalesReportByPeriod,getProductIncome, getUserCount, getTopProduct } from '../controllers/adminController.js';

const router = express.Router();
router.get('/sales/report', getSalesReport);
router.get('/sales/report', getSalesReportByPeriod);
router.get('/sales/report', getSalesReportByPeriod);
router.get('/sales/report', getSalesReportByPeriod);
router.get('/sales/product-income', getProductIncome);
router.get('/admin/users-count', getUserCount);
router.get('/sales/top-product', getTopProduct);

export default router;
