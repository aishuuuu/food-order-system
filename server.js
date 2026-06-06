const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

/* MIDDLEWARE */

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

/* ROUTES */

app.use('/api/auth', authRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

/* DASHBOARD STATISTICS */

app.get('/api/dashboard', (req, res) => {

    db.query(
        `
        SELECT
            (SELECT COUNT(*) FROM users) AS totalUsers,
            (SELECT COUNT(*) FROM foods) AS totalFoods,
            (SELECT COUNT(*) FROM orders) AS totalOrders,
            (SELECT IFNULL(SUM(total_amount),0) FROM orders) AS revenue
        `,
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results[0]);
        }
    );

});

/* HOME */

app.get('/', (req, res) => {
    res.send('Food Order System API Running');
});

/* SERVER */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
