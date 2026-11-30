# Plan hasta el viernes

Marca cada paso con `[x]` cuando lo termines.
Al acabar cada día: **consola sin errores + commit**.

---

## Lunes 30 · Que salgan las tarjetas

**1. Preparar**
- [ ] Instalar la extensión **Live Server** en VS Code.
- [ ] Clic derecho en `index.html` → *Open with Live Server*.
- [ ] Abrir la consola del navegador (F12).

**2. `api.js` · pedir las series**
- [ ] `async function obtenerSeries()`.
- [ ] `const respuesta = await fetch(URL_API);`
- [ ] Si `!respuesta.ok` → `throw new Error("...")`.
- [ ] `return await respuesta.json();`
- [ ] Comentario `// Decisión: async/await, porque … (y no .then(), porque …)`.

**3. `catalogo.js` · arrancar**
- [ ] `async function iniciar()` con `try / catch / finally`:
  - `try` → `seriesOriginales = await obtenerSeries();` y `pintar();`
  - `catch` → quitar `d-none` a `#error`.
  - `finally` → poner `d-none` a `#cargando`.
- [ ] Llamar a `iniciar();` al final del archivo.
- [ ] Comprobar: escribir `seriesOriginales` en la consola → ~240 series.

**4. `tarjetas.js` · la tarjeta**
- [ ] `function crearTarjeta(serie)` que devuelve el HTML del ejemplo de `index.html` con un template literal.
- [ ] Si `image` es `null` → imagen por defecto.
- [ ] Si `rating.average` es `null` → "–".

**5. `catalogo.js` · pintar**
- [ ] `function pintar()` → `catalogo.innerHTML = seriesOriginales.map(crearTarjeta).join("");`
- [ ] Escribir el número de series en `#contador-series`.
- [ ] Comprobar: salen las tarjetas.

**6. `storage.js` · decidir**
- [ ] Escribir en el comentario `// Decisión:` que guardo `{ favoritas: [], pendientes: [], vistas: [] }`.
- [ ] De cada serie: `id, name, image, genres, rating, averageRuntime`.

**7. Commit** · "Catálogo carga series de la API"

---

## Martes 1 · ENTREGA: catálogo

**1. Buscar**
- [ ] `input` en `#buscador` → guardar el texto en `textoBusqueda` → `pintar()`.
- [ ] Función `obtenerSeriesVisibles()` que hace `filter` por nombre (`toLowerCase` + `includes`).
- [ ] `pintar()` ahora usa `obtenerSeriesVisibles()` en vez de `seriesOriginales`.

**2. Géneros**
- [ ] `pintarGeneros()`: géneros sin repetir → `flatMap` + `new Set` → un botón `.chip-genero` con `data-genero` por cada uno.
- [ ] `click` con **delegación** en `#filtro-generos` → `closest(".chip-genero")` → `dataset.genero`.
- [ ] Mover la clase `.activo` con `classList` → `pintar()`.
- [ ] En `obtenerSeriesVisibles()`: `filter` por género (`genres.includes(generoActivo)`).

**3. Ordenar**
- [ ] `change` en `#orden` → `ordenActivo` → `pintar()`.
- [ ] `sort` **sobre una copia** (`[...lista]`), nunca sobre `seriesOriginales`.
  - nombre → `localeCompare`
  - puntuación → `(b.rating.average ?? 0) - (a.rating.average ?? 0)`
  - estreno → comparar `premiered`
- [ ] Comentario `// Decisión:` explicando por qué `sort` es mutable y por qué copias.

**4. Teclado**
- [ ] `keydown` en `#buscador`: si `event.key === "Escape"` → vaciar el buscador y `pintar()`.

**5. Lista vacía**
- [ ] Si no hay resultados → quitar `d-none` a `#sin-resultados`; si hay, ponérselo.

**6. Favoritas básicas (`storage.js`)**
- [ ] `leerListas()` → `JSON.parse(localStorage.getItem(...))`, y si es `null` devolver el objeto vacío.
- [ ] `guardarListas(listas)` → `localStorage.setItem(..., JSON.stringify(listas))`.
- [ ] `estaEnLista(nombre, id)` → `some`.
- [ ] `alternarEnLista(nombre, serie)` → quitar con `filter` o añadir con `[...lista, serie]`.
- [ ] En `crearTarjeta`: si es favorita → clase `es-favorita` y ♥.

**7. Clic en el catálogo (delegación)**
- [ ] `click` en `#catalogo`.
- [ ] Si `closest("[data-accion='favorito']")` → `stopPropagation()`, alternar favorita, `pintar()`, y nada más.
- [ ] Si no, `closest("[data-id]")` → `dataset.id` → `find` → `abrirModal(serie)`.

**8. Modal**
- [ ] `abrirModal(serie)`: rellenar `#modal-titulo` y `#modal-cuerpo` (template literal).
- [ ] `#modal-ver-ficha` → `href = "detalle.html?id=" + serie.id`.
- [ ] Ocultar `#modal-motivo` (`d-none`).
- [ ] `bootstrap.Modal.getOrCreateInstance("#modal-detalle").show();`
- [ ] Botón ♡ Favorita de la modal funciona.

**9. Revisar y entregar**
- [ ] Probar en móvil (F12 → icono de móvil).
- [ ] Consola sin errores.
- [ ] Comentarios `// Decisión:` en cada bloque.
- [ ] Commit + entregar.

---

## Miércoles 2 · Listas y "¿Qué veo hoy?"

**1. Botones de listas en la modal**
- [ ] `click` con **delegación** en `#modal-listas` → `closest("[data-lista]")` → `dataset.lista`.
- [ ] `alternarEnLista(...)` → poner/quitar `.en-lista` → `pintar()`.
- [ ] Al abrir la modal, marcar con `.en-lista` las listas en las que ya está.

**2. `favoritos.js` · Mis listas**
- [ ] `let listas = leerListas();` y `let listaActiva = "favoritas";`
- [ ] `pintarFavoritos()`:
  - tarjetas de `listas[listaActiva]` con `map` + `crearTarjeta`
  - si está vacía → quitar `d-none` a `#sin-favoritas`
  - `#total-favoritas` → `length`
  - `#media-favoritas` → `reduce` (cuidado con `null` y con dividir entre 0) → `toFixed(1)`
  - `#num-favoritas`, `#num-pendientes`, `#num-vistas`
- [ ] Pestañas: `click` con delegación en `#pestanas` → `dataset.lista` → mover `.activa` → `pintarFavoritos()`.
- [ ] Quitar una serie: `click` con delegación en `#favoritos` → `alternarEnLista` → `pintarFavoritos()`.
- [ ] Comprobar: recargar la página y las listas siguen ahí.

**3. ¿Qué veo hoy? (`catalogo.js`)**
- [ ] `click` en `#btn-que-veo` → `queVeoHoy()`.
- [ ] Juntar las 3 listas → géneros con `flatMap`.
- [ ] Contar con `reduce` → `{ Drama: 7, Crime: 3 }`.
- [ ] Género que más se repite (`Object.entries` + `sort`).
- [ ] `filter` del catálogo: de ese género y que no esté en mis listas (`some`).
- [ ] Una al azar con `Math.random()` → `abrirModal(serie)`.
- [ ] Escribir el motivo en `#modal-motivo` y quitarle `d-none`.
- [ ] Casos límite: listas vacías o sin candidatas → mensaje.

**4. Commit** · "Listas propias y Qué veo hoy"

---

## Jueves 3 · ENTREGA: Mis listas + planificador

**1. Entregar Mis listas (mañana)**
- [ ] Probar todo `favoritos.html` en móvil y escritorio.
- [ ] Consola sin errores → commit → entregar.

**2. Planificador (`favoritos.js`)**
- [ ] `pintarPlanificador()`: una `.fila-maraton` por serie de Pendientes (ejemplo en `favoritos.html`).
- [ ] Si Pendientes está vacía → quitar `d-none` a `#maraton-sin-series`.
- [ ] `submit` en `#form-maraton` → `event.preventDefault()` → `calcularMaraton()`.
- [ ] Filas marcadas → `filter` (checkbox `checked`).
- [ ] Cada fila → `{ nombre, episodios, minutos }` con `map` (`averageRuntime ?? 45`).
- [ ] Total de minutos con `reduce`.
- [ ] Pausas: `Math.floor((totalEpisodios - 1) / cada) * minutosPausa`.
- [ ] Hora de fin: `new Date()` con la hora de `#maraton-inicio` + minutos → `toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })`.
- [ ] Pintar `#maraton-total`, `#maraton-fin`, `#maraton-episodios`, `#maraton-pausas`.
- [ ] Horario en `#maraton-horario` (un `<li>` por serie y por pausa).
- [ ] Guardar el plan en **sessionStorage** y recuperarlo al cargar.
- [ ] Comentario `// Decisión: sessionStorage, porque … (y no localStorage, porque …)`.

**3. Commit** · "Planificador de maratón"

---

## Viernes 4 · ENTREGA FINAL

**1. `detalle.js` (lo más sencillo)**
- [ ] `new URLSearchParams(location.search).get("id")`; si no hay id → `#error`.
- [ ] `fetch` a `https://api.tvmaze.com/shows/${id}` con `try/catch` y `response.ok`.
- [ ] Desestructurar la serie y rellenar cada `id` del HTML (`textContent`; `summary` con `innerHTML`).
- [ ] Géneros → `map` a `<li>`.
- [ ] Quitar `d-none` a `#ficha`; poner `d-none` a `#cargando`.
- [ ] Botones de listas (`data-lista`) igual que en la modal.

**2. Repaso de requisitos**
- [ ] 6 métodos de array distintos, al menos 1 mutable a propósito (`sort` sobre copia).
- [ ] 4 tipos de evento (`input`, `change`, `click`, `keydown`, `submit`).
- [ ] Spread, desestructuración en un callback, template literals, funciones flecha.
- [ ] Comentario `// Decisión:` en cada bloque.

**3. README**
- [ ] Decisiones técnicas de cada bloque.
- [ ] Tabla de métodos de array.
- [ ] Diseño: "qué aporté yo".
- [ ] Reto personal: cómo funciona cada extra.
- [ ] Uso de IA: dónde sí y dónde NO.
- [ ] Capturas en la carpeta `img/`.

**4. Entregar**
- [ ] Comprimir como `apellido-nombre-seriesapp.zip`.
- [ ] Descomprimir en otra carpeta y probar que funciona.
- [ ] Subir a Moodle.

**5. Ensayar la defensa**
- [ ] Explicar en voz alta: `pintar()`, la delegación, `stopPropagation`, localStorage, el planificador.

**Si no llego:** quitar primero las pausas del planificador. Lo obligatorio siempre va antes que el reto.
