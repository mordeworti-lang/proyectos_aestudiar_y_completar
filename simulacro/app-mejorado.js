// ========== CONFIGURACIÓN ==========
const CONFIG = {
    useJsonServer: false,
    apiUrl: 'http://localhost:3000',
    deliveryFee: 2.00
};

// ========== ESTADO GLOBAL ==========
let state = {
    currentUser: null,
    users: [],
    menuItems: [],
    orders: [],
    cart: []
};

// ========== IMÁGENES DE COMIDA (Unsplash) ==========
const FOOD_IMAGES = {
    'Classic Beef Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    'Double Bacon': 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop',
    'Chicken Burger': 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop',
    'Veggie Burger': 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop',
    'Golden Fries': 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop',
    'Onion Rings': 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop',
    'Cola Zero': 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop',
    'Iced Coffee': 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=300&fit=crop',
    'Lemonade': 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=400&h=300&fit=crop',
    'Donut Slice': 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop',
    'Pepperoni Slice': 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    'Margherita Pizza': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    'BBQ Chicken Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'
};

// ========== DATOS INICIALES ==========
function initializeDefaultData() {
    if (state.menuItems.length === 0) {
        state.menuItems = [
            { id: 1, name: 'Classic Beef Burger', price: 12.50, category: 'Burgers', description: 'Jugosa carne con topping fresco' },
            { id: 2, name: 'Double Bacon', price: 15.99, category: 'Burgers', description: 'Doble carne con tocino crujiente' },
            { id: 3, name: 'Chicken Burger', price: 11.99, category: 'Burgers', description: 'Pollo a la parrilla con salsa especial' },
            { id: 4, name: 'Veggie Burger', price: 10.50, category: 'Burgers', description: 'Deliciosa hamburguesa vegetariana' },
            { id: 5, name: 'Golden Fries', price: 5.99, category: 'Sides', description: 'Papas fritas doradas y crujientes' },
            { id: 6, name: 'Onion Rings', price: 6.50, category: 'Sides', description: 'Aros de cebolla empanizados' },
            { id: 7, name: 'Cola Zero', price: 2.50, category: 'Drinks', description: 'Refresco de cola sin azúcar' },
            { id: 8, name: 'Iced Coffee', price: 4.50, category: 'Drinks', description: 'Café helado delicioso' },
            { id: 9, name: 'Lemonade', price: 3.50, category: 'Drinks', description: 'Limonada natural refrescante' },
            { id: 10, name: 'Donut Slice', price: 4.50, category: 'Desserts', description: 'Dona dulce glaseada' },
            { id: 11, name: 'Pepperoni Slice', price: 5.99, category: 'Pizza', description: 'Pizza clásica de pepperoni' },
            { id: 12, name: 'Margherita Pizza', price: 14.99, category: 'Pizza', description: 'Pizza italiana tradicional' },
            { id: 13, name: 'BBQ Chicken Pizza', price: 16.99, category: 'Pizza', description: 'Pizza con pollo BBQ' }
        ];
        saveToStorage();
    }
}

// ========== COMPONENTE: Card de Comida ==========
function createFoodCard(item) {
    const imageUrl = FOOD_IMAGES[item.name] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop';
    
    return `
        <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
            <div class="card food-card shadow-sm h-100">
                <div class="position-relative">
                    <img src="${imageUrl}" class="food-card-img" alt="${item.name}">
                    <span class="category-badge">${item.category}</span>
                </div>
                <div class="card-body food-card-body">
                    <h5 class="food-card-title">${item.name}</h5>
                    <p class="food-card-description">${item.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="food-card-price">$${item.price.toFixed(2)}</span>
                        <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">
                            <i class="fas fa-plus"></i> Agregar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ========== COMPONENTE: Item del Carrito ==========
function createCartItem(cartItem) {
    const item = state.menuItems.find(m => m.id === cartItem.id);
    const imageUrl = FOOD_IMAGES[item.name] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop';
    
    return `
        <div class="cart-item">
            <img src="${imageUrl}" class="cart-item-img" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="decreaseQuantity(${item.id})">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="px-2 fw-bold">${cartItem.quantity}</span>
                <button class="qty-btn" onclick="increaseQuantity(${item.id})">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="btn btn-sm btn-danger ms-2" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

// ========== COMPONENTE: Card de Pedido ==========
function createOrderCard(order) {
    const statusClass = `status-${order.status}`;
    const statusText = {
        'pendiente': 'Pendiente',
        'preparando': 'Preparando',
        'listo': 'Listo',
        'entregado': 'Entregado'
    }[order.status] || order.status;
    
    return `
        <div class="card order-card mb-3">
            <div class="card-body">
                <div class="order-header">
                    <div>
                        <h5>Pedido #${order.id}</h5>
                        <small class="text-muted">${new Date(order.date).toLocaleString('es')}</small>
                    </div>
                    <span class="order-status ${statusClass}">${statusText}</span>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="d-flex justify-content-between mb-2">
                            <span>${item.quantity}x ${item.name}</span>
                            <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="border-top pt-2 mt-2">
                    <div class="d-flex justify-content-between fw-bold">
                        <span>Total</span>
                        <span class="text-success">$${order.total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ========== COMPONENTE: Card de Estadística (Admin) ==========
function createStatCard(icon, value, label, colorClass) {
    return `
        <div class="col-12 col-sm-6 col-lg-3">
            <div class="stat-card ${colorClass}">
                <div class="stat-card-icon">
                    <i class="fas fa-${icon}"></i>
                </div>
                <div class="stat-card-value">${value}</div>
                <div class="stat-card-label">${label}</div>
            </div>
        </div>
    `;
}

// ========== FUNCIONES DE CARRITO ==========
function addToCart(itemId) {
    const existingItem = state.cart.find(item => item.id === itemId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        state.cart.push({ id: itemId, quantity: 1 });
    }
    
    saveToStorage();
    updateCartUI();
    showToast('Producto agregado al carrito');
}

function removeFromCart(itemId) {
    state.cart = state.cart.filter(item => item.id !== itemId);
    saveToStorage();
    updateCartUI();
    showToast('Producto eliminado del carrito', 'danger');
}

function increaseQuantity(itemId) {
    const cartItem = state.cart.find(item => item.id === itemId);
    if (cartItem) {
        cartItem.quantity++;
        saveToStorage();
        updateCartUI();
    }
}

function decreaseQuantity(itemId) {
    const cartItem = state.cart.find(item => item.id === itemId);
    if (cartItem && cartItem.quantity > 1) {
        cartItem.quantity--;
        saveToStorage();
        updateCartUI();
    }
}

// Actualizar UI del carrito
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTotal = document.getElementById('cart-total');
    
    // Actualizar contador
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Actualizar items
    if (state.cart.length === 0) {
        cartItems.innerHTML = '<div class="p-3 text-center text-muted">Tu carrito está vacío</div>';
    } else {
        cartItems.innerHTML = state.cart.map(createCartItem).join('');
    }
    
    // Calcular totales
    const subtotal = state.cart.reduce((sum, cartItem) => {
        const item = state.menuItems.find(m => m.id === cartItem.id);
        return sum + (item.price * cartItem.quantity);
    }, 0);
    
    const total = subtotal + CONFIG.deliveryFee;
    
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// ========== FUNCIONES DE MENÚ ==========
function renderMenu(filter = 'all', searchTerm = '') {
    const menuGrid = document.getElementById('menu-grid');
    
    let filteredItems = state.menuItems;
    
    // Filtrar por categoría
    if (filter !== 'all') {
        filteredItems = filteredItems.filter(item => item.category === filter);
    }
    
    // Filtrar por búsqueda
    if (searchTerm) {
        filteredItems = filteredItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    menuGrid.innerHTML = filteredItems.map(createFoodCard).join('');
}

// ========== FUNCIONES DE PEDIDOS ==========
function renderOrders(filter = 'all') {
    const ordersList = document.getElementById('orders-list');
    const userOrders = state.orders.filter(order => order.userId === state.currentUser.id);
    
    let filteredOrders = userOrders;
    
    if (filter === 'pending') {
        filteredOrders = userOrders.filter(o => o.status === 'pendiente' || o.status === 'preparando');
    } else if (filter === 'delivered') {
        filteredOrders = userOrders.filter(o => o.status === 'entregado');
    }
    
    if (filteredOrders.length === 0) {
        ordersList.innerHTML = '<div class="text-center text-muted py-5">No tienes pedidos</div>';
    } else {
        ordersList.innerHTML = filteredOrders.map(createOrderCard).join('');
    }
}

// ========== FUNCIÓN DE CHECKOUT ==========
function checkout() {
    if (state.cart.length === 0) {
        showToast('El carrito está vacío', 'warning');
        return;
    }
    
    // Crear nuevo pedido
    const newOrder = {
        id: state.orders.length + 1,
        userId: state.currentUser.id,
        items: state.cart.map(cartItem => {
            const item = state.menuItems.find(m => m.id === cartItem.id);
            return {
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: cartItem.quantity
            };
        }),
        total: state.cart.reduce((sum, cartItem) => {
            const item = state.menuItems.find(m => m.id === cartItem.id);
            return sum + (item.price * cartItem.quantity);
        }, 0) + CONFIG.deliveryFee,
        status: 'pendiente',
        date: new Date().toISOString()
    };
    
    state.orders.push(newOrder);
    state.cart = [];
    
    saveToStorage();
    updateCartUI();
    
    // Cerrar offcanvas
    const offcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas'));
    if (offcanvas) offcanvas.hide();
    
    showToast('¡Pedido realizado con éxito!', 'success');
}

// ========== FUNCIONES DE AUTENTICACIÓN ==========
function login(email, password) {
    const user = state.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        state.currentUser = user;
        saveToStorage();
        
        if (user.role === 'admin') {
            showView('admin-view');
            renderAdminDashboard();
        } else {
            showView('user-view');
            renderMenu();
            updateCartUI();
        }
        
        showToast(`Bienvenido, ${user.name}!`, 'success');
    } else {
        showToast('Credenciales incorrectas', 'danger');
    }
}

function register(name, email, password) {
    if (state.users.find(u => u.email === email)) {
        showToast('El email ya está registrado', 'warning');
        return;
    }
    
    const newUser = {
        id: state.users.length + 1,
        name,
        email,
        password,
        role: 'user'
    };
    
    state.users.push(newUser);
    saveToStorage();
    
    showToast('Cuenta creada exitosamente. Ahora puedes iniciar sesión.', 'success');
    
    // Cambiar a tab de login
    const loginTab = document.querySelector('[data-bs-target="#login-tab"]');
    new bootstrap.Tab(loginTab).show();
}

function logout() {
    state.currentUser = null;
    state.cart = [];
    saveToStorage();
    showView('auth-view');
    showToast('Sesión cerrada', 'info');
}

// ========== FUNCIONES DE ADMIN ==========
function renderAdminDashboard() {
    const statsGrid = document.getElementById('stats-grid');
    
    const stats = [
        { icon: 'shopping-bag', value: state.orders.length, label: 'Total Pedidos', color: 'stat-primary' },
        { icon: 'clock', value: state.orders.filter(o => o.status === 'pendiente').length, label: 'Pendientes', color: 'stat-warning' },
        { icon: 'users', value: state.users.length, label: 'Usuarios', color: 'stat-success' },
        { icon: 'utensils', value: state.menuItems.length, label: 'Productos', color: 'stat-danger' }
    ];
    
    statsGrid.innerHTML = stats.map(s => createStatCard(s.icon, s.value, s.label, s.color)).join('');
}

function renderAdminOrders(statusFilter = 'all') {
    const ordersList = document.getElementById('admin-orders-list');
    
    let filtered = state.orders;
    if (statusFilter !== 'all') {
        filtered = state.orders.filter(o => o.status === statusFilter);
    }
    
    if (filtered.length === 0) {
        ordersList.innerHTML = '<div class="text-center text-muted py-5">No hay pedidos</div>';
    } else {
        ordersList.innerHTML = filtered.map(order => {
            const user = state.users.find(u => u.id === order.userId);
            return `
                <div class="card mb-3">
                    <div class="card-body">
                        <div class="d-flex justify-content-between mb-3">
                            <div>
                                <h5>Pedido #${order.id}</h5>
                                <small class="text-muted">Cliente: ${user?.name || 'Desconocido'}</small>
                            </div>
                            <select class="form-select form-select-sm w-auto" onchange="updateOrderStatus(${order.id}, this.value)">
                                <option value="pendiente" ${order.status === 'pendiente' ? 'selected' : ''}>Pendiente</option>
                                <option value="preparando" ${order.status === 'preparando' ? 'selected' : ''}>Preparando</option>
                                <option value="listo" ${order.status === 'listo' ? 'selected' : ''}>Listo</option>
                                <option value="entregado" ${order.status === 'entregado' ? 'selected' : ''}>Entregado</option>
                            </select>
                        </div>
                        ${order.items.map(item => `
                            <div class="d-flex justify-content-between mb-1">
                                <span>${item.quantity}x ${item.name}</span>
                                <span>$${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        `).join('')}
                        <div class="border-top pt-2 mt-2 fw-bold">
                            Total: $${order.total.toFixed(2)}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function updateOrderStatus(orderId, newStatus) {
    const order = state.orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        saveToStorage();
        showToast('Estado actualizado', 'success');
    }
}

// ========== UTILIDADES ==========
function showView(viewId) {
    document.querySelectorAll('.view').forEach(view => view.classList.add('d-none'));
    document.getElementById(viewId).classList.remove('d-none');
}

function showToast(message, type = 'info') {
    // Crear toast de Bootstrap
    const toastHtml = `
        <div class="toast align-items-center text-white bg-${type} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container position-fixed top-0 end-0 p-3';
        document.body.appendChild(container);
    }
    
    container.insertAdjacentHTML('beforeend', toastHtml);
    const toastElement = container.lastElementChild;
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    // Eliminar después de ocultar
    toastElement.addEventListener('hidden.bs.toast', () => toastElement.remove());
}

// ========== ALMACENAMIENTO LOCAL ==========
function saveToStorage() {
    localStorage.setItem('restorapp-state', JSON.stringify(state));
}

function loadFromStorage() {
    const saved = localStorage.getItem('restorapp-state');
    if (saved) {
        state = JSON.parse(saved);
    }
}

function checkSession() {
    if (state.currentUser) {
        if (state.currentUser.role === 'admin') {
            showView('admin-view');
            renderAdminDashboard();
        } else {
            showView('user-view');
            renderMenu();
            updateCartUI();
        }
    }
}

// ========== EVENT LISTENERS ==========
function setupEventListeners() {
    // Login
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        login(email, password);
    });
    
    // Registro
    document.getElementById('register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirm = document.getElementById('register-confirm').value;
        
        if (password !== confirm) {
            showToast('Las contraseñas no coinciden', 'danger');
            return;
        }
        
        register(name, email, password);
    });
    
    // Carrito
    document.getElementById('cart-btn').addEventListener('click', () => {
        const offcanvas = new bootstrap.Offcanvas(document.getElementById('cartOffcanvas'));
        offcanvas.show();
    });
    
    document.getElementById('checkout-btn').addEventListener('click', checkout);
    
    // Logout
    document.getElementById('user-logout').addEventListener('click', logout);
    document.getElementById('admin-logout').addEventListener('click', logout);
    
    // Navegación de usuario
    document.querySelectorAll('#user-view .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            
            // Actualizar links activos
            document.querySelectorAll('#user-view .nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Mostrar sección
            document.querySelectorAll('#user-view .section').forEach(s => s.classList.add('d-none'));
            document.getElementById(`${section}-section`).classList.remove('d-none');
            
            // Renderizar contenido
            if (section === 'menu') renderMenu();
            if (section === 'orders') renderOrders();
        });
    });
    
    // Navegación de admin
    document.querySelectorAll('#admin-view .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            
            document.querySelectorAll('#admin-view .nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            document.querySelectorAll('#admin-view .section').forEach(s => s.classList.add('d-none'));
            document.getElementById(`${section}-section`).classList.remove('d-none');
            
            if (section === 'dashboard') renderAdminDashboard();
            if (section === 'admin-orders') renderAdminOrders();
        });
    });
    
    // Búsqueda de menú
    document.getElementById('search-menu').addEventListener('input', (e) => {
        const currentCategory = document.querySelector('.btn-outline-primary.active').dataset.category;
        renderMenu(currentCategory, e.target.value);
    });
    
    // Filtros de categoría
    document.querySelectorAll('[data-category]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.category);
        });
    });
    
    // Filtros de pedidos
    document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderOrders(btn.dataset.filter);
        });
    });
    
    // Filtros de admin
    document.querySelectorAll('[data-status]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('[data-status]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderAdminOrders(btn.dataset.status);
        });
    });
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    initializeDefaultData();
    setupEventListeners();
    checkSession();
    
    // Crear usuario admin por defecto
    if (!state.users.find(u => u.email === 'admin@restor.com')) {
        state.users.push({
            id: 999,
            name: 'Administrador',
            email: 'admin@restor.com',
            password: 'admin123',
            role: 'admin'
        });
        saveToStorage();
    }
});
