let currentPage = 1;
let limit = localStorage.getItem("expenseLimit") || 10;
let totalPages = 1;


const token = localStorage.getItem("token");

document.getElementById("limitSelect").value = limit;

// save preference
document.getElementById("limitSelect").addEventListener("change", () => {
  limit = document.getElementById("limitSelect").value;
  localStorage.setItem("expenseLimit", limit);
  currentPage = 1;
  loadPaginatedExpenses();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    loadPaginatedExpenses();
  }
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentPage < totalPages) {
    currentPage++;
    loadPaginatedExpenses();
  }
});


async function loadPaginatedExpenses() {
  const res = await fetch(
    `http://localhost:3000/expense/get?page=${currentPage}&limit=${limit}`,
    {
      headers: { Authorization: token }
    }
  );

  const data = await res.json();

  totalPages = Math.ceil(data.totalExpenses / limit);

renderExpenses(data.expenses);
updatePageInfo(currentPage, totalPages);
updateButtons();

}

function updateButtons() {
  document.getElementById("prevBtn").disabled = currentPage <= 1;
  document.getElementById("nextBtn").disabled = currentPage >= totalPages;
}


function renderExpenses(expenses) {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  expenses.forEach(exp => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${exp.amount} - ${exp.category} - ${exp.description}
      <button onclick="deleteExpense(${exp.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

function updatePageInfo(page, totalPages) {
  document.getElementById("pageInfo").innerText =
    `Page ${page} of ${totalPages}`;
}

loadPaginatedExpenses();
