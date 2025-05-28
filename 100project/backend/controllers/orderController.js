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

//   const addOrder = async (req, res) => {
//     // get order details
//     const { items, email } = req.body;
    
//     // items and email are required
//     if (!items || !email) {
//       return res.json({ inserted: false, message: "Missing fields" });
//     }
  
//       try {
        
          
//       const totalAmount = await items.reduce(async (totalPromise, item) => {
//         const total = await totalPromise;  
  
//         const product = await Product.findOne({ productId: item.productId });
        
//         if (!product) {
//             throw new Error(`Product with id ${item.productId} not found`);
//         }

//         if (item.quantity > product.productQuantity) { // ordered item quantity should be <= stock
//             return res.json({ message: "Not enough item stock" });
//         }
  
//         const x = product.productPrice;  
//         return total + x * item.quantity;  
//       }, Promise.resolve(0));  
  
//       const orderStatus = 0;
//       const now = new Date();
//       const time = now.toLocaleTimeString(); 
  
//       const transactionId = generateUniqueID(email);

//       const newOrder = new Order({ transactionId, items, orderStatus, email, time, totalAmount });
//         const savedOrder = await newOrder.save();
        
//         res.status(201).json({
//             message: 'Order placed successfully',
//             order: savedOrder
//         });
        

//     } catch (err) {
//         res.status(500).json({
//           message: 'Failed to place order',
//           error: err.message
//         });
//       }
//     };

const addOrder = async (req, res) => {
    // Get order details
    const { items, email } = req.body;

    // items and email are required
    if (!items || !email) {
        return res.status(400).json({ inserted: false, message: "Missing fields" });
    }

    try {
        // Calculate the total amount asynchronously
        let totalAmount = 0;
        
        for (const item of items) {
            // Find the product based on productId
            const product = await Product.findOne({ productId: item.productId });

            if (!product) {
                console.error(`Product with id ${item.productId} not found`);
                return res.status(404).json({ message: `Product with id ${item.productId} not found` });
            }

            console.log('Product found:', product);

            // Check if the requested quantity is available in stock
            if (item.quantity > product.productQuantity) {
                console.error(`Not enough stock for product ${item.productId}. Available: ${product.productQuantity}, Ordered: ${item.quantity}`);
                return res.status(400).json({ message: "Not enough item stock" });
            }
            item.productName = product.productName;

            // Calculate the total price for this item and add it to the totalAmount
            totalAmount += product.productPrice * item.quantity;

            item.itemTotalAmount = product.productPrice * item.quantity;
        }

        console.log('Total Amount:', totalAmount);

        // Generate the transaction ID
        const orderStatus = 0; // Order status: 0 means Pending
        const now = new Date();
        const time = now.toLocaleTimeString();
        
        const transactionId = generateUniqueID(email);

        // Create a new order
        const newOrder = new Order({
            transactionId, 
            items, 
            orderStatus, 
            email, 
            time, 
            totalAmount
        });

        // Save the order in the database
        const savedOrder = await newOrder.save();

        // Respond with success
        res.status(201).json({
            message: 'Order placed successfully',
            order: savedOrder
        });

    } catch (err) {
        console.error('Error placing order:', err.message);
        res.status(500).json({
            message: 'Failed to place order',
            error: err.message
        });
    }
};
  
const cancelOrder = async (req, res) => {
    const { transactionId } = req.params;

    if (!transactionId) {
        return res.status(400).json({ message: "No transaction ID provided" });
    }

    try {
        const order = await Order.findOne({ transactionId });

        if (!order) { // hindi mo makta ung transaction id, ibig sabihin walang order na ganon
            return res.status(404).json({ message: "Order not found" });
        }

        
        if (order.orderStatus !== 0) { // dapat 0, if hindi bawal icancel
            return res.status(400).json({ message: "Only pending orders can be canceled" });
        }

        // dito na ung pag update
        const updatedOrder = await Order.findOneAndUpdate(
            { transactionId }, // hanapin mo ung transaction id
            { $set: { orderStatus: 2 } }, // gawin mong 2, canceled
            { new: true, runValidators: true } // k
        );

        return res.json({ message: "Order canceled successfully", order: updatedOrder });

    } catch (err) {
        return res.status(500).json({ message: "Error canceling order", error: err.message });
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
    const order = await Order.findOne({ transactionId }).populate('items.productDetails').populate('userDetails').lean({ virtuals: true });
    if (order) {
        return res.json(order);
    }

    else {
        return res.json({message: "No order existing"});
    }
};
const getOrdersByEmail = async (req, res) => {
    const { email } = req.query;

    console.log(email);
    
    try {
        let orders;

        if (!email) {
            // If no email provided, fetch all orders and populate productDetails
            orders = await Order.find().populate('items.productDetails').populate('userDetails').lean({ virtuals: true });
        } else {
            // If email is provided, fetch orders by email and populate productDetails
            orders = await Order.find({ email }).populate('items.productDetails').populate('userDetails').lean({ virtuals: true });
        }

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

    const order = await Order.findOne({ transactionId: transactionId }).populate('items.productDetails');

    if (!order) {
        return res.json({ message: "Order not found" });
    }

    if (order.orderStatus === 0) {
        
    
        const nullProducts = [];
        // check if products are not null
        for (let item of order.items) {
            
            if (!item.productDetails) {
                nullProducts.push(item.productId);
            }
        }
        if (nullProducts.length > 0) {
            await Order.findOneAndUpdate(
                { transactionId },
                { $set: { orderStatus: 2 } }, // 2 = Canceled
                { new: true, runValidators: true }
            );
            return res.json({ message: "Order canceled due to non-existing product/s: " + nullProducts.join(", ") });
        }
        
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

const getOrderCount = async (req, res) => {
    const { status } = req.query;

    let orderCount;

    if (!status) {
        orderCount = await Order.countDocuments();
    } 
    else {
        orderCount = await Order.countDocuments({orderStatus: status});
    }
    res.json(orderCount);
}

// batch cancel orders with missing products
const cancelOrdersWithMissingProducts = async (req, res) => {
    try {
        const orders = await Order.find({ orderStatus: 0 }).populate('items.productDetails');
        let canceledCount = 0;
        for (const order of orders) {
            const hasMissing = order.items.some(item => !item.productDetails);
            if (hasMissing) {
                await Order.findOneAndUpdate(
                    { transactionId: order.transactionId },
                    { $set: { orderStatus: 2 } },
                    { new: true, runValidators: true }
                );
                canceledCount++;
            }
        }
        res.json({ message: `Canceled ${canceledCount} orders with missing products.` });
    } catch (err) {
        res.status(500).json({ message: 'Error canceling orders with missing products', error: err.message });
    }
};

export { addOrder, getOrder, getOrdersByEmail, confirmOrder, getOrderCount , cancelOrder, cancelOrdersWithMissingProducts }