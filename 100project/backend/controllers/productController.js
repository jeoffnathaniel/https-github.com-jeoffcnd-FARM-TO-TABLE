import Product from '../models/Product.js';


const getProductById = async (req, res) => {
    // get product by ID
    const { productId } = req.query;
    
    // if no productId provided
    if (!productId) {
        return res.json({ message: "No product ID provided" });
    }

    // return product if found
    const product = await Product.findOne({ productId });
    if (product) {
        return res.json(product);
    }

    else {
        return res.json({message: "No product existing"});
    }
};

const getProductByName = async (req, res) => {
    // get product by ID
    const { productName } = req.query;
    
    // if no productName provided
    if (!productName) {
        return res.json({ message: "No product name provided" });
    }

    // return product/s if found
    const products = await Product.find({ productName });
    if (products.length > 0) {
        return res.json(products);
    }

    else {
        return res.json({message: "No product existing"});
    }
};

const getAllProducts = async (req, res) => {
    // get all products
    const products = await Product.find();
    res.json(products);
};

const saveProduct = async (req, res) => {
    // get product details
    const { productId, productName, productDescription, productType, productQuantity } = req.body;

    // all fields are required
    if (!productId || !productName || !productDescription || !productType || !productQuantity) {
        return res.json({ inserted: false, message: "Missing fields" });
    }

    if (await Product.findOne({ productId })) {
        // no duplicate productId allowed
        return res.json({ inserted: false, message: "Product already exists" });
    }
    
    // create new Product
    const newProduct = new Product({ productId, productName, productDescription, productType, productQuantity });
    await newProduct.save();
    return res.json({ inserted: true, product: newProduct });
};

const removeProduct = async (req, res) => {

    // delete by product ID (unique)
    const { productId } = req.body;

    // if no productId provided
    if (!productId) {
        return res.json({ message: "No product ID provided" });
    }

    const result = await Product.deleteOne({ productId }); 
    
    if (result.deletedCount != 0) { 
        // deleted
        return res.json({ deleted: true });
    }
    else {
        // not deleted
        return res.json({ deleted: false, message: "Product not found" });
    }
};

const updateProduct = async (req, res) => {

};

export { getProductById, getProductByName, getAllProducts, saveProduct, removeProduct, updateProduct };
