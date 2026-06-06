const express = require('express');
const db = require('../config/db');

const router = express.Router();

/* GET ALL FOODS */

router.get('/', (req, res) => {
    db.query(
        'SELECT * FROM foods',
        (err, results) => {
            if (err)
                return res.status(500).json(err);

            res.json(results);
        }
    );
});

/* ADD FOOD */

router.post('/', (req, res) => {

    const {
        name,
        description,
        price,
        image
    } = req.body;

    db.query(
        'INSERT INTO foods(name, description, price, image) VALUES(?,?,?,?)',
        [name, description, price, image],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: 'Food added successfully'
            });
        }
    );
});

/* UPDATE FOOD */

router.put('/:id', (req, res) => {

    const { id } = req.params;

    const {
        name,
        description,
        price,
        image
    } = req.body;

    db.query(
        `UPDATE foods
         SET name=?, description=?, price=?, image=?
         WHERE id=?`,
        [name, description, price, image, id],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: 'Food updated successfully'
            });
        }
    );
});

/* DELETE FOOD */

router.delete('/:id', (req, res) => {

    const { id } = req.params;

    db.query(
        'DELETE FROM foods WHERE id=?',
        [id],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: 'Food deleted successfully'
            });
        }
    );
});

module.exports = router;
