async function addExpense() {
    const amount = document.getElementById('amount').value;
    const description = document.getElementById('description').value;
    const category = document.getElementById('category').value;

    const token = localStorage.getItem('token');

    await fetch('http://localhost:3000/expense/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': token   
        },
        body: JSON.stringify({ amount, description, category })
    });

    loadExpenses();
}

async function loadExpenses() {
    const token = localStorage.getItem('token');

    const res = await fetch('http://localhost:3000/expense/get', {
        headers: {
            'Authorization': token
        }
    });

    const data = await res.json();

    const list = document.getElementById('expenseList');
    list.innerHTML = '';

    data.expenses.forEach(exp => {
        const li = document.createElement('li');
        li.innerHTML = `${exp.amount} - ${exp.category} - ${exp.description}
        <button onclick="deleteExpense(${exp.id})">Delete Expense</button>`;
        list.appendChild(li);
    });
}

async function deleteExpense(id) {
    const token = localStorage.getItem('token');

    await fetch(`http://localhost:3000/expense/delete/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': token
        }
    });

    loadExpenses();
}


async function buyPremium() {
    const token = localStorage.getItem('token');

    const response = await fetch('http://localhost:3000/payment/premium', {
        method: 'POST',
        headers: {
            'Authorization': token
        }
    });

    const data = await response.json();

    const cashfree = new Cashfree();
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
        
        if (result.token) {
            localStorage.setItem('token', result.token);
        }
        alert(result.message);


    }).catch(() => {
        alert("TRANSACTION FAILED");
    });
}


loadExpenses();
