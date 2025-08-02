
function getReservas() {
    return JSON.parse(localStorage.getItem('reservas')) || [];
}

function saveReserva(reserva) {
    const reservas = getReservas();
    const index = reservas.findIndex(r => r.id === reserva.id);
    if (index >= 0) {
        reservas[index] = reserva;
    } else {
        reservas.push(reserva);
    }
    localStorage.setItem('reservas', JSON.stringify(reservas));
}

function deleteReserva(id) {
    let reservas = getReservas();
    reservas = reservas.filter(r => r.id !== id);
    localStorage.setItem('reservas', JSON.stringify(reservas));
}

function findReservaById(id) {
    const reservas = getReservas();
    return reservas.find(r => r.id === id);
}
