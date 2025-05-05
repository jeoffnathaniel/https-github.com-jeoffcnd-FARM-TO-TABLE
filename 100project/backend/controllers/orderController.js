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
    const transactionId = req.params.id;
    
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
        const orders = await Order.find();
        return res.json( orders );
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
    const { transactionId } = req.body;

    if (!transactionId) {
        return res.json({ message: "No transaction ID provided" });
    }

    const order = await Order.findOne({ transactionId: transactionId });

    if (!order) {
        return res.json({ message: "Order not found" });
    }

    if (order.orderStatus === 0) {
        
        const insufficientStock = [];

        // check if stocks are sufficient
        for (let item of order.items) {
            const product = await Product.findOne({ productId: item.productId });
    
            if (!product || product.productQuantity < item.quantity) {
                insufficientStock.push(item.productId);
            }
        }
    
        if (insufficientStock.length > 0) {
            return res.json({ message: "Insufficient stock for: " + insufficientStock.join(", ") });
        }
    
        try {
            // update item quantities
            for (let item of order.items) {
                const product = await Product.findOne({ productId: item.productId });
                product.productQuantity -= item.quantity;
                await product.save();
            }

            // update order status
            await Order.findOneAndUpdate(
                { transactionId },
                { $set: { orderStatus: 1 } },
                { new: true, runValidators: true }
            );

            return res.json({ message: "Order confirmed" });
        } catch (err) {
            return res.json({ message: "Error confirming order", error: err.message });
        }

    } else {
        return res.json({ message: "Order is not pending" });
    }
};
export { addOrder, getOrder, getOrdersByEmail, confirmOrder }