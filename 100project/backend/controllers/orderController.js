import Order from '../models/Order.js';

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
    const { items, orderStatus, email, dateOrdered, time, totalAmount } = req.body;

    // all fields are required
    if (!items || !orderStatus || !email || !dateOrdered || !time || !totalAmount) {
        return res.json({ inserted: false, message: "Missing fields" });
    }

    const transactionId = generateUniqueID(email);

    // create new order
    const newOrder = new Order({ transactionId, items, orderStatus, email, dateOrdered, time, totalAmount });
    await newOrder.save();
    return res.json({ inserted: true, order: newOrder });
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
    const { transactionId, orderStatus} = req.query;

    if (!transactionId || !orderStatus) {
        return res.json({ message: "No transaction ID or order status provided" });
    }

    if (orderStatus == 0) {
        const order = await Order.findOne({ transactionId });
        if (order) {
            order.orderStatus = 1; //confirmed the order status
            await order.save();
            const products = order.items.map(item => item.productId); //get the product id from the order
            const productQuantity = order.items.map(item => item.quantity); //get the quantity from the order
            products.forEach(async (productId, index) => {
                const product = await Product.findOne({ _id: productId }); //get the product from the database
                product.productQuantity -= productQuantity[index]; // decrease the quantity of the product
                await product.save();
            });
            return res.json({ message: "Order confirmed" });
        } else {
            return res.json({ message: "Order not found" });
        }
    }
}

export { addOrder, getOrder, getOrdersByEmail, confirmOrder }