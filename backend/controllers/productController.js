const pool = require('../config/db');

exports.getAllProducts = async (req, res, next) => {
    try {
        const [rows] = await pool.query('SELECT * FROM products');
        res.status(200).json({ products: rows });
    } catch (error) {
        next(error);
    }
};