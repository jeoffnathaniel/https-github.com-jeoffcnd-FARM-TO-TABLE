import Product from '../models/Product.js';
import { v4 as uuidv4 } from 'uuid';
import validator from 'validator';

function generateUniqueID(productName){
    if (!productName){ //check first if null 
      return null;
    }
  
    //make it lowercase 
    //remove whitespace characters with ''
    let removedSpaces = productName.replace(/\s+/g, '');
    let lowercaseProductName = removedSpaces.toLowerCase();
  
    const uid = uuidv4().substring(0,8); //get only 8 characters of the string 
  
    return lowercaseProductName+uid //return the uid 
  
  }

const getProductsByType = async (req, res) => {
    const productType  = req.params.type;

    if (!productType) {
        return res.json({ message: "No product type provided" });
    }

    let productTypeNum = 0; // default value if type is not crop or poultry
    if (productType == "crop" ){
        productTypeNum = 1;
    } else if ((productType == "poultry" )){
        productTypeNum = 2;
    }
    const products = await Product.find({ productType :  productTypeNum });
    if (products.length > 0) {
        return res.json(products);
    } else {
        return res.json({message: "No product existing"});
    }
}

const getProductById = async (req, res) => {
    // get product by ID
    const  productId  = req.params.id;
    
    // if no productId provided
    if (!productId) {
        return res.json({ message: "No product ID provided" });
    }

    // return product if found
    const product = await Product.findOne({ productId: productId });
    if (product) {
        return res.json(product);
    }

    else {
        return res.json({message: "No product existing"});
    }
};

const getProductByName = async (req, res) => {
    // get product by name
    const  {productName}  = req.query;
    
    // if no productName provided
    if (!productName) {
        return res.json({ message: "No product name provided" });
    }

    // return product/s if found
    const products = await Product.find({
        productName: { $regex: productName, $options: 'i' }
    }); // case insensitive - i is for ignore case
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

const getProducts = async (req, res) => {
    // default if there is no sortBy or order
    const { sortBy = 'productPrice', order = 'asc' } = req.query;

    // sort order : 1 for ascending, -1 for descending  
    const sortOrder = order === 'desc' ? -1 : 1;
    const sortObj = {};
    //sortby represents the field to sort by
    sortObj[sortBy] = sortOrder;

    try {
        const products = await Product.find().sort(sortObj);
        return res.json(products);
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching products', error: err.message });
    }
};

const saveProduct = async (req, res) => {
    try {
        console.log('Received product data:', req.body);
        
        // get product details
        const { productName, productDescription, productType, productQuantity, productPrice, productImage } = req.body;

        // all fields are required
        if (!productName || !productDescription || !productType || !productQuantity || !productPrice) {
            return res.json({ inserted: false, message: "Missing fields" });
        }

        if (!validator.isLength(productName, { min: 1, max:20 })) {
            console.log('Invalid product name length:', productName.length);
            return res.json({ inserted: false, message: "Product name must be between 1 and 20 characters" });
        }

        if (!validator.isLength(productDescription, { min: 1, max: 50 })) {
            console.log('Invalid product description length:', productDescription.length);
            return res.json({ inserted: false, message: "Product description must be between 1 and 50 characters" });
        }   

        const productId = generateUniqueID(productName);
        console.log('Generated productId:', productId);

        // create new Product
        const newProduct = new Product({ 
            productId, 
            productName, 
            productDescription, 
            productType, 
            productQuantity, 
            productPrice, 
            productImage 
        });

        console.log('Attempting to save product:', newProduct);
        
        try {
            const savedProduct = await newProduct.save();
            console.log('Product saved successfully:', savedProduct);
            return res.json({ inserted: true, product: savedProduct });
        } catch (dbError) {
            console.error('Database save error:', dbError);
            return res.status(500).json({ 
                inserted: false, 
                message: "Failed to save product to database",
                error: dbError.message 
            });
        }
    } catch (error) {
        console.error('Error in saveProduct:', error);
        return res.status(500).json({ 
            inserted: false, 
            message: "Internal server error",
            error: error.message 
        });
    }
};

const removeProduct = async (req, res) => {
    // delete by product ID (unique)
    const productId = req.params.id;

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
    const productId = req.params.id;
    const { productPrice, productQuantity } = req.body;

    if (!productId || productPrice === undefined || productQuantity === undefined) {
        return res.json({ inserted: false, message: "Missing fields" });
    }
    
    try {
        const product = await Product.findOne({ productId: productId });
        if (!product) {
            return res.json({ inserted: false, message: "Product not found" });
        }
        const updatedProduct = await Product.findOneAndUpdate(
            { productId: productId },
            { $set: { productPrice: productPrice, productQuantity: productQuantity } },
            { new: true, runValidators: true }
        );

        return res.json({ inserted: true, product: updatedProduct });
        
    } catch (error) {
        return res.json({ inserted: false, message: "Error updating product" });
    }
};

export { getProductById, getProductByName, getAllProducts, saveProduct, removeProduct, updateProduct, getProducts, getProductsByType };
