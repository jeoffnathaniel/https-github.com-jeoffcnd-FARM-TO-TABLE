import {
    getProducts,
    getProductsByType,
    getProductByName,
    getProductById,
    saveProduct,
    removeProduct,
    updateProduct
} from '../controllers/productController.js';

const router = (app) => {
    // get all products, with optional sorting
    app.get('/', getProducts); // /products?sortBy=price&order=asc

    app.get('/type/:type', getProductsByType); // /products/type/poultry

    // Get products by name (search)
    app.get('/search', getProductByName); 
    app.get('/:id', getProductById); // /products/12345

    app.post('/', saveProduct);
    app.delete('/:id', removeProduct);
    app.put('/:id', updateProduct);

}




export default router;