const express = require('express');
const db = require('../config/db');

const router = express.Router();

/* ADD TO CART */
router.post('/add', (req, res) => {

    const { user_id, food_id, quantity } = req.body;

    db.query(
        'INSERT INTO cart (user_id, food_id, quantity) VALUES (?, ?, ?)',
        [user_id, food_id, quantity],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: 'Item added to cart'
            });
        }
    );
});

/* VIEW CART */
router.get('/:userId', (req, res) => {

    db.query(
        `SELECT cart.id,
                foods.name,
                foods.price,
                foods.image,
                cart.quantity
         FROM cart
         JOIN foods ON cart.food_id = foods.id
         WHERE cart.user_id = ?`,
        [req.params.userId],
        (err, results) => {

            if (err)
                return res.status(500).json(err);

            res.json(results);
        }
    );
});

/* REMOVE ITEM */
router.delete('/:id', (req, res) => {

    db.query(
        'DELETE FROM cart WHERE id=?',
        [req.params.id],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: 'Item removed'
            });
        }
    );
});

module.exports = router;

