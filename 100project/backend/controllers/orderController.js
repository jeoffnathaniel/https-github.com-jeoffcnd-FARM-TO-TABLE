import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { v4 as uuidv4 } from 'uuid';

function generateUniqueID(email){
    if (!email){ //check first if null 
      return null;
    }
  
    //make it lowercase 
    //remove whitespace characters with ''
    let removedSpaces = email.replace(/\s+/g, '').substring(0, 5);
    let lowercaseEmail = removedSpaces.toLowerCase();
  
    const uid = uuidv4().substring(0,8); //get only 8 characters of the string 
    //console.log (uid);
  
    return lowercaseEmail+uid //return the uid 
  
  }

  const addOrder = async (req, res) => {
    // get order details
    const { items, email } = req.body;
    
    // items and email are required
    if (!items || !email) {
      return res.json({ inserted: false, message: "Missing fields" });
    }
  
    try {
      const totalAmount = await items.reduce(async (totalPromise, item) => {
        const total = await totalPromise;  
  
        const product = await Product.findOne({ productId: item.productId });
        
        if (!product) {
            throw new Error(`Product with id ${item.productId} not found`);
        }

        if (item.quantity > product.productQuantity) { // ordered item quantity should be <= stock
            return res.json({ message: "Not enough item stock" });
        }
  
        const x = product.productPrice;  
        return total + x * item.quantity;  
      }, Promise.resolve(0));  
  
      const orderStatus = 0;
      const now = new Date();
      const time = now.toLocaleTimeString(); 
  
      const transactionId = generateUniqueID(email);

      const newOrder = new Order({ transactionId, items, orderStatus, email, time, totalAmount });
      await newOrder.save();
      return res.json({ inserted: true, order: newOrder });
    } catch (err) {
      return res.status(500).json({ message: "Error creating order", error: err.message });
    }
  };
  
const getOrder = async (req, res) => {
    // get order by ID
    const { transactionId } = req.query;
    
    // if no transactionId provided
    if (!transactionId) {
        return res.json({ message: "No transaction ID provided" });
    }

    // return order if found
    const order = await Order.findOne({ transactionId });
    if (order) {
        return res.json(order);
    }

    else {
        return res.json({message: "No order existing"});
    }
};

const getOrdersByEmail = async (req, res) => {
    const { email } = req.query;

    if (!email) {
        return res.json({ message: "No email provided" });
    }

    try {
        const orders = await Order.find({ email });
        if (orders.length > 0) {
            return res.json(orders);
        } else {
            return res.json({ message: "No orders found for this email" });
        }
    } catch (err) {
        return res.status(500).json({ message: "Error fetching orders", error: err.message });
    }
};

const confirmOrder = async (req, res) => {
    const { transactionId } = req.query;

    if (!transactionId ) {
        return res.json({ message: "No transaction ID provided" });
    }

    const order = await Order.findOne({ transactionId: transactionId });

    if (!order) {
        return res.json({ message: "Order not found" });

    } 

    if (order.orderStatus == 0) {
        await Order.findOneAndUpdate(
            { transactionId: transactionId },      
            { $set: { orderStatus: 1 } },             
            { new: true, runValidators: true }             
          );
        const products = order.items.map(item => item.productId); //get the product id from the order
        const productQuantity = order.items.map(item => item.quantity); //get the quantity from the order
        products.forEach(async (productId, index) => {
            const product = await Product.findOne({ productId: productId }); //get the product from the database
            product.productQuantity -= productQuantity[index]; // decrease the quantity of the product
            await product.save();
        });
        return res.json({ message: "Order confirmed" });

    } else {
        return res.json({ message: "Order is not pending" });
    }
}

export { addOrder, getOrder, getOrdersByEmail, confirmOrder }