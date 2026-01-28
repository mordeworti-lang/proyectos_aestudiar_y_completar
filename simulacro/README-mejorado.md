# 🍔 RestorApp - Sistema de Pedidos Mejorado

## 📋 Descripción
Sistema de pedidos para restaurante mejorado con Bootstrap 5, imágenes reales de comida, código modular y bien comentado.

## ✨ Mejoras Implementadas

### 1. **Bootstrap 5**
- Sistema de grid responsive
- Componentes nativos (cards, offcanvas, toasts, pills)
- Estilos consistentes y profesionales
- Mejor experiencia mobile

### 2. **Imágenes Reales**
- Integración con Unsplash para imágenes de comida de alta calidad
- Cada producto tiene su imagen específica
- Carga optimizada con parámetros de tamaño

### 3. **Código Modular**
- Componentes reutilizables (cards, items, badges)
- Funciones separadas por responsabilidad
- Fácil de mantener y extender

### 4. **Mini-Comentarios**
- Secciones claramente delimitadas
- Comentarios descriptivos en funciones clave
- Código auto-documentado

## 🚀 Características

### Para Usuarios
- ✅ Login/Registro con Bootstrap Pills
- ✅ Menú con imágenes reales de comida
- ✅ Filtros por categoría (Burgers, Pizza, Bebidas, etc.)
- ✅ Búsqueda de productos
- ✅ Carrito lateral (Bootstrap Offcanvas)
- ✅ Gestión de cantidades
- ✅ Historial de pedidos
- ✅ Sistema de notificaciones (Bootstrap Toasts)

### Para Administradores
- ✅ Dashboard con estadísticas
- ✅ Gestión de pedidos en tiempo real
- ✅ Cambio de estado de pedidos
- ✅ Vista de todos los productos

## 📁 Estructura de Archivos

```
├── index-mejorado.html      # HTML principal con Bootstrap 5
├── styles-mejorado.css      # Estilos personalizados
├── app-mejorado.js          # JavaScript modular
└── README-mejorado.md       # Esta documentación
```

## 🎨 Componentes Reutilizables

### 1. `createFoodCard(item)`
Crea una card de producto con:
- Imagen de Unsplash
- Badge de categoría
- Descripción
- Precio
- Botón de agregar

### 2. `createCartItem(cartItem)`
Genera un item del carrito con:
- Imagen pequeña
- Información del producto
- Controles de cantidad (+/-)
- Botón de eliminar

### 3. `createOrderCard(order)`
Muestra un pedido con:
- Número de orden
- Fecha
- Estado con badge
- Lista de items
- Total

### 4. `createStatCard(icon, value, label, colorClass)`
Card de estadística para admin:
- Icono
- Valor numérico
- Descripción
- Color de fondo gradiente

## 🔧 Funciones Principales

### Carrito
- `addToCart(itemId)` - Agrega producto
- `removeFromCart(itemId)` - Elimina producto
- `increaseQuantity(itemId)` - Aumenta cantidad
- `decreaseQuantity(itemId)` - Disminuye cantidad
- `updateCartUI()` - Actualiza interfaz
- `checkout()` - Procesa el pedido

### Menú
- `renderMenu(filter, searchTerm)` - Muestra productos filtrados

### Pedidos
- `renderOrders(filter)` - Muestra pedidos del usuario
- `renderAdminOrders(statusFilter)` - Muestra todos los pedidos (admin)
- `updateOrderStatus(orderId, newStatus)` - Cambia estado

### Autenticación
- `login(email, password)` - Inicia sesión
- `register(name, email, password)` - Registra usuario
- `logout()` - Cierra sesión
- `checkSession()` - Verifica sesión activa

### Admin
- `renderAdminDashboard()` - Muestra estadísticas

## 🖼️ Imágenes de Comida

Las imágenes se obtienen de Unsplash con URLs optimizadas:
```javascript
const FOOD_IMAGES = {
    'Classic Beef Burger': 'https://images.unsplash.com/photo-...',
    'Double Bacon': 'https://images.unsplash.com/photo-...',
    // ... más imágenes
};
```

Parámetros de URL: `w=400&h=300&fit=crop` para tamaño consistente.

## 💾 Almacenamiento

Usa `localStorage` para persistir:
- Usuarios registrados
- Productos del menú
- Pedidos
- Carrito de compras
- Sesión actual

## 🎯 Credenciales de Prueba

### Usuario Normal
- Email: `user@test.com`
- Password: (crear cuenta)

### Administrador
- Email: `admin@restor.com`
- Password: `admin123`

## 🎨 Paleta de Colores

```css
--primary-color: #0d6efd    (Azul Bootstrap)
--success-color: #10b981    (Verde)
--danger-color: #ef4444     (Rojo)
--warning-color: #f59e0b    (Amarillo)
--dark-color: #1f2937       (Gris oscuro)
```

## 📱 Responsive Design

- **Mobile**: Cards en 1 columna
- **Tablet**: Cards en 2 columnas
- **Desktop**: Cards en 3-4 columnas
- Navbar responsive con hamburger menu
- Offcanvas para carrito en mobile

## 🔄 Flujo de Uso

1. **Usuario se registra/inicia sesión**
2. **Navega por el menú**
3. **Agrega productos al carrito**
4. **Revisa el carrito (offcanvas)**
5. **Confirma el pedido**
6. **Ve el estado en "Mis Pedidos"**

**Admin:**
1. **Inicia sesión con credenciales admin**
2. **Ve dashboard con estadísticas**
3. **Gestiona pedidos activos**
4. **Cambia estados de pedidos**

## 🚀 Cómo Usar

1. Abre `index-mejorado.html` en tu navegador
2. Regístrate o usa las credenciales de admin
3. ¡Explora el sistema!

## 🔮 Posibles Mejoras Futuras

- [ ] Backend real (Node.js + Express)
- [ ] Base de datos (MongoDB/PostgreSQL)
- [ ] Pagos con Stripe/PayPal
- [ ] Notificaciones en tiempo real (WebSockets)
- [ ] PWA (Progressive Web App)
- [ ] Sistema de reseñas
- [ ] Cupones de descuento
- [ ] Seguimiento de pedidos con mapa

## 📝 Notas Técnicas

- **No requiere instalación** - Todo corre en el navegador
- **No hay dependencias npm** - Solo CDN de Bootstrap
- **Compatible** con Chrome, Firefox, Safari, Edge
- **Responsive** desde 320px hasta 4K

---

**Desarrollado con ❤️ usando Bootstrap 5 + Vanilla JavaScript**
