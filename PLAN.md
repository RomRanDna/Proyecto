# Plan: terminar el jueves 3 por la tarde

Aquí solo está **lo que falta**, archivo por archivo. Cuando termines algo, bórralo.
Cada tarea tiene un `// TODO:` en el JS, justo donde va el código.
Al acabar cada archivo: **consola sin errores (F12) + commit**.

**Orden recomendado:** `modal.js` → `favoritos.js` (sin el planificador) → `catalogo.js` → `tarjetas.js` → tema → planificador.

> 🔑 Cada HTML es una página **separada**: en `favoritos.html` no existen `seriesOriginales` ni el DOM de `index.html`. Las listas solo pasan de una página a otra por **localStorage** (`leerListas()`).

---

## Catalogo.js

### Tareas que faltan
- [ ] **¿Qué veo hoy?** (reto, línea 181):
  - [ ] `click` en `#btn-que-veo` → `queVeoHoy()`.
  - [ ] Juntar las 3 listas (`leerListas()` + spread) → géneros con `flatMap`.
  - [ ] Contar cada género con `reduce` → `{ Drama: 7, Crime: 3 }`.
  - [ ] El que más se repite (`Object.entries` + `sort`).
  - [ ] `filter` de `seriesOriginales`: de ese género y que **no** esté en mis listas (`some`).
  - [ ] Una al azar: `Math.floor(Math.random() * candidatas.length)` → `abrirModal(serie)`.
  - [ ] Escribir el motivo en `#modal-motivo` y quitarle `d-none` (**después** de `abrirModal`, que lo oculta).
  - [ ] Casos límite: listas vacías o sin candidatas → mensaje.
  - [ ] Comentario `// Decisión:`.

---

## Favoritos.js

### Tareas que faltan
- [ ] **`renderizar()`:**
  - [ ] ⚠ **Líneas 24 y 28:** pone `lista[listaActiva]` (sin s) → la página da **error** *"Cannot read properties of undefined (reading 'length')"* y no pinta nada. `lista` es el `<ul>`; los datos son `listas` → `listas[listaActiva]`.
  - [ ] `#total-favoritas` → `length` de la lista activa.
  - [ ] `#media-favoritas` → `reduce` de `rating.average ?? 0`, entre `length` (si es 0, no dividas) → `toFixed(1)`.
  - [ ] `#num-favoritas`, `#num-pendientes`, `#num-vistas` → `length` de cada lista.
- [ ] **Clic en `#favoritos` (líneas 39-50):**
  - [ ] Buscar la serie: `e.target.closest("[data-id]")` → `dataset.id` → `find` en `listas[listaActiva]` (con `==`).
  - [ ] Si no es el ♥ (`btn === null`) → `abrirModal(serie)` y `return`.
  - [ ] Si es el ♥ → `alternarEnLista(listaActiva, serie)` → `renderizar()` (borrar las líneas de `tarjeta` y `toggle("favorita")`).
- [ ] **Pestañas (línea 54):** `change` en `#pestanas` → `listaActiva = e.target.value` → `renderizar()`.
- [ ] Comentario `// Decisión:` en el clic y en las pestañas (delegación).
- [ ] **Planificador** (reto, si da tiempo; línea 57):
  - [ ] `pintarPlanificador()`: una fila `list-group-item` por serie de `listas.pendientes` (ejemplo en `favoritos.html`); si está vacía → quitar `d-none` a `#maraton-sin-series`.
  - [ ] `submit` en `#form-maraton` → `e.preventDefault()` → `calcularMaraton()`.
  - [ ] Filas marcadas con `filter` → `{ nombre, episodios, minutos }` con `map` (`averageRuntime ?? 45`) → total con `reduce`.
  - [ ] Pausas: `Math.floor((totalEpisodios - 1) / cada) * minutosPausa`.
  - [ ] Hora de fin: `new Date()` + minutos → `toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })`.
  - [ ] Pintar `#maraton-total`, `#maraton-fin`, `#maraton-episodios`, `#maraton-pausas` y `#maraton-horario`.
  - [ ] Guardar el plan en **sessionStorage** y recuperarlo al cargar + comentario `// Decisión:`.

---

## Modal.js

### Tareas que faltan
- [ ] **`abrirModal(serie)`** (línea 13), en este orden:
  - [ ] `serieAbierta = serie;`
  - [ ] `#modal-titulo` → `textContent = serie.name`.
  - [ ] `#modal-cuerpo` → `innerHTML` con template literal (copiar el `<dl class="row">` comentado en `index.html`). Ternarios de `tarjetas.js` (líneas 14-16) para imagen, géneros y nota; `serie.summary ?? ""` (en Mis listas no hay `summary`).
  - [ ] `#modal-motivo` → `classList.add("d-none")`.
  - [ ] `querySelectorAll("#modal-listas input").forEach(input => input.checked = estaEnLista(input.value, serie.id))`.
  - [ ] `bootstrap.Modal.getOrCreateInstance("#modal-detalle").show();`
- [ ] **Línea 21:** `change` en `#modal-listas` → `alternarEnLista(e.target.value, serieAbierta)` → `renderizar()`.

---

## Otros archivos

### Tarjetas.js
- [ ] **Línea 17:** valor por defecto para `serie.language` (ternario, como las líneas 14-16).
- [ ] **Línea 18:** `const favorita = estaEnLista("favoritas", serie.id);` → ternarios en el HTML: `border-danger` en el `<article>`, `btn-danger` / `btn-light`, `♥` / `♡`, `aria-label` "Quitar … de favoritas" / "Añadir … a favoritas".

### Storage.js · botón de tema (línea 43)
- [ ] Al cargar: leer el tema de `localStorage` y ponerlo en `document.documentElement` (`data-bs-theme`).
- [ ] `click` en `#btn-tema` → poner/quitar `data-bs-theme="dark"`, cambiar su `aria-label` y guardarlo en `localStorage`.

---

## Repaso final
- [ ] 6 métodos de array distintos (✔ `forEach`, `join`, `find`, `some`, `filter`, `sort`, `includes`, `flatMap`; faltan `reduce` y `map`).
- [ ] 4 tipos de evento (✔ `input`, `change`, `click`, `keydown`; `submit` si haces el planificador).
- [ ] Desestructuración en un callback (✔ `flatMap(({ genres }) => …)`, `some(({ id }) => …)`).
- [ ] Comentario `// Decisión:` en cada bloque.
- [ ] Probar en móvil (F12 → icono de móvil) y escritorio, consola sin errores → commit.

**Si no llego, recortar en este orden:** planificador → "¿Qué veo hoy?" → botón de tema. Lo obligatorio (modal, Mis listas, ♥ en tarjetas) siempre va antes.
