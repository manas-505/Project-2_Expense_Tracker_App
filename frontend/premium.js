let cashfree;

window.onload = function () {
    cashfree = Cashfree({
        mode: "sandbox" // or "production"
    });
};

async function buyPremium() {
    try {
        const token = localStorage.getItem('token');

        if (!token) {
            alert('Please login again');
            return;
        }

        const response = await fetch('http://localhost:3000/payment/premium', {
            method: 'POST',
            headers: {
                'Authorization': token
            }
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Payment initiation failed');
            return;
        }

        // ✅ CASHFREE v3 CHECKOUT
        cashfree.checkout({
            paymentSessionId: data.paymentSessionId
        }).then(async () => {

            const verify = await fetch('http://localhost:3000/payment/status', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': token
                },
                body: JSON.stringify({ orderId: data.orderId })
            });

            const result = await verify.json();
            alert(result.message);

        }).catch((err) => {
            console.error(err);
            alert("TRANSACTION FAILED");
        });

    } catch (err) {
        console.error(err);
        alert('Something went wrong');
    }
}
