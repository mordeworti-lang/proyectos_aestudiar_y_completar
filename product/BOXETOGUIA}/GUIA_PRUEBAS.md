# 📋 Guía de Pruebas y Evidencias - Gestor de Productos

## 🎯 Objetivo

Este documento proporciona una guía paso a paso para probar todas las funcionalidades de la aplicación y obtener las evidencias necesarias para demostrar que cada tarea fue completada correctamente.

---

## ✅ Checklist de Pruebas

### TASK 1: Archivos Iniciales ✓

**Verificar:**
- [ ] `index.html` existe y contiene estructura HTML5 válida
- [ ] `app.js` existe y está enlazado correctamente en HTML
- [ ] El código tiene comentarios descriptivos
- [ ] Al abrir el archivo HTML, la aplicación carga sin errores

**Evidencia sugerida:**
- Screenshot del código mostrando los comentarios
- Screenshot de la aplicación cargada en el navegador
- Screenshot de la consola sin errores

---

### TASK 2: Interacción con Usuario ✓

**Pruebas a realizar:**

#### Prueba 1: Validación de campos vacíos
1. Abre la aplicación
2. Haz clic en "Guardar Producto" sin llenar campos
3. **Resultado esperado**: Mensaje de error "❌ El nombre del producto es obligatorio"

#### Prueba 2: Validación de nombre corto
1. Ingresa nombre: "AB" (2 caracteres)
2. Ingresa precio: 100
3. Haz clic en "Guardar"
4. **Resultado esperado**: Error "❌ El nombre debe tener al menos 3 caracteres"

#### Prueba 3: Validación de precio inválido
1. Ingresa nombre: "Producto Test"
2. Ingresa precio: -50 (negativo)
3. Haz clic en "Guardar"
4. **Resultado esperado**: Error "❌ El precio debe ser mayor a cero"

#### Prueba 4: Validación de precio no numérico
1. Ingresa nombre: "Producto Test"
2. Ingresa precio: "abc" (texto)
3. Haz clic en "Guardar"
4. **Resultado esperado**: Error "❌ El precio debe ser un número válido"

#### Prueba 5: Entrada exitosa
1. Ingresa nombre: "Laptop Dell"
2. Ingresa precio: 599.99
3. Ingresa descripción: "Laptop para trabajo y estudio"
4. Haz clic en "Guardar"
5. **Resultado esperado**: Mensaje "✅ Producto agregado..." y producto visible en lista

**Evidencias sugeridas:**
- [ ] Screenshot de mensaje de error por campo vacío
- [ ] Screenshot de mensaje de error por precio inválido
- [ ] Screenshot de mensaje de éxito al agregar producto
- [ ] Screenshot de la consola mostrando logs de validación

**Logs esperados en consola:**
```
[ERROR] ❌ El nombre del producto es obligatorio
[EXITO] ✅ Datos válidos
✅ Producto agregado: {id: "prod-...", nombre: "Laptop Dell", ...}
```

---

### TASK 3: Manipulación del DOM ✓

**Pruebas a realizar:**

#### Prueba 6: Agregar elemento al DOM
1. Agrega un producto nuevo
2. Observa cómo aparece en la lista
3. **Verificar**: El elemento `<li>` se crea dinámicamente
4. **Verificar**: Tiene botones "Editar" y "Eliminar"

#### Prueba 7: Eliminar elemento del DOM
1. Haz clic en el botón "🗑️ Eliminar" de un producto
2. Confirma la eliminación
3. **Resultado esperado**: El elemento desaparece de la lista
4. **Verificar en consola**: "✅ Producto con ID ... eliminado"

#### Prueba 8: Actualización dinámica de estadísticas
1. Agrega 3 productos con precios: $100, $200, $300
2. **Verificar estadísticas**:
   - Total Productos: 3
   - Valor Total: $600.00
   - Precio Promedio: $200.00

#### Prueba 9: Estado vacío
1. Elimina todos los productos
2. **Resultado esperado**: Mensaje "📭 No hay productos registrados"

**Evidencias sugeridas:**
- [ ] Screenshot del DOM antes de agregar producto (Inspeccionar elemento)
- [ ] Screenshot del DOM después de agregar producto mostrando `<li>` creado
- [ ] Screenshot del proceso de eliminar (diálogo de confirmación)
- [ ] Screenshot del DOM después de eliminar
- [ ] Screenshot de las estadísticas actualizadas
- [ ] Screenshot del estado vacío

**Verificación en DevTools:**
```
1. F12 → Elements
2. Buscar <ul id="listaProductos">
3. Observar elementos <li> agregados dinámicamente
4. Notar atributos data-id en cada elemento
```

**Logs esperados:**
```
✅ Se renderizaron X productos en el DOM
✅ Producto con ID prod-... eliminado
```

---

### TASK 4: Local Storage ✓

**Pruebas a realizar:**

#### Prueba 10: Guardar en Local Storage
1. Agrega 2-3 productos
2. Abre DevTools → Application → Local Storage
3. **Verificar**: Existe clave "productos_inventario"
4. **Verificar**: Contiene array JSON con los productos

#### Prueba 11: Cargar desde Local Storage
1. Con productos guardados, recarga la página (F5)
2. **Resultado esperado**: Los productos se cargan automáticamente
3. **Verificar en consola**: "📂 Datos cargados desde Local Storage"

#### Prueba 12: Persistencia entre sesiones
1. Cierra completamente el navegador
2. Abre nuevamente la aplicación
3. **Resultado esperado**: Los productos siguen ahí

#### Prueba 13: Limpiar Local Storage
1. Haz clic en "🗑️ Limpiar Local Storage"
2. Confirma la acción
3. **Verificar**: Todos los productos desaparecen
4. **Verificar en DevTools**: Local Storage está vacío

**Evidencias sugeridas:**
- [ ] Screenshot de DevTools mostrando Local Storage con datos JSON
- [ ] Screenshot del contenido JSON expandido
- [ ] Screenshot de productos cargados después de recargar
- [ ] Screenshot de Local Storage vacío después de limpiar
- [ ] Screenshot de consola mostrando logs de persistencia

**Estructura esperada en Local Storage:**
```json
{
  "productos_inventario": [
    {
      "id": "prod-1234567890-abc123",
      "nombre": "Laptop Dell",
      "precio": "599.99",
      "descripcion": "Laptop para trabajo",
      "fecha": "2025-01-26T12:00:00.000Z"
    }
  ]
}
```

**Logs esperados:**
```
💾 Datos guardados en Local Storage (X productos)
📦 Contenido guardado: [{"id":"prod-..."}]
📂 Datos cargados desde Local Storage (X productos)
🗑️ Local Storage limpiado
```

---

### TASK 5: Fetch API y Operaciones CRUD ✓

**Pruebas a realizar:**

#### Prueba 14: GET - Obtener productos de la API
1. Haz clic en "⬇️ Cargar desde API"
2. **Verificar en Network tab**: Petición GET a la API
3. **Resultado esperado**: Se cargan 5 productos de ejemplo
4. **Verificar en consola**: "✅ Datos recibidos de la API"

#### Prueba 15: POST - Crear producto en servidor
1. Agrega un nuevo producto localmente
2. Observa la consola
3. **Verificar**: Log "🌐 Iniciando petición POST a la API..."
4. **Verificar**: Log "✅ Producto creado en el servidor con ID: ..."

#### Prueba 16: PUT - Actualizar producto en servidor
1. Edita un producto existente
2. Guarda los cambios
3. **Verificar en consola**: "🌐 Iniciando petición PUT para producto..."
4. **Verificar**: "✅ Producto actualizado en el servidor"

#### Prueba 17: Sincronización completa
1. Haz clic en "🔄 Sincronizar Todo"
2. **Verificar**: Indicador de carga
3. **Resultado esperado**: "✅ Sincronización completada: X productos"

**Evidencias sugeridas:**
- [ ] Screenshot de Network tab mostrando petición GET
- [ ] Screenshot de la respuesta JSON de la API
- [ ] Screenshot de petición POST con payload
- [ ] Screenshot de petición PUT con datos actualizados
- [ ] Screenshot de consola mostrando todos los logs de API
- [ ] Screenshot del indicador de carga

**Verificación en DevTools - Network Tab:**
```
1. F12 → Network
2. Limpiar (icono 🚫)
3. Hacer peticiones
4. Observar:
   - Method: GET, POST, PUT, DELETE
   - Status: 200, 201
   - Headers
   - Response
```

**Logs esperados en consola:**
```
🌐 Iniciando petición GET a la API...
✅ Datos recibidos de la API: [{...}]
📤 Datos a enviar: {...}
✅ Respuesta del servidor (POST): {id: 101}
✅ Producto creado en el servidor con ID: 101
🌐 Iniciando petición PUT para producto api-1...
✅ Producto actualizado en el servidor
🔄 Iniciando sincronización completa con la API...
✅ Sincronización completada: X productos sincronizados
```

---

### TASK 6: Validaciones y Pruebas Finales ✓

**Integración completa - Flujo E2E (End-to-End):**

#### Prueba 18: Flujo completo de producto
1. **Agregar**: Crea un producto → Verifica en DOM
2. **Persistir**: Recarga página → Verifica que persiste
3. **Editar**: Modifica el producto → Verifica cambios
4. **Sincronizar**: Sincroniza con API → Verifica logs
5. **Eliminar**: Elimina el producto → Verifica eliminación

#### Prueba 19: Manejo de errores de red
1. Desconecta internet (modo offline)
2. Intenta cargar desde API
3. **Resultado esperado**: Mensaje de error "❌ Error al cargar desde la API"
4. **Verificar**: La aplicación sigue funcionando localmente

#### Prueba 20: Múltiples operaciones simultáneas
1. Agrega varios productos rápidamente
2. Edita algunos
3. Elimina otros
4. **Verificar**: Todas las operaciones se completan correctamente
5. **Verificar**: Local Storage se actualiza
6. **Verificar**: Estadísticas correctas

**Evidencias finales sugeridas:**
- [ ] Video o GIF del flujo completo
- [ ] Screenshot del estado final con múltiples productos
- [ ] Screenshot de Local Storage con datos completos
- [ ] Screenshot de consola con historial completo de logs
- [ ] Screenshot de estadísticas calculadas correctamente

---

## 📸 Checklist de Capturas Requeridas

### Capturas Esenciales:

1. **Estructura del proyecto**
   - [ ] Vista de archivos (index.html, app.js)
   - [ ] Código comentado en app.js

2. **Interfaz de usuario**
   - [ ] Aplicación vacía (estado inicial)
   - [ ] Formulario completado
   - [ ] Lista con varios productos
   - [ ] Estadísticas actualizadas

3. **Validaciones**
   - [ ] Mensaje de error por campo vacío
   - [ ] Mensaje de error por precio inválido
   - [ ] Mensaje de éxito

4. **DOM Manipulation**
   - [ ] DevTools Elements mostrando `<li>` creados
   - [ ] Antes/después de eliminar elemento

5. **Local Storage**
   - [ ] Application → Local Storage con datos JSON
   - [ ] JSON expandido mostrando estructura
   - [ ] Local Storage vacío después de limpiar

6. **Fetch API**
   - [ ] Network tab con petición GET
   - [ ] Network tab con petición POST
   - [ ] Response de la API
   - [ ] Headers de las peticiones

7. **Consola**
   - [ ] Logs de inicialización
   - [ ] Logs de validación
   - [ ] Logs de operaciones CRUD
   - [ ] Logs de API

---

## 🔧 Comandos Útiles para Testing

### Abrir DevTools
```
Windows/Linux: F12 o Ctrl+Shift+I
Mac: Cmd+Option+I
```

### Limpiar Consola
```
Windows/Linux: Ctrl+L
Mac: Cmd+K
```

### Ver Local Storage
```
DevTools → Application → Local Storage → file://
```

### Ver Network
```
DevTools → Network → (realizar petición)
```

### Ejecutar desde Consola
```javascript
// Ver productos
console.log(productos);

// Ver Local Storage
console.log(localStorage.getItem('productos_inventario'));

// Limpiar Local Storage
localStorage.clear();
```

---

## 📊 Tabla de Verificación de Conceptos

| Concepto | Implementado | Evidencia | Ubicación en Código |
|----------|--------------|-----------|-------------------|
| Variables let/const | ✅ | Líneas 16-50 de app.js | Declaraciones globales |
| Arrays | ✅ | Línea 20 de app.js | `let productos = []` |
| Objetos | ✅ | Líneas 300+ | Objeto producto |
| DOM createElement | ✅ | Línea 220 | `crearElementoProducto()` |
| DOM appendChild | ✅ | Línea 280 | `renderizarProductos()` |
| DOM removeChild | ✅ | Línea 340 | `eliminarProducto()` |
| addEventListener | ✅ | Líneas 800+ | Inicialización |
| localStorage.setItem | ✅ | Línea 480 | `guardarEnLocalStorage()` |
| localStorage.getItem | ✅ | Línea 500 | `cargarDesdeLocalStorage()` |
| Fetch GET | ✅ | Línea 570 | `obtenerProductosAPI()` |
| Fetch POST | ✅ | Línea 630 | `crearProductoAPI()` |
| Fetch PUT | ✅ | Línea 670 | `actualizarProductoAPI()` |
| Fetch DELETE | ✅ | Línea 710 | `eliminarProductoAPI()` |
| async/await | ✅ | Todas las funciones API | Funciones async |
| try/catch | ✅ | Todas las funciones API | Manejo de errores |
| Validación de datos | ✅ | Línea 100 | `validarDatos()` |

---

## 🎓 Rúbrica de Evaluación

### Funcionalidad (40%)
- [ ] Agregar productos correctamente (10%)
- [ ] Editar productos correctamente (10%)
- [ ] Eliminar productos correctamente (10%)
- [ ] Persistencia funciona (10%)

### Integración (30%)
- [ ] DOM se actualiza correctamente (10%)
- [ ] Local Storage sincronizado (10%)
- [ ] API funciona correctamente (10%)

### Código (20%)
- [ ] Código limpio y comentado (10%)
- [ ] Buenas prácticas aplicadas (10%)

### Validaciones (10%)
- [ ] Validación de entrada (5%)
- [ ] Manejo de errores (5%)

---

## 💡 Tips para la Presentación

1. **Preparar el entorno**: Limpia Local Storage antes de empezar
2. **Seguir un orden**: Demuestra cada tarea secuencialmente
3. **Mostrar la consola**: Siempre ten DevTools abierto
4. **Explicar el código**: Comenta lo que hace cada función
5. **Demostrar errores**: Muestra también las validaciones
6. **Mostrar persistencia**: Recarga la página para demostrar Local Storage

---

## 📝 Notas Finales

Esta guía cubre todos los aspectos necesarios para validar el cumplimiento de las 6 tareas del proyecto. Asegúrate de obtener evidencia de cada punto para demostrar que la aplicación cumple con todos los requisitos del Módulo 3.

**Tiempo estimado de testing completo: 30-45 minutos**

¡Éxito en tu presentación! 🚀
