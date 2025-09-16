let total = 0;

function addExpense() {
  const name = document.getElementById('expenseName').value;
  const amount = parseFloat(document.getElementById('expenseAmount').value);

  if (name === '' || isNaN(amount) || amount <= 0) {
    alert('Please enter valid expense name and amount');
    return;
  }

  total += amount;

  const list = document.getElementById('expensesList');
  const item = document.createElement('div');
  item.className = 'expense-item';
  item.innerHTML = `<span>${name}</span><span>$${amount.toFixed(2)}</span>`;
  list.appendChild(item);

  document.getElementById('totalAmount').textContent = `Total: $${total.toFixed(2)}`;

  document.getElementById('expenseName').value = '';
  document.getElementById('expenseAmount').value = '';
}
