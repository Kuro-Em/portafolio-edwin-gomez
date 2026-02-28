const inventoryBody = document.getElementById('inventory-body');
const addBtn = document.getElementById('add-btn');

let products = JSON.parse(localStorage.getItem('easyStock')) || [];

function renderInventory() {
    inventoryBody.innerHTML = '';

    products.forEach((product, index) => {
        const isLow = product.qty < 5;
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${product.name}</td>
            <td><strong>${product.qty}</strong> u.</td>
            <td>
                <span class="status ${isLow ? 'status-low' : 'status-ok'}">
                    ${isLow ? 'STOCK BAJO' : 'OK'}
                </span>
            </td>
            <td>
                <button class="action-btn btn-sell" onclick="sellProduct(${index})">Vender (-1)</button>
                <button class="action-btn btn-delete" onclick="deleteProduct(${index})">Eliminar</button>
            </td>
        `;
        inventoryBody.appendChild(row);
    });
    localStorage.setItem('easyStock', JSON.stringify(products));
}

addBtn.addEventListener('click', () => {
    const name = document.getElementById('prod-name').value;
    const qty = document.getElementById('prod-qty').value;

    if (name && qty) {
        products.push({ name, qty: parseInt(qty) });
        document.getElementById('prod-name').value = '';
        document.getElementById('prod-qty').value = '';
        renderInventory();
    } else {
        alert("Por favor completa los campos");
    }
});

window.sellProduct = (index) => {
    if (products[index].qty > 0) {
        products[index].qty -= 1;
        renderInventory();
    } else {
        alert("¡Producto agotado!");
    }
};

window.deleteProduct = (index) => {
    if(confirm("¿Seguro que deseas eliminar este producto?")) {
        products.splice(index, 1);
        renderInventory();
    }
};

renderInventory();