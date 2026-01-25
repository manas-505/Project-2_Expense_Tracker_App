const Order = require('../models/Order');
const cashfreeService = require('../services/cashfreeService');
const jwt = require('jsonwebtoken');


exports.buyPremium = async (req, res) => {
    try {
        const user = req.user;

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
        res.status(500).json({ message: 'Payment initiation failed' });
    }
};




exports.paymentStatus = async (req, res) => {
    try {
        const { orderId } = req.body;

        const payments = await cashfreeService.fetchPayment(orderId);

        if (payments[0].payment_status === 'SUCCESS') {
            await Order.update(
                { status: 'SUCCESSFUL' },
                { where: { orderId } }
            );

            await req.user.update({ isPremium: true });

            const newToken = jwt.sign(
                {
                    userId: req.user.id,
                    isPremium: true
                },
                process.env.JWT_SECRET
            );

            return res.json({
                message: 'Transaction successful',
                token: newToken
            });
        } else {
            await Order.update(
                { status: 'FAILED' },
                { where: { orderId } }
            );

            return res.json({ message: 'Transaction failed' });
        }

    } catch {
        res.status(500).json({ message: 'Payment verification failed' });
    }
};

