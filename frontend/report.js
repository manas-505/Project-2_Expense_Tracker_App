const token = localStorage.getItem("token");
const isPremium = localStorage.getItem("isPremium") === "true";

const downloadBtn = document.getElementById("downloadBtn");

if (!isPremium) {
  downloadBtn.disabled = true;
  downloadBtn.innerText = "Premium Only";
}

let expenses = [];

async function fetchExpenses() {
  try {
    const res = await fetch("http://localhost:3000/expense/get", {
      headers: {
        Authorization: token
      }
    });

    const data = await res.json();
    expenses = data.expenses;

    renderExpenses(expenses);
    renderYearlyReport(expenses);

  } catch (err) {
    alert("Failed to load expenses");
    console.error(err);
  }
}

fetchExpenses();


function renderExpenses(data) {
  const tbody = document.querySelector("#expenseTable tbody");
  tbody.innerHTML = "";

  data.forEach(exp => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${new Date(exp.createdAt).toLocaleDateString()}</td>
      <td>${exp.description}</td>
      <td>${exp.category}</td>
      <td>${exp.income || 0}</td>
      <td>${exp.amount}</td>
    `;

    tbody.appendChild(row);
  });
}


function filterExpenses(type) {
  const today = new Date();

  return expenses.filter(exp => {
    const expDate = new Date(exp.createdAt);

    if (type === "daily") {
      return expDate.toDateString() === today.toDateString();
    }

    if (type === "weekly") {
      const diff = (today - expDate) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    }

    if (type === "monthly") {
      return (
        expDate.getMonth() === today.getMonth() &&
        expDate.getFullYear() === today.getFullYear()
      );
    }
  });
}

document.getElementById("filterType").addEventListener("change", (e) => {
  const filtered = filterExpenses(e.target.value);
  renderExpenses(filtered);
});

function renderYearlyReport(data) {
  const tbody = document.querySelector("#yearlyTable tbody");
  tbody.innerHTML = "";

  const summary = {};

  data.forEach(exp => {
    const month = new Date(exp.createdAt)
      .toLocaleString("default", { month: "long" });

    if (!summary[month]) {
      summary[month] = { income: 0, expense: 0 };
    }

    summary[month].expense += exp.amount;
    summary[month].income += exp.income || 0;
  });

  for (let month in summary) {
    const savings = summary[month].income - summary[month].expense;

    tbody.innerHTML += `
      <tr>
        <td>${month}</td>
        <td>${summary[month].income}</td>
        <td>${summary[month].expense}</td>
        <td>${savings}</td>
      </tr>
    `;
  }
}


downloadBtn.addEventListener("click", () => {
  if (!isPremium) return;

  let csv = "Date,Description,Category,Income,Expense\n";

  expenses.forEach(exp => {
    csv += `${exp.createdAt},${exp.description},${exp.category},${exp.income || 0},${exp.amount}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "expense-report.csv";
  a.click();
});
