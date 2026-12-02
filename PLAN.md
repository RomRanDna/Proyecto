# Plan hasta el viernes

Aquí solo está **lo que falta**. Cuando termines algo, bórralo.
Al acabar cada día: **consola sin errores + commit**.

> La función que pinta las tarjetas se llama `renderizar()` en las dos páginas.

---

## Miércoles 2 (hoy) · Terminar el catálogo + `storage.js`

**1. Restos de `storage.js`**
- [ ] `favoritos.js`, línea 7: `leerListas()[0]` da `undefined` → `leerListas()` devuelve un **objeto** con nombres, no un array con posiciones → accede por el nombre de la lista.
- [ ] `storage.js`, líneas 16 y 43: borrar los `console.log` de prueba antes de entregar.

**2. Favoritas en el catálogo**
- [ ] `tarjetas.js`: si `estaEnLista("favoritas", serie.id)` → `classList.add("favorita")`, ♥ y `aria-label` "Quitar … de favoritas".
- [ ] `catalogo.js`, línea 106: cambiar el `classList.toggle("favorita")` por `alternarEnLista("favoritas", serie)` + `renderizar()`.

**3. Detalles pendientes**
- [ ] `tarjetas.js`, línea 14: el separador `" ·   "` tiene espacios de más (deja `" · "`).
- [ ] `tarjetas.js`, línea 28: valor por defecto para `serie.language` (opcional).
- [ ] `catalogo.js`, línea 8: `generoActivo` empieza en `"Todos"`, pero el chip "Todos" tiene `data-genero=""` → usa `""`.
- [ ] `favoritos.js` da error en la consola (**−0,5**): si hoy no da tiempo a arreglarlo, comenta (`//`) su código.

**4. Buscar**
- [ ] `catalogo.js`, línea 67: el listener `input` ya está, pero `buscador.textContent` está vacío (un `<input>` no guarda ahí lo escrito).
- [ ] En `obtenerSeriesVisibles()`: `filter` por nombre (`toLowerCase` + `includes`).
- [ ] Ahora `seriesVisibles = seriesOriginales;` **no es una copia** (apuntan al mismo array). Con `filter` ya devuelve uno nuevo; antes de ordenar usa `[...array]`.

**5. Géneros**
- [ ] `pintarGeneros()`: géneros sin repetir → `flatMap` + `new Set` → un botón `.chip-genero` con `data-genero` por cada uno. Llamarla en `iniciar()`.
- [ ] `click` con **delegación** en `#filtro-generos` → `closest(".chip-genero")` → `dataset.genero`.
- [ ] Mover la clase `.activo` con `classList` → `renderizar()`.
- [ ] En `obtenerSeriesVisibles()`: `filter` por género (`genres.includes(generoActivo)`).

**6. Ordenar**
- [ ] `catalogo.js`, línea 73: el listener ya está, pero `orden.textContent` da el texto de **todas** las opciones juntas → la propiedad que da el `value` de la opción elegida.
- [ ] `sort` **sobre una copia** (`[...lista]`), nunca sobre `seriesOriginales`.
  - nombre → `localeCompare`
  - puntuación → `(b.rating.average ?? 0) - (a.rating.average ?? 0)`
  - estreno → comparar `premiered`
- [ ] Comentario `// Decisión:` explicando por qué `sort` es mutable y por qué copias.

**7. Teclado y lista vacía**
- [ ] `catalogo.js`, línea 85 (Esc): un `<input>` no guarda lo escrito en `textContent` → la misma propiedad que el `<select>`. Además vaciar `textoBusqueda` y `renderizar()`.
- [ ] `catalogo.js`, líneas 89-95: el `keydown` de Enter está vacío y escucha en todo el `document`. O lo terminas (Enter sobre una tarjeta enfocada → `closest("[data-id]")` → `abrirModal`) o lo borras: con Esc ya tienes el evento de teclado.
- [ ] Si no hay resultados → quitar `d-none` a `#sin-resultados`; si hay, ponérselo.

**8. Clic en tarjeta → modal (`catalogo.js` líneas 98-117, ya empezado)**
- [ ] Líneas 113-114: `Number(tarjeta.dataset.id)` y `===` en vez de `==`.
- [ ] Línea 114: `tarjetaEncontrada` no se usa → renombrarla (es una **serie**) y llamar a `abrirModal(serie)`.
- [ ] Comentario `// Decisión:` de la delegación (el hueco con `…` está encima).
- [ ] **`modal.js`** (nuevo, compartido por las dos páginas): `abrirModal(serie)` → rellenar `#modal-titulo` y `#modal-cuerpo` (template literal), ocultar `#modal-motivo`, `bootstrap.Modal.getOrCreateInstance("#modal-detalle").show()`.

**9. Botones de listas en la modal** (`modal.js`; los 3 botones ya están en el HTML de las dos páginas)
- [ ] `abrirModal(serie)` guarda la serie en `serieAbierta` (ya creada) → así el clic sabe qué serie es.
- [ ] `click` con **delegación** en `#modal-listas` → `closest("[data-lista]")` → `dataset.lista`.
- [ ] `alternarEnLista(...)` → poner/quitar `.en-lista` → `renderizar()`.
- [ ] Al abrir la modal, marcar con `.en-lista` las listas en las que ya está.

**10. Cerrar el día**
- [ ] Probar en móvil (F12 → icono de móvil) y consola sin errores.
- [ ] Commit · "Catálogo completo + storage".

---

## Jueves 3 · ENTREGA: Mis listas

**1. `favoritos.js` · arreglar** (ver "Fallos de `favoritos.js`" al final)

**2. `favoritos.js` · Mis listas**
- [ ] `let listas = leerListas();` y `let listaActiva = "favoritas";`
- [ ] `renderizar()`:
  - tarjetas de `listas[listaActiva]` con `crearTarjeta`
  - si está vacía → quitar `d-none` a `#sin-favoritas` (y ponerlo si hay series)
  - `#total-favoritas` → `length`
  - `#media-favoritas` → `reduce` (cuidado con `null` y con dividir entre 0) → `toFixed(1)`
  - `#num-favoritas`, `#num-pendientes`, `#num-vistas`
- [ ] Pestañas: `click` con delegación en `#pestanas` → `dataset.lista` → mover `.activa` → `renderizar()`.
- [ ] Quitar una serie: `click` con delegación en `#favoritos` → `alternarEnLista` → `renderizar()`.
- [ ] Clic en una tarjeta (no en el ♥) → `find` en `listas[listaActiva]` → `abrirModal(serie)` (ya viene de `modal.js`).

**3. Entregar Mis listas**
- [ ] Probar `favoritos.html` en móvil y escritorio, consola sin errores → commit → entregar.

**4. ¿Qué veo hoy? (`catalogo.js`)**
- [ ] `click` en `#btn-que-veo` → `queVeoHoy()`.
- [ ] Juntar las 3 listas → géneros con `flatMap`.
- [ ] Contar con `reduce` → `{ Drama: 7, Crime: 3 }`.
- [ ] Género que más se repite (`Object.entries` + `sort`).
- [ ] `filter` del catálogo: de ese género y que no esté en mis listas (`some`).
- [ ] Una al azar con `Math.random()` → `abrirModal(serie)`.
- [ ] Escribir el motivo en `#modal-motivo` y quitarle `d-none`.
- [ ] Casos límite: listas vacías o sin candidatas → mensaje.
- [ ] Commit · "Qué veo hoy".

---

## Viernes 4 · ENTREGA FINAL

**1. Planificador (`favoritos.js`)**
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

**2. Repaso de requisitos**
- [ ] 6 métodos de array distintos, al menos 1 mutable a propósito (`sort` sobre copia).
- [ ] 4 tipos de evento (`input`, `change`, `click`, `keydown`, `submit`).
- [ ] Spread, **desestructuración en un callback** (`series.forEach(({ id, name }) => …)`), template literals, funciones flecha.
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
- [ ] Explicar en voz alta: `renderizar()`, la delegación, `stopPropagation`, localStorage, el planificador.

**Si no llego, recortar en este orden:** pausas del planificador → horario del planificador → "¿Qué veo hoy?". Lo obligatorio (catálogo, modal, favoritas, Mis listas, README) siempre va antes que el reto.

---

# Fallos de `favoritos.js` (ahora da error al abrir `favoritos.html`)

> 🔑 **La idea clave:** cada HTML es una página **separada**. Cuando estás en `favoritos.html`, el DOM de `index.html` (sus `<li>`, sus clases `favorita`) y sus variables (`seriesOriginales`) **no existen**. La **única** forma de pasar las favoritas de una página a otra es **localStorage** → por eso `storage.js` va primero.

1. **Línea 7:** `leerListas()[0]` da `undefined`: `leerListas()` devuelve un **objeto** con nombres (`favoritas`, `pendientes`, `vistas`), no un array con posiciones. Después `renderizar()` falla en `favoritos.length` y se para el archivo. Accede a la lista por su nombre.
2. **Líneas 10-11:** `#catalogo` no existe en esta página (da `null`) y `querySelectorAll("li")` coge los `<li>` de **esta** página (los del menú), no las tarjetas del catálogo. Bórralas.
3. **Líneas 21-27, `obtenerFavoritos()`:** intenta leer las tarjetas marcadas del catálogo → imposible (ver la idea clave). Además:
   - `seriesOriginales` es de `catalogo.js`, que aquí no se carga.
   - `favoritos += objeto` no añade al array: `+=` convierte el array en **texto**. Para añadir sin modificar: spread `[...array, nuevo]`.
   - No se llama nunca.
   → Bórrala: las favoritas salen de `leerListas()`.
4. **Línea 33:** `toggle("d-none")` cambia de estado **cada vez** que se llama → la 2.ª vez vuelve a ocultar el mensaje. Usa `remove` cuando está vacía y `add` cuando hay series (las dos ramas).
5. **Líneas 54-56:** `toggle("favorita")` + `renderizar()` → el toggle se borra al instante. En Mis listas, pulsar ♥ debe **quitar la serie de la lista** (`alternarEnLista`) y después `renderizar()`.
6. **Falta en `renderizar()`:** `#total-favoritas` (`length`) y `#media-favoritas` (`reduce`, cuidado con `null` y con dividir entre 0).
