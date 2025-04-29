import { addOrder, getOrder, getOrdersByEmail, confirmOrder } from '../controllers/orderController.js';
import { getSalesReport, getSalesReportByPeriod,getProductIncome, getTopProduct } from '../controllers/adminController.js';
import { authMiddleware, adminMiddleware, customerMiddleware } from '../middleware/middleware.js';

const router = (app) => {
    // for admins
    app.get('/orders/confirmOrder', authMiddleware, adminMiddleware, confirmOrder);
    app.get('/orders/getOrdersByEmail', authMiddleware, adminMiddleware, getOrdersByEmail);
    app.get('/orders/getOrder', authMiddleware, adminMiddleware, getOrder);
    app.get('/orders/sales/report', authMiddleware, adminMiddleware, getSalesReport);
    app.get('/orders/sales/report', authMiddleware, adminMiddleware, getSalesReportByPeriod);
    app.get('/orders/sales/product-income', authMiddleware, adminMiddleware, getProductIncome);
    app.get('/orders/sales/top-product', authMiddleware, adminMiddleware, getTopProduct);


    // for customers
    app.post('/orders/addOrder', authMiddleware, customerMiddleware, addOrder);


    // for both (if meron, tanggalin lang yung customerMiddleware or adminMiddleware)
    
}


export default router;