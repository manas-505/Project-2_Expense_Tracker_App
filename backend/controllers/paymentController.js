const User = require('../models/User');
const Order = require('../models/Order');
const cashfreeService = require('../services/cashfreeService');
const jwt = require('jsonwebtoken');


exports.buyPremium = async (req, res) => {
    try {
        
        const userId = req.user.id || req.user.userId;

        if (!userId) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({ message: "User not found in DB" });
        }

        const orderId = `ORDER_${Date.now()}`;

        await Order.create({
            orderId,
            status: 'PENDING',
            UserId: user.id
        });

        const response = await cashfreeService.createOrder(orderId);

        res.status(201).json({
            paymentSessionId: response.payment_session_id,
            orderId: orderId
        });

    } catch (err) {
        console.log("BUY PREMIUM ERROR:", err);
        res.status(500).json({ message: 'Payment initiation failed' });
    }
};



exports.paymentStatus = async (req, res) => {
    try {
        const { orderId } = req.body;

        console.log("ORDER ID FROM FRONTEND:", orderId);

        const order = await Order.findOne({ where: { orderId } });

        console.log("ORDER FOUND:", order ? order.toJSON() : null);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        const payments = await cashfreeService.fetchPayment(orderId);

        console.log("CASHFREE PAYMENTS:", payments);

        if (payments[0].payment_status === "SUCCESS") {

            await order.update({ status: "SUCCESSFUL" });

            console.log("USER ID FROM ORDER:", order.UserId);

            const user = await User.findByPk(order.UserId);

            console.log("USER FOUND:", user ? user.toJSON() : null);

            if (!user) {
                return res.status(404).json({ message: "User not found from order" });
            }

            user.isPremium = true;
            await user.save();

            console.log("USER UPDATED TO PREMIUM");

            const newToken = jwt.sign(
                { userId: user.id, isPremium: true },
                process.env.JWT_SECRET,
                { expiresIn: "7d" }
            );

            return res.json({
                message: "Transaction successful",
                token: newToken
            });

        } else {
            await order.update({ status: "FAILED" });
            return res.json({ message: "Transaction failed" });
        }

    } catch (error) {
        console.log("PAYMENT STATUS ERROR:", error);
        return res.status(500).json({ message: "Payment verification failed" });
    }
};
