import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  transactionId: { type: String, required: true, unique: true },
  items: [
    {
      productId: { type: String, required: true, ref: 'Product' }, 
      productName: { type: String, required: true }, 
      quantity: { type: Number, required: true, min: 1 },
      itemTotalAmount: { type: Number, required: true, min: 0 }
    }
  ],
  orderStatus: { type: Number, enum: [0, 1, 2], default: 0 }, // 0: Pending, 1: Completed, 2: Canceled
  email: { type: String, required: true, ref: 'User' },
  dateOrdered: { type: Date, default: Date.now },
  time: { type: String, required: true },
  totalAmount: { type: Number, required: true, min: 0 }
});

// Enable virtuals in output
orderSchema.set('toObject', { virtuals: true });
orderSchema.set('toJSON', { virtuals: true });

// Virtual populate for products in items
orderSchema.virtual('items.productDetails', {
  ref: 'Product',
  localField: 'items.productId',
  foreignField: 'productId',
  justOne: true
});

// Virtual populate for user details
orderSchema.virtual('userDetails', {
  ref: 'User',
  localField: 'email',
  foreignField: 'email',
  justOne: true
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
