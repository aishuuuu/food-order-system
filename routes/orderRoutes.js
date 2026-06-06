const express = require('express');
const db = require('../config/db');

const router = express.Router();

/* PLACE ORDER */

router.post('/place', (req, res) => {

    const {
        user_id,
        total_amount,
        items
    } = req.body;

    db.query(
        'INSERT INTO orders (user_id, total_amount) VALUES (?, ?)',
        [user_id, total_amount],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            const orderId = result.insertId;

            items.forEach(item => {

                db.query(
                    `INSERT INTO order_items
                    (order_id, food_id, quantity, price)
                    VALUES (?, ?, ?, ?)`,
                    [
                        orderId,
                        item.food_id,
                        item.quantity,
                        item.price
                    ]
                );
            });

            res.json({
                message: 'Order placed successfully',
                orderId
            });
        }
    );
});

/* USER ORDERS */

router.get('/user/:userId', (req, res) => {

    db.query(
        `SELECT *
         FROM orders
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [req.params.userId],
        (err, results) => {

            if (err)
                return res.status(500).json(err);

            res.json(results);
        }
    );
});

/* ORDER DETAILS */

router.get('/:orderId', (req, res) => {

    db.query(
        `SELECT
            foods.name,
            foods.image,
            order_items.quantity,
            order_items.price
         FROM order_items
         JOIN foods
         ON order_items.food_id = foods.id
         WHERE order_items.order_id = ?`,
        [req.params.orderId],
        (err, results) => {

            if (err)
                return res.status(500).json(err);

            res.json(results);
        }
    );
});

/* ADMIN - ALL ORDERS */

router.get('/', (req, res) => {

    db.query(
        `SELECT
            orders.*,
            users.name
         FROM orders
         JOIN users
         ON orders.user_id = users.id
         ORDER BY orders.created_at DESC`,
        (err, results) => {

            if (err)
                return res.status(500).json(err);

            res.json(results);
        }
    );
});

/* UPDATE STATUS */

router.put('/:id/status', (req, res) => {

    const { status } = req.body;

    db.query(
        `UPDATE orders
         SET status = ?
         WHERE id = ?`,
        [status, req.params.id],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: 'Order status updated'
            });
        }
    );
});

module.exports = router;

