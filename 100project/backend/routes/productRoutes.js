import express from 'express';
import {
    getProducts,
    getProductsByType,
    getProductByName,
    getProductById,
    saveProduct,
    removeProduct,
    updateProduct,
    getAllProducts
} from '../controllers/productController.js';

import { authMiddleware, adminMiddleware } from '../middleware/middleware.js';

const router = express.Router();

// Test route to get all products
router.get('/all', getAllProducts);

// for admins 
router.post('/', /* authMiddleware, adminMiddleware, */ saveProduct);
router.put('/:id', /* authMiddleware, adminMiddleware, */ updateProduct);
router.delete('/:id', /* authMiddleware, adminMiddleware, */ removeProduct);

// for customers (if meron add lang "authMiddleware, customerMiddleware,"")

// for both
// Get products by name (search)
// get all products, with optional sorting
router.get('/', /* authMiddleware, */ getProducts);
router.get('/type/:type', /* authMiddleware, */ getProductsByType);
router.get('/search', /* authMiddleware, */ getProductByName);
router.get('/:id', /* authMiddleware, */ getProductById);

export default router;