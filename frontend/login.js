document.getElementById('loginForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('http://localhost:3000/user/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            document.getElementById('message').innerText = data.message;
            return;
        }

        //  SAVE TOKEN
        localStorage.setItem('token', data.token);

        document.getElementById('message').innerText = data.message;

        //  REDIRECT
        window.location.href = "expense.html";

    } catch (error) {
        document.getElementById('message').innerText = 'Server error';
    }
});
