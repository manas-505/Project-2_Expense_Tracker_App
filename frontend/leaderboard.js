async function showLeaderboard() {
    const token = localStorage.getItem('token');

    const res = await fetch('http://localhost:3000/user/leaderboard', {
        headers: {
            'Authorization': token
        }
    });

    const data = await res.json();

    const leaderboard = document.getElementById('leaderboard');
    leaderboard.innerHTML = '';

    if (!res.ok) {
        leaderboard.innerHTML = `<li>${data.message}</li>`;
        return;
    }

    data.leaderboard.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `Name - ${user.name} Total Expense - ${user.totalExpense || 0}`;
        leaderboard.appendChild(li);
    });
}
