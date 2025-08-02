const form = document.getElementById('product-form');
const nameInput = document.getElementById('name');
const categoryInput = document.getElementById('category');
const priceInput = document.getElementById('price');
const idInput = document.getElementById('product-id');
const tableBody = document.getElementById('product-table-body');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const cliente = nameInput.value.trim();
    const actividad = categoryInput.value.trim();
    const fechaHora = priceInput.value.trim();

    if (!cliente || !actividad || !fechaHora) return;

    const reserva = {
        id: idInput.value || Date.now().toString(),
        cliente,
        actividad,
        fechaHora
    };

    saveReserva(reserva);
    logger.log(`Reserva guardada: ${JSON.stringify(reserva)}`);
    renderTable();
    form.reset();
    idInput.value = '';
});

function editProduct(id) {
    const reserva = findReservaById(id);
    if (!reserva) return;

    nameInput.value = reserva.cliente;
    categoryInput.value = reserva.actividad;
    priceInput.value = reserva.fechaHora;
    idInput.value = reserva.id;
}

function renderTable() {
    const reservas = getReservas();
    tableBody.innerHTML = '';

    reservas.forEach(reserva => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${reserva.cliente}</td>
            <td>${reserva.actividad}</td>
            <td>${reserva.fechaHora}</td>
            <td class="actions">
                <button class="edit-btn" onclick="editProduct('${reserva.id}')">Editar</button>
                <button class="delete-btn" onclick="handleDelete('${reserva.id}')">Eliminar</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function handleDelete(id) {
    if (confirm('¿Estás seguro de que deseas eliminar esta reserva?')) {
        deleteReserva(id);
        logger.log(`Reserva eliminada con ID: ${id}`);
        renderTable();
    }
}

document.getElementById('search').addEventListener('input', function () {
    const term = this.value.toLowerCase();
    const reservas = getReservas();
    const filtered = reservas.filter(r =>
        r.cliente.toLowerCase().includes(term) ||
        r.actividad.toLowerCase().includes(term)
    );
    renderFilteredTable(filtered);
});

function renderFilteredTable(data) {
    tableBody.innerHTML = '';
    data.forEach(reserva => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${reserva.cliente}</td>
            <td>${reserva.actividad}</td>
            <td>${reserva.fechaHora}</td>
            <td class="actions">
                <button class="edit-btn" onclick="editProduct('${reserva.id}')">Editar</button>
                <button class="delete-btn" onclick="handleDelete('${reserva.id}')">Eliminar</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

renderTable();
