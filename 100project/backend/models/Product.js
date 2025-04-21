import mongoose from 'mongoose';


const productSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  productName: { type: String, required: true },
  productDescription: { type: String, required: true },
  productType: { type: Number, enum: [1, 2], required: true }, 
  productQuantity: { type: Number, required: true, min: 0 }
});

const Product = mongoose.model('Product', productSchema);
export default Product;

