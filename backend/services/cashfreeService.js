const { Cashfree, CFEnvironment } = require("cashfree-pg");

const cashfree = new Cashfree(
    CFEnvironment.SANDBOX,
    process.env.CASHFREE_APP_ID,
    process.env.CASHFREE_SECRET_KEY
);

exports.createOrder = async (orderId) => {
    const request = {
        order_amount: 1,
        order_currency: "INR",
        order_id: orderId,
        customer_details: {
            customer_id: "user_" + orderId,
            customer_phone: "9999999999"
        },
        order_meta: {
        return_url: `http://localhost:3000/payment-success.html?order_id=${orderId}`
    }
    };

    const response = await cashfree.PGCreateOrder(request);
    return response.data;
};

exports.fetchPayment = async (orderId) => {
    const response = await cashfree.PGOrderFetchPayments(orderId);
    return response.data;
};
