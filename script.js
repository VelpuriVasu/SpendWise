const form = document.getElementById('transaction-form');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const categoryInput = document.getElementById('category');
const filterCategory = document.getElementById('filter-category');

const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('total-income');
const expenseEl = document.getElementById('total-expense');
const listEl = document.getElementById('transaction-list');

// Load saved transactions from localStorage
let transactions = JSON.parse(localStorage.getItem('student_expenses')) || [];

function saveAndRender() {
  localStorage.setItem('student_expenses', JSON.stringify(transactions));
  renderTransactions();
  updateSummary();
}

function updateSummary() {
  const income = transactions
    .filter(tx => tx.type === 'income')
    .reduce((acc, tx) => acc + tx.amount, 0);

  const expense = transactions
    .filter(tx => tx.type === 'expense')
    .reduce((acc, tx) => acc + tx.amount, 0);

  const balance = income - expense;

  balanceEl.textContent = `₹${balance.toFixed(2)}`;
  incomeEl.textContent = `+₹${income.toFixed(2)}`;
  expenseEl.textContent = `-₹${expense.toFixed(2)}`;
}

function renderTransactions() {
  const selectedCategory = filterCategory.value;
  listEl.innerHTML = '';

  const filtered = selectedCategory === 'All'
    ? transactions
    : transactions.filter(tx => tx.category === selectedCategory);

  if (filtered.length === 0) {
    listEl.innerHTML = '<p style="text-align:center; color:#94a3b8; font-size:0.9rem;">No transactions found.</p>';
    return;
  }

  filtered.forEach(tx => {
    const li = document.createElement('li');
    li.classList.add(tx.type);

    const sign = tx.type === 'income' ? '+' : '-';

    li.innerHTML = `
      <div class="tx-info">
        <strong>${tx.title}</strong>
        <span>${tx.category} • ${tx.date}</span>
      </div>
      <div class="tx-right">
        <span style="font-weight:bold; color:${tx.type === 'income' ? '#16a34a' : '#dc2626'}">
          ${sign}₹${tx.amount.toFixed(2)}
        </span>
        <button class="delete-btn" onclick="deleteTransaction(${tx.id})">X</button>
      </div>
    `;
    listEl.appendChild(li);
  });
}

function addTransaction(e) {
  e.preventDefault();

  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) {
    alert('Please enter a valid positive amount.');
    return;
  }

  const newTx = {
    id: Date.now(),
    title: titleInput.value.trim(),
    amount: amount,
    type: typeInput.value,
    category: categoryInput.value,
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  };

  transactions.unshift(newTx);
  saveAndRender();
  form.reset();
}

function deleteTransaction(id) {
  transactions = transactions.filter(tx => tx.id !== id);
  saveAndRender();
}

form.addEventListener('submit', addTransaction);
filterCategory.addEventListener('change', renderTransactions);

// Initial render
saveAndRender();