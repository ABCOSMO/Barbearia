// Check Authentication
function checkAuth() {
    const sessionUser = sessionStorage.getItem('barbershop_user');
    const localUser = localStorage.getItem('barbershop_user');

    if (!sessionUser && !localUser) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Logout Function
function logout() {
    if (confirm('Deseja realmente sair?')) {
        sessionStorage.removeItem('barbershop_user');
        localStorage.removeItem('barbershop_user');
        window.location.href = 'login.html';
    }
}

// Initialize on page load
window.addEventListener('load', function() {
    if (!checkAuth()) return;

    updateCurrentDate();
    loadDashboardData();
    loadBookings();
    loadTopClients();
    initRevenueChart();
});

// Update Current Date
function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    dateElement.textContent = now.toLocaleDateString('pt-BR', options);
}

// Mock Data - Agendamentos
const mockBookings = [
    {
        id: 1,
        time: '09:00',
        client: 'Carlos Silva',
        service: 'Corte Clássico',
        barber: 'Roberto Santos',
        value: 50.00,
        status: 'confirmed'
    },
    {
        id: 2,
        time: '09:30',
        client: 'João Pedro',
        service: 'Barba & Bigode',
        barber: 'Fernando Costa',
        value: 40.00,
        status: 'confirmed'
    },
    {
        id: 3,
        time: '10:00',
        client: 'Lucas Martins',
        service: 'Estilo Executivo',
        barber: 'Carlos Silva',
        value: 120.00,
        status: 'pending'
    },
    {
        id: 4,
        time: '10:30',
        client: 'Rafael Souza',
        service: 'Corte Clássico',
        barber: 'Roberto Santos',
        value: 50.00,
        status: 'confirmed'
    },
    {
        id: 5,
        time: '11:00',
        client: 'André Lima',
        service: 'Tratamentos',
        barber: 'Pedro Oliveira',
        value: 80.00,
        status: 'confirmed'
    },
    {
        id: 6,
        time: '11:30',
        client: 'Bruno Costa',
        service: 'Coloração',
        barber: 'Marcos Souza',
        value: 90.00,
        status: 'pending'
    },
    {
        id: 7,
        time: '14:00',
        client: 'Felipe Santos',
        service: 'Corte Clássico',
        barber: 'Fernando Costa',
        value: 50.00,
        status: 'confirmed'
    },
    {
        id: 8,
        time: '14:30',
        client: 'Gustavo Alves',
        service: 'Barba & Bigode',
        barber: 'Roberto Santos',
        value: 40.00,
        status: 'confirmed'
    },
    {
        id: 9,
        time: '15:00',
        client: 'Henrique Dias',
        service: 'Estilo Executivo',
        barber: 'Carlos Silva',
        value: 120.00,
        status: 'confirmed'
    },
    {
        id: 10,
        time: '15:30',
        client: 'Igor Ferreira',
        service: 'Corte Infantil',
        barber: 'Pedro Oliveira',
        value: 40.00,
        status: 'pending'
    },
    {
        id: 11,
        time: '16:00',
        client: 'Juliano Rocha',
        service: 'Tratamentos',
        barber: 'Marcos Souza',
        value: 80.00,
        status: 'confirmed'
    },
    {
        id: 12,
        time: '16:30',
        client: 'Leonardo Pinto',
        service: 'Corte Clássico',
        barber: 'Fernando Costa',
        value: 50.00,
        status: 'confirmed'
    }
];

// Mock Data - Top Clients
const mockTopClients = [
    {
        rank: 1,
        name: 'Carlos Silva',
        visits: 28,
        totalSpent: 1680.00
    },
    {
        rank: 2,
        name: 'João Pedro Oliveira',
        visits: 24,
        totalSpent: 1440.00
    },
    {
        rank: 3,
        name: 'Lucas Martins',
        visits: 22,
        totalSpent: 1760.00
    },
    {
        rank: 4,
        name: 'Rafael Souza',
        visits: 20,
        totalSpent: 1200.00
    },
    {
        rank: 5,
        name: 'André Lima Santos',
        visits: 18,
        totalSpent: 1440.00
    }
];

// Load Dashboard Data
function loadDashboardData() {
    // Calculate stats
    const totalRevenue = mockBookings.reduce((sum, booking) => sum + booking.value, 0);
    const confirmedBookings = mockBookings.filter(b => b.status === 'confirmed').length;
    const pendingBookings = mockBookings.filter(b => b.status === 'pending').length;
    const totalClients = mockTopClients.reduce((sum, client) => sum + client.visits, 0);

    // Update stats
    document.getElementById('monthlyRevenue').textContent = formatCurrency(14025.00);
    document.getElementById('todayBookings').textContent = mockBookings.length;
    document.getElementById('totalClients').textContent = 187;
    document.getElementById('pendingBookings').textContent = pendingBookings;
}

// Load Bookings Table
function loadBookings(filter = 'all') {
    const tbody = document.getElementById('bookingsTableBody');
    let bookings = mockBookings;

    // Apply filter
    if (filter !== 'all') {
        bookings = mockBookings.filter(b => b.status === filter);
    }

    // Clear table
    tbody.innerHTML = '';

    // Populate table
    bookings.forEach(booking => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><span class="time-badge">${booking.time}</span></td>
            <td><strong class="text-white">${booking.client}</strong></td>
            <td>${booking.service}</td>
            <td>${booking.barber}</td>
            <td><strong class="text-warning">${formatCurrency(booking.value)}</strong></td>
            <td>
                <span class="badge-status ${booking.status}">
                    ${booking.status === 'confirmed' ? 'Confirmado' : 'Pendente'}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-outline-warning me-1" onclick="viewBooking(${booking.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="cancelBooking(${booking.id})">
                    <i class="fas fa-times"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });

    // Empty state
    if (bookings.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-5">
                    <div class="empty-state">
                        <i class="fas fa-calendar-times"></i>
                        <p class="mt-3">Nenhum agendamento encontrado</p>
                    </div>
                </td>
            </tr>
        `;
    }
}

// Filter Bookings
function filterBookings(filter) {
    // Update active button
    document.querySelectorAll('.btn-filter').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Reload bookings with filter
    loadBookings(filter);
}

// Load Top Clients
function loadTopClients() {
    const container = document.getElementById('topClientsContainer');
    container.innerHTML = '';

    mockTopClients.forEach(client => {
        const card = document.createElement('div');
        card.className = 'client-card';
        card.innerHTML = `
            <div class="client-rank">${client.rank}</div>
            <div class="client-info">
                <div class="client-name">${client.name}</div>
                <div class="client-visits">
                    <i class="fas fa-calendar-check"></i> ${client.visits} visitas
                </div>
            </div>
            <div class="client-total">${formatCurrency(client.totalSpent)}</div>
        `;
        container.appendChild(card);
    });
}

// Initialize Revenue Chart
function initRevenueChart() {
    const ctx = document.getElementById('revenueChart').getContext('2d');

    // Mock data for last 30 days
    const last30Days = [];
    const revenues = [];
    
    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        last30Days.push(date.getDate() + '/' + (date.getMonth() + 1));
        
        // Random revenue between 300 and 700
        revenues.push(Math.floor(Math.random() * 400) + 300);
    }

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: last30Days,
            datasets: [{
                label: 'Faturamento Diário',
                data: revenues,
                borderColor: '#d4af37',
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointBackgroundColor: '#d4af37',
                pointBorderColor: '#0a0a0a',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1a1a1a',
                    titleColor: '#fff',
                    bodyColor: '#b0b0b0',
                    borderColor: '#d4af37',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return 'R$ ' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: '#2a2a2a',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#b0b0b0',
                        maxRotation: 0,
                        autoSkip: true,
                        maxTicksLimit: 10
                    }
                },
                y: {
                    grid: {
                        color: '#2a2a2a',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#b0b0b0',
                        callback: function(value) {
                            return 'R$ ' + value;
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// View Booking Details
function viewBooking(id) {
    const booking = mockBookings.find(b => b.id === id);
    if (booking) {
        alert(`Detalhes do Agendamento #${id}

Cliente: ${booking.client}
Horário: ${booking.time}
Serviço: ${booking.service}
Barbeiro: ${booking.barber}
Valor: ${formatCurrency(booking.value)}
Status: ${booking.status === 'confirmed' ? 'Confirmado' : 'Pendente'}`);
    }
}

// Cancel Booking
function cancelBooking(id) {
    if (confirm('Deseja realmente cancelar este agendamento?')) {
        const booking = mockBookings.find(b => b.id === id);
        if (booking) {
            booking.status = 'cancelled';
            loadBookings();
            alert('Agendamento cancelado com sucesso!');
        }
    }
}

// Format Currency
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Prevent back button after logout
window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        checkAuth();
    }
});

// Auto refresh every 30 seconds
setInterval(function() {
    if (checkAuth()) {
        loadDashboardData();
        loadBookings();
    }
}, 30000);
