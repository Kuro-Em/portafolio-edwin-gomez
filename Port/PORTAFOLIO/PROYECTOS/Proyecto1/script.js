// 1. Variables y Selección de Elementos
const form = document.getElementById('budget-form');
const list = document.getElementById('expenses-list');
const totalDisplay = document.getElementById('total-amount');

// 2. Cargar datos desde LocalStorage al iniciar (o empezar con arreglo vacío)
let expenses = JSON.parse(localStorage.getItem('myExpenses')) || [];

// 3. Función para renderizar (mostrar) la lista en el HTML
function renderExpenses() {
    list.innerHTML = '';
    let total = 0;

    expenses.forEach((expense, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${expense.name}</strong> - $${expense.value} (${expense.category})</span>
            <button class="delete-btn" onclick="deleteExpense(${index})">Eliminar</button>
        `;
        list.appendChild(li);
        total += parseInt(expense.value);
    });

    totalDisplay.innerText = `$${total.toLocaleString()}`;
    // Guardar en LocalStorage cada vez que se renderiza
    localStorage.setItem('myExpenses', JSON.stringify(expenses));
}

// 4. Función para agregar un gasto
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('item-name').value;
    const value = document.getElementById('item-value').value;
    const category = document.getElementById('item-category').value;

    const newExpense = { name, value, category };
    expenses.push(newExpense);

    form.reset();
    renderExpenses();
});

// 5. Función para eliminar un gasto
window.deleteExpense = function(index) {
    expenses.splice(index, 1);
    renderExpenses();
};

// Ejecutar al cargar la página
renderExpenses();