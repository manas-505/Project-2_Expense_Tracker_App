
let cashfree;

window.onload = function () {
    cashfree = Cashfree({
        mode: "sandbox" 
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

        // CASHFREE v3 CHECKOUT WITH REDIRECT
        cashfree.checkout({
            paymentSessionId: data.paymentSessionId,
            redirectTarget: "_self"   // redirects to return_url after payment
        });

    } catch (err) {
        console.error(err);
        alert('Something went wrong');
    }
}
