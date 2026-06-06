const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const router = express.Router();

/* REGISTER */
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword],
            (err, result) => {
                if (err) {
                    return res.status(500).json(err);
                }

                res.json({
                    message: 'User registered successfully'
                });
            }
        );
    } catch (error) {
        res.status(500).json(error);
    }
});

/* LOGIN */
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.query(
        'SELECT * FROM users WHERE email = ?',
        [email],
        async (err, results) => {

            if (err)
                return res.status(500).json(err);

            if (results.length === 0)
                return res.status(401).json({
                    message: 'Invalid credentials'
                });

            const user = results[0];

            const validPassword =
                await bcrypt.compare(password, user.password);

            if (!validPassword)
                return res.status(401).json({
                    message: 'Invalid credentials'
                });

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: '1d'
                }
            );

            res.json({
                token,
                role: user.role
            });
        }
    );
});

module.exports = router;

