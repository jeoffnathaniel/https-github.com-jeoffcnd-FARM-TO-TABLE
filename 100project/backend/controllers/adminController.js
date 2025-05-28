import Order from "../models/Order.js";
import Product from "../models/Product.js";

const getSalesReport = async (req, res) => {

    const orders = await Order.find({ orderStatus: 1 }).populate('items.productDetails');
    const items = []

    let total = 0;
    for (let i = 0; i < orders.length; i++) {
        // get the total of the orders
        total += orders[i].totalAmount;
    }

    orders.forEach(order => {
        order.items.forEach(item => {
            const productName = item.productDetails == null ? `${item.productName} (Product Deleted)` : item.productDetails.productName;
            items.push({ productName: productName, quantity: item.quantity, income: item.itemTotalAmount, productId: item.productId, transactionId: order.transactionId })
        });

    });

    // reduce by period and id with total quantity and income 
    const reducedItems = Object.values(
        items.reduce((acc, item) => {
            const key = `${item.period}-${item.productId}`;
            if (!acc[key]) {
                acc[key] = { ...item };
            } else {
                acc[key].quantity += item.quantity;
                acc[key].income += item.income;
            }
            return acc;
        }, {})
    );

    res.json({ totalSales: total, items: reducedItems })
}

const getSalesReportByPeriod = async (req, res) => {
    const { period } = req.query;

    let orders = await Order.find({ orderStatus: 1 }).populate('items.productDetails');
    const grouped = {}
    const totalByPeriod = {}
    const items = []

    if (period === 'daily') {
        try {
            orders = await Order.aggregate([
                {
                    $group: {
                        _id: {
                            $dateToString: { format: "%Y-%m-%d", date: "$dateOrdered" }
                        },
                        totalAmount: { $sum: "$totalAmount" },
                        count: { $sum: 1 }
                    }
                },
                { $sort: { _id: 1 } }
            ]);

            return res.json(orders);

        } catch (error) {
            return res.status(500).json({ message: 'Server Error', error });
        }
    }

    else if (period === 'weekly') {

        orders.forEach(order => {
            const date = order.dateOrdered;

            const day = date.getDay(); // 0 - 6 sunday - saturday

            const weekStart = new Date(date); // start of the week that it belongs to
            weekStart.setDate(weekStart.getDate() - day);

            const weekEnd = new Date(weekStart); // end of the week that it belongs to
            weekEnd.setDate(weekEnd.getDate() + 6);

            const formatDate = (d) => {
                const options = { year: 'numeric', month: 'short', day: 'numeric' };
                return d.toLocaleDateString('en-US', options);
            };

            const key = `${formatDate(weekStart)} - ${formatDate(weekEnd)}`; // week range that it belongs to

            if (!grouped[key]) {
                grouped[key] = [];
            }
            grouped[key].push(order.totalAmount);

            order.items.forEach(item => {
                const productName = item.productDetails == null ? `${item.productName} (Product Deleted)` : item.productDetails.productName;
                items.push({ period: key, productName: productName, quantity: item.quantity, income: item.itemTotalAmount, productId: item.productId, transactionId: order.transactionId })
            });

        });



    } else if (period === 'monthly') {

        orders.forEach(order => {
            const date = order.dateOrdered;

            const monthNames = [
                "January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"
            ];

            const month = date.getMonth();
            const year = date.getFullYear();

            const key = `${monthNames[month]} ${year}`;

            if (!grouped[key]) {
                grouped[key] = [];
            }
            grouped[key].push(order.totalAmount);

            order.items.forEach(item => {
                const productName = item.productDetails == null ? `${item.productName} (Product Deleted)` : item.productDetails.productName;
                items.push({ period: key, productName: productName, quantity: item.quantity, income: item.itemTotalAmount, productId: item.productId, transactionId: order.transactionId })
            });

        });

    } else if (period === 'yearly') {
        orders.forEach(order => {
            const date = order.dateOrdered;

            const year = date.getFullYear();

            const key = `${year}`;

            if (!grouped[key]) {
                grouped[key] = [];
            }
            grouped[key].push(order.totalAmount);

            order.items.forEach(item => {
                const productName = item.productDetails == null ? `${item.productName} (Product Deleted)` : item.productDetails.productName;
                items.push({ period: key, productName: productName, quantity: item.quantity, income: item.itemTotalAmount, productId: item.productId, transactionId: order.transactionId })
            });

        });

    } else {
        return res.status(400).json({ message: 'Invalid period specified' });
    }

    // reduce by period and id with total quantity and income 
    const reducedItems = Object.values(
        items.reduce((acc, item) => {
            const key = `${item.period}-${item.productId}`;
            if (!acc[key]) {
                acc[key] = { ...item };
            } else {
                acc[key].quantity += item.quantity;
                acc[key].income += item.income;
            }
            return acc;
        }, {})
    );

    for (const key in grouped) {
        if (grouped.hasOwnProperty(key)) {
            const value = grouped[key];
            const total = value.reduce((sum, amount) => sum + amount, 0); // total per group
            totalByPeriod[key] = total;

        }
    }

    reducedItems.forEach(item => {
        item.periodTotal = totalByPeriod[item.period];
    })


    res.json({ totalSalesByPeriod: totalByPeriod, items: reducedItems, grouped })

}


const getProductIncome = async (req, res) => {

    const { productId } = req.query;

    if (!productId) {
        return res.status(400).json({ message: "Product id is required" });
    }

    const product = await Product.findOne({ productId });
    if (!product) {
        return res.json({ message: "No product existing" });
    }

    const itemPrice = product.productPrice;

    const orders = await Order.find({ orderStatus: 1 });

    let total = 0;
    for (let i = 0; i < orders.length; i++) {

        for (let j = 0; j < orders[i].items.length; j++) {
            if (orders[i].items[j].productId === productId) {
                // check mo lahat ng items mo sa given set of ordesrs mo if same ba sila ng id, then
                // add para makuha ung product total income (per item)

                total += orders[i].items[j].quantity * itemPrice;
            }
        }

    }

    res.json({ totalSales: total })

}

const getTopProduct = async (req, res) => {
    const products = await Product.find()// get all products

    let productCounts = [] // lagay number of purchashed per product

    for (let k = 0; k < products.length; k++) { // loop thru each product

        const orders = await Order.find({ orderStatus: 1 }); // get all successful orders

        let count = 0;
        for (let i = 0; i < orders.length; i++) {
            for (let j = 0; j < orders[i].items.length; j++) { // check if the product is in the order items
                if (orders[i].items[j].productId === products[k].productId) {
                    count += orders[i].items[j].quantity; // add the product's order quantity
                }
            }

        }
        productCounts.push({ productId: products[k].productId, count: count, productName: products[k].productName });
    }

    let topproduct = null; // wala pa initially
    let highest = 0; // walang product
    for (let i = 0; i < productCounts.length; i++) { // loop, hanapin ung pinaka malaki then get the index
        if (productCounts[i].count > highest) {
            // if mas malaki ung chinecheck mo atm, palitan highest
            highest = productCounts[i].count;
            topproduct = productCounts[i].productName;  // get the product id nung index na yon
        }
    }

    res.json({ topproduct });// yon pasa

}



export { getSalesReport, getSalesReportByPeriod, getProductIncome, getTopProduct };