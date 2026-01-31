const pool = require('../config/db');
const invoiceService = require('../services/invoiceGenerator');

// 1. PLACE ORDER (ACID Transaction + PDF Generation)
exports.placeOrder = async (req, res, next) => {
    const { userId, items } = req.body; 
    // items example: [{ productId: 1, quantity: 2 }]

    if (!items || items.length === 0) {
        return res.status(400).json({ message: "No items in order" });
    }

    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction(); // START TRANSACTION

        let totalAmount = 0;
        const orderItemsData = [];

        for (const item of items) {
            // Check Stock & Lock Row
            const [rows] = await connection.query(
                'SELECT price, stock_quantity FROM products WHERE id = ? FOR UPDATE',
                [item.productId]
            );

            if (rows.length === 0) {
                throw new Error(`Product ID ${item.productId} not found`);
            }

            const product = rows[0];

            if (product.stock_quantity < item.quantity) {
                throw new Error(`Not enough stock for Product ID ${item.productId}`);
            }

            // Deduct Stock
            await connection.query(
                'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?',
                [item.quantity, item.productId]
            );

            const priceAtPurchase = product.price;
            totalAmount += priceAtPurchase * item.quantity;

            orderItemsData.push({
                product_id: item.productId,
                quantity: item.quantity,
                price: priceAtPurchase
            });
        }

        // Create Order Header
        const [orderResult] = await connection.query(
            'INSERT INTO orders (user_id, total_amount) VALUES (?, ?)',
            [userId, totalAmount]
        );
        const newOrderId = orderResult.insertId;

        // Create Order Items
        for (const data of orderItemsData) {
            await connection.query(
                'INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)',
                [newOrderId, data.product_id, data.quantity, data.price]
            );
        }

        await connection.commit(); // COMMIT TRANSACTION

        // Generate PDF in Background
        invoiceService.generateInvoice(newOrderId, orderItemsData, totalAmount)
            .catch(err => console.error("Background PDF Error:", err));
        
        // Return Success Response
        res.status(201).json({ 
            message: "Order placed successfully!", 
            orderId: newOrderId,
            total: totalAmount 
        });

    } catch (error) {
        await connection.rollback(); // ROLLBACK ON ERROR
        next(error); 
    } finally {
        connection.release();
    }
};

// 2. GET ALL ORDERS (New Function)
exports.getAllOrders = async (req, res, next) => {
    try {
        const [rows] = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
        res.status(200).json({ message: "Orders retrieved!", orders: rows });
    } catch (error) {
        next(error);
    }
};