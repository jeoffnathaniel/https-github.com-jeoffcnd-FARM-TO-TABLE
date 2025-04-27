import Order from "../models/Order";

const getSalesReport = async (req, res) => {
    
    const orders = await Order.find({ orderStatus: 1 });
    
    let total = 0;
    for (let i = 0; i < orders.length; i++){
        // get the total of the orders
        total += orders[i].totalAmount;
    }

    res.json({totalSales: total})
}

const getSalesReportByPeriod = async (req, res) => {
    
    
}


const getProductIncome = async (req, res) => {

    const { productId } = req.query;

    if (!productId) {
        return res.status(400).json({ message: "Product id is required" });
    }

    const orders = await Order.find({ "items.productId": productId, orderStatus: 1 });

    let total = 0;
    for (let i = 0; i < orders.length; i++){
        
        for (let j = 0; j < orders[i].items.length; j++){
            if (orders[i].items[j].productId === productId) {
                // check mo lahat ng items mo sa given set of ordesrs mo if same ba sila ng id, then
                // add para makuha ung product total income (per item)
                total += orders[i].totalAmount;
            }
        }
        
    }

}

const getUserCount = async (req, res) => {
    // meron me ganito sa user (not sure if applicable or same ba siya pacheck nalng din hehe thanks)
    
}



const getTopProduct = async (req, res) => {
    
}



export { getSalesReport, getSalesReportByPeriod, getProductIncome, getUserCount, getTopProduct };