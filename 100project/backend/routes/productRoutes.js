import {
    getProducts,
    getProductsByType,
    getProductByName,
    getProductById,
    saveProduct,
    removeProduct,
    updateProduct
} from '../controllers/productController.js';

import { authMiddleware, adminMiddleware } from '../middleware/middleware.js';

const router = (app) => {

    // for admins 
    app.post('/products/', authMiddleware, adminMiddleware, saveProduct);
    app.delete('/products/:id', authMiddleware, adminMiddleware, removeProduct);
    app.put('/products/:id', authMiddleware, adminMiddleware, updateProduct);
    

    // for customers (if meron add lang "authMiddleware, customerMiddleware,"")
    // siguro get orders ng customer 

    // for both
    // Get products by name (search)
    // get all products, with optional sorting
    app.get('/products', authMiddleware, getProducts); // /products?sortBy=price&order=asc
    app.get('/products/type/:type', authMiddleware, getProductsByType); // /products/type/poultry
    app.get('/products/search', authMiddleware, getProductByName); 
    app.get('/products/:id', authMiddleware, getProductById); // /products/12345
}



export default router;