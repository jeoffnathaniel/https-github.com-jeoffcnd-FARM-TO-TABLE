import { addOrder, getOrder, getOrdersByEmail, confirmOrder } from '../controllers/orderController';

const router = (app) => {
    app.post('/addOrder', addOrder);
    app.get('/getOrder', getOrder);
    app.get('/getOrdersByEmail', getOrdersByEmail);
    app.get('/confirmOrder', confirmOrder);
}

export default router;