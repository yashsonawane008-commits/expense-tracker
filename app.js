const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const balanceDisplay = document.getElementById('total-balance');

let expenses = JSON.parse(localStorage.getItem('savedExpenses')) || [];

function displayExpenses() {
    expenseList.innerHTML = '';
    
    let total = 0;
    
    // Notice we added 'index' here to keep track of which item is which
    expenses.forEach(function(expense, index) {
        const newListItem = document.createElement('li');
        
        // Added the .expense-right container and the Delete button
        newListItem.innerHTML = `
            <div class="expense-details">
                <span class="expense-name">${expense.name}</span>
                <span class="expense-meta">${expense.category} • ${expense.date} at ${expense.time}</span>
            </div>
            <div class="expense-right">
                <span class="expense-amount">₹${expense.amount}</span>
                <button class="delete-btn" onclick="deleteExpense(${index})">X</button>
            </div>
        `;
        
        expenseList.appendChild(newListItem);
        
        total += parseFloat(expense.amount);
    });

    balanceDisplay.innerText = total;
}

// NEW: Function to delete an expense when the 'X' is clicked
function deleteExpense(index) {
    // 1. Remove 1 item from the array at the specific index
    expenses.splice(index, 1);
    
    // 2. Save the newly updated array back to localStorage
    localStorage.setItem('savedExpenses', JSON.stringify(expenses));
    
    // 3. Refresh the screen to show the updated list and new total
    displayExpenses();
}

expenseForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const nameInput = document.getElementById('expense-name').value;
    const amountInput = document.getElementById('expense-amount').value;
    const categoryInput = document.getElementById('expense-category').value;

    const now = new Date();
    const currentDate = now.toLocaleDateString();
    const currentTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newExpense = {
        name: nameInput,
        amount: amountInput,
        category: categoryInput,
        date: currentDate,
        time: currentTime
    };

    expenses.push(newExpense);
    localStorage.setItem('savedExpenses', JSON.stringify(expenses));
    
    displayExpenses();

    document.getElementById('expense-name').value = '';
    document.getElementById('expense-amount').value = '';
    document.getElementById('expense-category').value = '';
});

displayExpenses();