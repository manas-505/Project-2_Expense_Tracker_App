document.getElementById('forgotForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;

    try {
        const res = await axios.post('http://localhost:3000/password/forgotpassword', {
            email
        });

        document.getElementById('message').innerText = res.data.message;

    } catch (err) {
        document.getElementById('message').innerText = err.response.data.message;
    }
});
