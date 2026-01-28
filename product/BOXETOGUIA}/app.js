// ============================================================================
// GESTOR DE PRODUCTOS - MÓDULO 3 JAVASCRIPT
// Aplicación completa con DOM, Local Storage, Fetch API y CRUD
// ============================================================================

// ============================================================================
// TASK 1: CONFIGURACIÓN INICIAL Y VARIABLES GLOBALES
// ============================================================================

/**
 * Arreglo global para almacenar todos los productos
 * Utilizamos 'let' porque este arreglo será modificado constantemente
 */
let productos = [];

/**
 * Variable para controlar si estamos en modo edición
 * Almacena el ID del producto que se está editando (null si no hay edición)
 */
let modoEdicion = null;

/**
 * Configuración de la API
 * URL base para las operaciones CRUD
 */
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

/**
 * Referencias a elementos del DOM
 * Usamos 'const' porque estas referencias no cambiarán
 */
const formulario = document.getElementById('formularioProducto');
const inputNombre = document.getElementById('nombre');
const inputPrecio = document.getElementById('precio');
const inputDescripcion = document.getElementById('descripcion');
const inputProductoId = document.getElementById('productoId');
const listaProductos = document.getElementById('listaProductos');
const mensajeDiv = document.getElementById('mensaje');
const btnCancelar = document.getElementById('btnCancelar');
const btnGuardar = document.getElementById('btnGuardar');
const formTitulo = document.getElementById('formTitulo');
const btnCargarAPI = document.getElementById('btnCargarAPI');
const btnSincronizar = document.getElementById('btnSincronizar');
const btnLimpiarStorage = document.getElementById('btnLimpiarStorage');

// Referencias a estadísticas
const totalProductosSpan = document.getElementById('totalProductos');
const valorTotalSpan = document.getElementById('valorTotal');
const precioPromedioSpan = document.getElementById('precioPromedio');

/**
 * Clave para Local Storage
 */
const STORAGE_KEY = 'productos_inventario';

// ============================================================================
// TASK 2: FUNCIONES DE VALIDACIÓN E INTERACCIÓN CON USUARIO
// ============================================================================

/**
 * Valida los datos del formulario antes de procesar
 * @param {string} nombre - Nombre del producto
 * @param {number} precio - Precio del producto
 * @returns {object} - Objeto con propiedades 'valido' y 'mensaje'
 */
function validarDatos(nombre, precio) {
    // Validar nombre vacío
    if (!nombre || nombre.trim() === '') {
        return {
            valido: false,
            mensaje: '❌ El nombre del producto es obligatorio'
        };
    }

    // Validar longitud del nombre
    if (nombre.trim().length < 3) {
        return {
            valido: false,
            mensaje: '❌ El nombre debe tener al menos 3 caracteres'
        };
    }

    // Validar precio
    if (!precio || isNaN(precio)) {
        return {
            valido: false,
            mensaje: '❌ El precio debe ser un número válido'
        };
    }

    // Validar que el precio sea positivo
    if (parseFloat(precio) <= 0) {
        return {
            valido: false,
            mensaje: '❌ El precio debe ser mayor a cero'
        };
    }

    // Validar que el precio no sea excesivamente alto (límite razonable)
    if (parseFloat(precio) > 1000000) {
        return {
            valido: false,
            mensaje: '❌ El precio parece excesivamente alto. Verifica el valor.'
        };
    }

    // Si todas las validaciones pasan
    return {
        valido: true,
        mensaje: '✅ Datos válidos'
    };
}

/**
 * Muestra un mensaje al usuario en el DOM
 * @param {string} texto - Mensaje a mostrar
 * @param {string} tipo - Tipo de mensaje: 'exito', 'error', 'info'
 */
function mostrarMensaje(texto, tipo = 'info') {
    mensajeDiv.textContent = texto;
    mensajeDiv.className = tipo;
    mensajeDiv.style.display = 'block';

    // También mostrar en consola para debugging
    console.log(`[${tipo.toUpperCase()}] ${texto}`);

    // Ocultar el mensaje después de 5 segundos
    setTimeout(() => {
        mensajeDiv.style.display = 'none';
    }, 5000);
}

/**
 * Limpia el formulario y resetea el estado
 */
function limpiarFormulario() {
    formulario.reset();
    inputProductoId.value = '';
    modoEdicion = null;
    btnCancelar.style.display = 'none';
    formTitulo.textContent = '➕ Agregar Nuevo Producto';
    btnGuardar.innerHTML = '<span>💾</span><span>Guardar Producto</span>';
}

// ============================================================================
// TASK 3: MANIPULACIÓN DINÁMICA DEL DOM
// ============================================================================

/**
 * Crea un elemento de producto en el DOM
 * @param {object} producto - Objeto producto con sus propiedades
 * @returns {HTMLElement} - Elemento <li> del producto
 */
function crearElementoProducto(producto) {
    // Crear el elemento <li> principal
    const li = document.createElement('li');
    li.className = 'producto-item';
    li.dataset.id = producto.id; // Atributo data para identificar el elemento

    // Formatear precio
    const precioFormateado = formatearPrecio(producto.precio);

    // Formatear fecha
    const fechaFormateada = formatearFecha(producto.fecha);

    // Construir el HTML interno del producto
    li.innerHTML = `
        <div class="producto-header">
            <h3 class="producto-titulo">${producto.nombre}</h3>
            <span class="producto-precio">${precioFormateado}</span>
        </div>
        ${producto.descripcion ? `<p class="producto-descripcion">${producto.descripcion}</p>` : ''}
        <div class="producto-meta">
            <span>🆔 ID: ${producto.id}</span>
            <span>📅 Agregado: ${fechaFormateada}</span>
        </div>
        <div class="producto-actions">
            <button class="btn btn-warning btn-editar" data-id="${producto.id}">
                ✏️ Editar
            </button>
            <button class="btn btn-danger btn-eliminar" data-id="${producto.id}">
                🗑️ Eliminar
            </button>
        </div>
    `;

    // Agregar event listeners a los botones
    const btnEditar = li.querySelector('.btn-editar');
    const btnEliminar = li.querySelector('.btn-eliminar');

    btnEditar.addEventListener('click', () => editarProducto(producto.id));
    btnEliminar.addEventListener('click', () => confirmarEliminar(producto.id));

    return li;
}

/**
 * Renderiza todos los productos en el DOM
 */
function renderizarProductos() {
    // Limpiar la lista actual (removeChild de todos los elementos)
    listaProductos.innerHTML = '';

    // Verificar si hay productos
    if (productos.length === 0) {
        mostrarEstadoVacio();
        return;
    }

    // Crear y agregar cada producto al DOM usando appendChild
    productos.forEach(producto => {
        const elementoProducto = crearElementoProducto(producto);
        listaProductos.appendChild(elementoProducto);
    });

    // Actualizar estadísticas
    actualizarEstadisticas();

    console.log(`✅ Se renderizaron ${productos.length} productos en el DOM`);
}

/**
 * Muestra un estado vacío cuando no hay productos
 */
function mostrarEstadoVacio() {
    listaProductos.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">📭</div>
            <h3>No hay productos registrados</h3>
            <p>Comienza agregando tu primer producto usando el formulario</p>
        </div>
    `;
    actualizarEstadisticas();
}

/**
 * Actualiza las estadísticas mostradas en el DOM
 */
function actualizarEstadisticas() {
    const total = productos.length;
    totalProductosSpan.textContent = total;

    if (total > 0) {
        // Calcular valor total
        const valorTotal = productos.reduce((sum, p) => sum + parseFloat(p.precio), 0);
        valorTotalSpan.textContent = formatearPrecio(valorTotal);

        // Calcular precio promedio
        const precioPromedio = valorTotal / total;
        precioPromedioSpan.textContent = formatearPrecio(precioPromedio);
    } else {
        valorTotalSpan.textContent = '$0.00';
        precioPromedioSpan.textContent = '$0.00';
    }
}

/**
 * Elimina un producto del DOM y del arreglo
 * @param {string} id - ID del producto a eliminar
 */
function eliminarProducto(id) {
    // Buscar el índice del producto en el arreglo
    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        mostrarMensaje('❌ Producto no encontrado', 'error');
        return;
    }

    // Obtener el nombre del producto antes de eliminarlo
    const nombreProducto = productos[indice].nombre;

    // Eliminar del arreglo
    productos.splice(indice, 1);

    // Guardar cambios en Local Storage
    guardarEnLocalStorage();

    // Re-renderizar la lista
    renderizarProductos();

    // Mostrar mensaje de éxito
    mostrarMensaje(`✅ Producto "${nombreProducto}" eliminado exitosamente`, 'exito');

    console.log(`✅ Producto con ID ${id} eliminado`);
}

/**
 * Confirma la eliminación de un producto
 * @param {string} id - ID del producto a eliminar
 */
function confirmarEliminar(id) {
    const producto = productos.find(p => p.id === id);
    
    if (!producto) return;

    // Usar confirm para confirmación del usuario
    const confirmacion = confirm(
        `¿Estás seguro de que deseas eliminar "${producto.nombre}"?\n\n` +
        `Esta acción no se puede deshacer.`
    );

    if (confirmacion) {
        eliminarProducto(id);
    } else {
        console.log('❌ Eliminación cancelada por el usuario');
    }
}

// ============================================================================
// TASK 4: PERSISTENCIA EN LOCAL STORAGE
// ============================================================================

/**
 * Guarda el arreglo de productos en Local Storage
 */
function guardarEnLocalStorage() {
    try {
        // Convertir el arreglo a JSON
        const productosJSON = JSON.stringify(productos);
        
        // Guardar en Local Storage
        localStorage.setItem(STORAGE_KEY, productosJSON);
        
        console.log(`💾 Datos guardados en Local Storage (${productos.length} productos)`);
        console.log('📦 Contenido guardado:', productosJSON);
    } catch (error) {
        console.error('❌ Error al guardar en Local Storage:', error);
        mostrarMensaje('❌ Error al guardar los datos localmente', 'error');
    }
}

/**
 * Carga los productos desde Local Storage
 */
function cargarDesdeLocalStorage() {
    try {
        // Obtener los datos del Local Storage
        const productosJSON = localStorage.getItem(STORAGE_KEY);
        
        if (productosJSON) {
            // Parsear el JSON y asignar al arreglo global
            productos = JSON.parse(productosJSON);
            
            console.log(`📂 Datos cargados desde Local Storage (${productos.length} productos)`);
            console.log('📦 Contenido cargado:', productos);
            
            // Renderizar los productos cargados
            renderizarProductos();
            
            mostrarMensaje(`📂 Se cargaron ${productos.length} productos desde el almacenamiento local`, 'info');
        } else {
            console.log('ℹ️ No hay datos previos en Local Storage');
            mostrarEstadoVacio();
        }
    } catch (error) {
        console.error('❌ Error al cargar desde Local Storage:', error);
        mostrarMensaje('❌ Error al cargar los datos locales', 'error');
        productos = [];
        mostrarEstadoVacio();
    }
}

/**
 * Limpia completamente el Local Storage
 */
function limpiarLocalStorage() {
    const confirmacion = confirm(
        '⚠️ ¿Estás seguro de que deseas limpiar todo el Local Storage?\n\n' +
        'Se eliminarán todos los productos guardados localmente.\n' +
        'Esta acción no se puede deshacer.'
    );

    if (confirmacion) {
        try {
            localStorage.removeItem(STORAGE_KEY);
            productos = [];
            renderizarProductos();
            limpiarFormulario();
            mostrarMensaje('🗑️ Local Storage limpiado exitosamente', 'exito');
            console.log('🗑️ Local Storage limpiado');
        } catch (error) {
            console.error('❌ Error al limpiar Local Storage:', error);
            mostrarMensaje('❌ Error al limpiar el almacenamiento', 'error');
        }
    }
}

// ============================================================================
// TASK 5: INTEGRACIÓN CON FETCH API (OPERACIONES CRUD)
// ============================================================================

/**
 * GET - Obtiene productos desde la API
 * Simula obtener datos del servidor
 */
async function obtenerProductosAPI() {
    try {
        // Mostrar indicador de carga
        btnCargarAPI.disabled = true;
        btnCargarAPI.innerHTML = '<span class="spinner"></span><span>Cargando...</span>';
        
        console.log('🌐 Iniciando petición GET a la API...');
        mostrarMensaje('🌐 Cargando productos desde el servidor...', 'info');

        // Realizar petición GET con Fetch API
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Verificar si la respuesta fue exitosa
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        // Parsear la respuesta JSON
        const datos = await response.json();
        console.log('✅ Datos recibidos de la API:', datos);

        // JSONPlaceholder devuelve posts, los adaptamos a productos
        // Tomamos solo los primeros 5 para no saturar
        const productosAPI = datos.slice(0, 5).map(item => ({
            id: `api-${item.id}`,
            nombre: item.title.substring(0, 50), // Limitar longitud
            precio: (Math.random() * 900 + 100).toFixed(2), // Precio aleatorio entre 100-1000
            descripcion: item.body.substring(0, 200), // Limitar longitud
            fecha: new Date().toISOString()
        }));

        // Agregar productos al arreglo (evitando duplicados)
        productosAPI.forEach(productoAPI => {
            const existe = productos.some(p => p.id === productoAPI.id);
            if (!existe) {
                productos.push(productoAPI);
            }
        });

        // Guardar y renderizar
        guardarEnLocalStorage();
        renderizarProductos();

        mostrarMensaje(`✅ Se cargaron ${productosAPI.length} productos desde la API`, 'exito');
        console.log(`✅ Productos API agregados exitosamente`);

    } catch (error) {
        console.error('❌ Error en petición GET:', error);
        mostrarMensaje(`❌ Error al cargar desde la API: ${error.message}`, 'error');
    } finally {
        // Restaurar botón
        btnCargarAPI.disabled = false;
        btnCargarAPI.innerHTML = '<span>⬇️</span><span>Cargar desde API</span>';
    }
}

/**
 * POST - Envía un nuevo producto a la API
 * @param {object} producto - Producto a enviar
 */
async function crearProductoAPI(producto) {
    try {
        console.log('🌐 Iniciando petición POST a la API...');
        console.log('📤 Datos a enviar:', producto);

        // Realizar petición POST con Fetch API
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: producto.nombre,
                body: producto.descripcion,
                userId: 1
            })
        });

        // Verificar respuesta
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const resultado = await response.json();
        console.log('✅ Respuesta del servidor (POST):', resultado);
        console.log('✅ Producto creado en el servidor con ID:', resultado.id);

        return resultado;

    } catch (error) {
        console.error('❌ Error en petición POST:', error);
        throw error;
    }
}

/**
 * PUT - Actualiza un producto existente en la API
 * @param {string} id - ID del producto
 * @param {object} producto - Datos actualizados del producto
 */
async function actualizarProductoAPI(id, producto) {
    try {
        console.log(`🌐 Iniciando petición PUT para producto ${id}...`);
        console.log('📤 Datos a actualizar:', producto);

        // Extraer el ID numérico si es un ID de API
        const idNumerico = id.startsWith('api-') ? id.replace('api-', '') : id;

        // Realizar petición PUT con Fetch API
        const response = await fetch(`${API_URL}/${idNumerico}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: idNumerico,
                title: producto.nombre,
                body: producto.descripcion,
                userId: 1
            })
        });

        // Verificar respuesta
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const resultado = await response.json();
        console.log('✅ Respuesta del servidor (PUT):', resultado);
        console.log('✅ Producto actualizado en el servidor');

        return resultado;

    } catch (error) {
        console.error('❌ Error en petición PUT:', error);
        throw error;
    }
}

/**
 * DELETE - Elimina un producto de la API
 * @param {string} id - ID del producto a eliminar
 */
async function eliminarProductoAPI(id) {
    try {
        console.log(`🌐 Iniciando petición DELETE para producto ${id}...`);

        // Extraer el ID numérico si es un ID de API
        const idNumerico = id.startsWith('api-') ? id.replace('api-', '') : id;

        // Realizar petición DELETE con Fetch API
        const response = await fetch(`${API_URL}/${idNumerico}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Verificar respuesta
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        console.log('✅ Producto eliminado del servidor');
        console.log('✅ Status:', response.status);

        return true;

    } catch (error) {
        console.error('❌ Error en petición DELETE:', error);
        throw error;
    }
}

/**
 * Sincroniza todos los productos locales con la API
 * (simulación de sincronización completa)
 */
async function sincronizarConAPI() {
    try {
        btnSincronizar.disabled = true;
        btnSincronizar.innerHTML = '<span class="spinner"></span><span>Sincronizando...</span>';
        
        console.log('🔄 Iniciando sincronización completa con la API...');
        mostrarMensaje('🔄 Sincronizando productos con el servidor...', 'info');

        let sincronizados = 0;

        // Simular sincronización de cada producto
        for (const producto of productos) {
            // Si el producto no tiene un ID de API, simulamos un POST
            if (!producto.id.toString().startsWith('api-')) {
                try {
                    await crearProductoAPI(producto);
                    sincronizados++;
                } catch (error) {
                    console.warn(`⚠️ No se pudo sincronizar producto ${producto.id}`);
                }
            }
        }

        mostrarMensaje(`✅ Sincronización completada: ${sincronizados} productos`, 'exito');
        console.log(`✅ Sincronización completada: ${sincronizados} productos sincronizados`);

    } catch (error) {
        console.error('❌ Error en sincronización:', error);
        mostrarMensaje(`❌ Error en la sincronización: ${error.message}`, 'error');
    } finally {
        btnSincronizar.disabled = false;
        btnSincronizar.innerHTML = '<span>🔄</span><span>Sincronizar Todo</span>';
    }
}

// ============================================================================
// MANEJO DEL FORMULARIO Y OPERACIONES PRINCIPALES
// ============================================================================

/**
 * Genera un ID único para nuevos productos
 * @returns {string} - ID único
 */
function generarId() {
    return `prod-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Agrega un nuevo producto
 * @param {object} datosProducto - Datos del producto a agregar
 */
async function agregarProducto(datosProducto) {
    try {
        // Crear objeto producto
        const nuevoProducto = {
            id: generarId(),
            nombre: datosProducto.nombre,
            precio: parseFloat(datosProducto.precio).toFixed(2),
            descripcion: datosProducto.descripcion,
            fecha: new Date().toISOString()
        };

        // Agregar al arreglo
        productos.push(nuevoProducto);

        // Guardar en Local Storage
        guardarEnLocalStorage();

        // Renderizar
        renderizarProductos();

        // Intentar sincronizar con API (POST)
        try {
            await crearProductoAPI(nuevoProducto);
            mostrarMensaje('✅ Producto agregado y sincronizado con el servidor', 'exito');
        } catch (apiError) {
            mostrarMensaje('✅ Producto agregado localmente (no sincronizado)', 'exito');
        }

        // Limpiar formulario
        limpiarFormulario();

        console.log('✅ Producto agregado:', nuevoProducto);

    } catch (error) {
        console.error('❌ Error al agregar producto:', error);
        mostrarMensaje(`❌ Error al agregar producto: ${error.message}`, 'error');
    }
}

/**
 * Prepara el formulario para editar un producto
 * @param {string} id - ID del producto a editar
 */
function editarProducto(id) {
    // Buscar el producto
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        mostrarMensaje('❌ Producto no encontrado', 'error');
        return;
    }

    // Cargar datos en el formulario
    inputProductoId.value = producto.id;
    inputNombre.value = producto.nombre;
    inputPrecio.value = producto.precio;
    inputDescripcion.value = producto.descripcion || '';

    // Cambiar a modo edición
    modoEdicion = id;
    formTitulo.textContent = '✏️ Editar Producto';
    btnGuardar.innerHTML = '<span>💾</span><span>Actualizar Producto</span>';
    btnCancelar.style.display = 'inline-flex';

    // Scroll al formulario
    formulario.scrollIntoView({ behavior: 'smooth', block: 'start' });

    console.log('✏️ Modo edición activado para producto:', producto);
}

/**
 * Actualiza un producto existente
 * @param {string} id - ID del producto
 * @param {object} datosActualizados - Nuevos datos del producto
 */
async function actualizarProducto(id, datosActualizados) {
    try {
        // Buscar el índice del producto
        const indice = productos.findIndex(p => p.id === id);

        if (indice === -1) {
            mostrarMensaje('❌ Producto no encontrado', 'error');
            return;
        }

        // Actualizar el producto manteniendo id y fecha original
        productos[indice] = {
            ...productos[indice],
            nombre: datosActualizados.nombre,
            precio: parseFloat(datosActualizados.precio).toFixed(2),
            descripcion: datosActualizados.descripcion,
            fechaActualizacion: new Date().toISOString()
        };

        // Guardar en Local Storage
        guardarEnLocalStorage();

        // Renderizar
        renderizarProductos();

        // Intentar sincronizar con API (PUT)
        try {
            await actualizarProductoAPI(id, productos[indice]);
            mostrarMensaje('✅ Producto actualizado y sincronizado', 'exito');
        } catch (apiError) {
            mostrarMensaje('✅ Producto actualizado localmente (no sincronizado)', 'exito');
        }

        // Limpiar formulario y salir de modo edición
        limpiarFormulario();

        console.log('✅ Producto actualizado:', productos[indice]);

    } catch (error) {
        console.error('❌ Error al actualizar producto:', error);
        mostrarMensaje(`❌ Error al actualizar: ${error.message}`, 'error');
    }
}

/**
 * Maneja el envío del formulario
 * @param {Event} evento - Evento del formulario
 */
async function manejarSubmitFormulario(evento) {
    // Prevenir el comportamiento por defecto del formulario
    evento.preventDefault();

    // Obtener valores del formulario
    const nombre = inputNombre.value.trim();
    const precio = inputPrecio.value;
    const descripcion = inputDescripcion.value.trim();

    // Validar datos
    const validacion = validarDatos(nombre, precio);

    if (!validacion.valido) {
        mostrarMensaje(validacion.mensaje, 'error');
        return;
    }

    // Crear objeto con los datos
    const datosProducto = {
        nombre,
        precio,
        descripcion
    };

    // Verificar si estamos en modo edición o creación
    if (modoEdicion) {
        // Actualizar producto existente
        await actualizarProducto(modoEdicion, datosProducto);
    } else {
        // Agregar nuevo producto
        await agregarProducto(datosProducto);
    }
}

// ============================================================================
// FUNCIONES AUXILIARES Y UTILIDADES
// ============================================================================

/**
 * Formatea un precio a formato USD
 * @param {number} precio - Precio a formatear
 * @returns {string} - Precio formateado
 */
function formatearPrecio(precio) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(precio);
}

/**
 * Formatea una fecha a formato legible
 * @param {string} fechaISO - Fecha en formato ISO
 * @returns {string} - Fecha formateada
 */
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(fecha);
}

// ============================================================================
// TASK 6: INICIALIZACIÓN Y EVENT LISTENERS
// ============================================================================

/**
 * Función de inicialización que se ejecuta cuando el DOM está listo
 */
function inicializarAplicacion() {
    console.log('🚀 Iniciando aplicación Gestor de Productos...');
    console.log('📅 Fecha actual:', new Date().toLocaleString());

    // Cargar datos desde Local Storage
    cargarDesdeLocalStorage();

    // Event Listeners del formulario
    formulario.addEventListener('submit', manejarSubmitFormulario);

    // Event Listener del botón cancelar
    btnCancelar.addEventListener('click', () => {
        limpiarFormulario();
        mostrarMensaje('❌ Edición cancelada', 'info');
    });

    // Event Listener del botón limpiar storage
    btnLimpiarStorage.addEventListener('click', limpiarLocalStorage);

    // Event Listeners de API
    btnCargarAPI.addEventListener('click', obtenerProductosAPI);
    btnSincronizar.addEventListener('click', sincronizarConAPI);

    console.log('✅ Aplicación inicializada correctamente');
    console.log('📦 Total de productos cargados:', productos.length);
    console.log('💾 Local Storage Key:', STORAGE_KEY);
    console.log('🌐 API URL:', API_URL);

    // Mostrar mensaje de bienvenida
    if (productos.length === 0) {
        mostrarMensaje('👋 Bienvenido! Comienza agregando tu primer producto', 'info');
    } else {
        mostrarMensaje(`📦 Se cargaron ${productos.length} productos desde el almacenamiento local`, 'info');
    }
}

// Esperar a que el DOM esté completamente cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarAplicacion);
} else {
    // El DOM ya está listo
    inicializarAplicacion();
}

// ============================================================================
// EXPORTAR FUNCIONES PARA TESTING (OPCIONAL)
// ============================================================================

// Si estás en un entorno que soporta módulos, puedes descomentar:
// export { agregarProducto, eliminarProducto, validarDatos, formatearPrecio };

// ============================================================================
// LOGS DE DEBUGGING
// ============================================================================

// Log para monitorear cambios en el arreglo de productos
console.log('📌 Array de productos inicializado:', productos);

// Log de configuración
console.log('⚙️ Configuración de la aplicación:', {
    storageKey: STORAGE_KEY,
    apiUrl: API_URL,
    version: '1.0.0',
    features: [
        'Validación de datos',
        'Manipulación del DOM',
        'Local Storage',
        'Fetch API',
        'Operaciones CRUD'
    ]
});
