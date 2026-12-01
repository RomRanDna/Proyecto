# Plan hasta el viernes

Aquí solo está **lo que falta**. Cuando termines algo, bórralo.
Al acabar cada día: **consola sin errores + commit**.

> La función que pinta las tarjetas se llama `renderizar()` en las dos páginas.

---

## Martes 1 · ENTREGA: catálogo

**0. Arreglar antes de seguir**
- [ ] `tarjetas.js`, línea 13: el separador `" ·   "` tiene espacios de más a la derecha (deja `" · "`).
- [ ] `tarjetas.js`, línea 27: valor por defecto para `serie.language` (opcional).
- [ ] `favoritos.js` da error en la consola (**−0,5**). Si hoy no da tiempo, comenta (`//`) su código. Ver "Fallos de `favoritos.js`" al final.
- [ ] `generoActivo` empieza en `"Todos"`, pero el chip "Todos" tiene `data-genero=""`. Usa `""` en el JS.

**1. `storage.js` · decidir**
- [ ] Comentario `// Decisión:` → guardo `{ favoritas: [], pendientes: [], vistas: [] }`.
- [ ] De cada serie: `id, name, image, genres, rating, averageRuntime`.

**2. Buscar**
- [ ] `input` en `#buscador` → guardar el texto en `textoBusqueda` → `renderizar()`.
- [ ] En `obtenerSeriesVisibles()`: `filter` por nombre (`toLowerCase` + `includes`).
- [ ] Ahora `seriesVisibles = seriesOriginales;` **no es una copia** (apuntan al mismo array). Con `filter` ya devuelve uno nuevo; antes de ordenar usa `[...array]`.

**3. Géneros**
- [ ] `pintarGeneros()`: géneros sin repetir → `flatMap` + `new Set` → un botón `.chip-genero` con `data-genero` por cada uno.
- [ ] `click` con **delegación** en `#filtro-generos` → `closest(".chip-genero")` → `dataset.genero`.
- [ ] Mover la clase `.activo` con `classList` → `renderizar()`.
- [ ] En `obtenerSeriesVisibles()`: `filter` por género (`genres.includes(generoActivo)`).

**4. Ordenar**
- [ ] `change` en `#orden` → `ordenActivo` → `renderizar()`.
- [ ] `sort` **sobre una copia** (`[...lista]`), nunca sobre `seriesOriginales`.
  - nombre → `localeCompare`
  - puntuación → `(b.rating.average ?? 0) - (a.rating.average ?? 0)`
  - estreno → comparar `premiered`
- [ ] Comentario `// Decisión:` explicando por qué `sort` es mutable y por qué copias.

**5. Teclado**
- [ ] `keydown` en `#buscador`: si `event.key === "Escape"` → vaciar el buscador y `renderizar()`.

**6. Lista vacía**
- [ ] Si no hay resultados → quitar `d-none` a `#sin-resultados`; si hay, ponérselo.

**7. Favoritas (`storage.js`)**
- [ ] `leerListas()` → `JSON.parse(localStorage.getItem(...))`, y si es `null` devolver el objeto vacío.
- [ ] `guardarListas(listas)` → `localStorage.setItem(..., JSON.stringify(listas))`.
- [ ] `estaEnLista(nombre, id)` → `some`.
- [ ] `alternarEnLista(nombre, serie)` → quitar con `filter` o añadir con `[...lista, serie]`.
- [ ] En `crearTarjeta`: si es favorita → `classList.add("favorita")` y ♥.

**8. Clic en el catálogo (delegación, `catalogo.js` líneas 83-100)** · ya empezado
- [ ] Favorito: ahora hace `classList.toggle("favorita")` directo en la tarjeta → **se pierde** en cuanto se llama a `renderizar()` (al buscar/filtrar) o al recargar. Cuando exista `storage.js`: `alternarEnLista("favoritas", serie)` + `renderizar()`, y que `crearTarjeta` ponga la clase.
- [ ] Línea 96-97: `dataset.id` es texto y comparas con `==` (funciona porque convierte el tipo). Mejor `Number(tarjeta.dataset.id)` y `===`.
- [ ] Línea 97: `tarjetaEncontrada` no se usa todavía → llamar a `abrirModal(...)` con ella (y el nombre: es una **serie**, no una tarjeta).
- [ ] Comentario `// Decisión:` de la delegación (el hueco con `…` está encima).

**9. Modal**
- [ ] `abrirModal(serie)`: rellenar `#modal-titulo` y `#modal-cuerpo` (template literal).
- [ ] Ocultar `#modal-motivo` (`d-none`).
- [ ] `bootstrap.Modal.getOrCreateInstance("#modal-detalle").show();`
- [ ] Botón ♡ Favorita de la modal funciona.

**10. Revisar y entregar**
- [ ] Probar en móvil (F12 → icono de móvil).
- [ ] Consola sin errores (también en `favoritos.html`).
- [ ] Commit + entregar.

---

## Miércoles 2 · Listas y "¿Qué veo hoy?"

**1. Botones de listas en la modal**
- [ ] `click` con **delegación** en `#modal-listas` → `closest("[data-lista]")` → `dataset.lista`.
- [ ] `alternarEnLista(...)` → poner/quitar `.en-lista` → `renderizar()`.
- [ ] Al abrir la modal, marcar con `.en-lista` las listas en las que ya está.

**2. `favoritos.js` · Mis listas**
- [ ] `let listas = leerListas();` y `let listaActiva = "favoritas";`
- [ ] `renderizar()`:
  - tarjetas de `listas[listaActiva]` con `crearTarjeta`
  - si está vacía → quitar `d-none` a `#sin-favoritas`
  - `#total-favoritas` → `length`
  - `#media-favoritas` → `reduce` (cuidado con `null` y con dividir entre 0) → `toFixed(1)`
  - `#num-favoritas`, `#num-pendientes`, `#num-vistas`
- [ ] Pestañas: `click` con delegación en `#pestanas` → `dataset.lista` → mover `.activa` → `renderizar()`.
- [ ] Quitar una serie: `click` con delegación en `#favoritos` → `alternarEnLista` → `renderizar()`.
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

**1. Repaso de requisitos**
- [ ] 6 métodos de array distintos, al menos 1 mutable a propósito (`sort` sobre copia).
- [ ] 4 tipos de evento (`input`, `change`, `click`, `keydown`, `submit`).
- [ ] Spread, **desestructuración en un callback** (`series.forEach(({ id, name }) => …)`), template literals, funciones flecha.
- [ ] Comentario `// Decisión:` en cada bloque.

**2. README**
- [ ] Decisiones técnicas de cada bloque.
- [ ] Tabla de métodos de array.
- [ ] Diseño: "qué aporté yo".
- [ ] Reto personal: cómo funciona cada extra.
- [ ] Uso de IA: dónde sí y dónde NO.
- [ ] Capturas en la carpeta `img/`.

**3. Entregar**
- [ ] Comprimir como `apellido-nombre-seriesapp.zip`.
- [ ] Descomprimir en otra carpeta y probar que funciona.
- [ ] Subir a Moodle.

**4. Ensayar la defensa**
- [ ] Explicar en voz alta: `renderizar()`, la delegación, `stopPropagation`, localStorage, el planificador.

**Si no llego:** quitar primero las pausas del planificador. Lo obligatorio siempre va antes que el reto.

---

# Fallos de `favoritos.js` (ahora da error al abrir `favoritos.html`)
1. **Línea 7:** `leerFavoritos()` no existe (`storage.js` está vacío) → *"leerFavoritos is not defined"* y se para todo el archivo.
2. **Línea 9:** `querySelector(".favoritos")` busca una **clase**, pero en el HTML es un **id**: tiene que ser `"#favoritos"`.
3. **Líneas 40-42:** haces `classList.toggle("favorita")` y justo después `renderizar()`, que **vuelve a crear todas las tarjetas** → el toggle se borra al instante. En Mis listas, pulsar el ♥ debe **quitar la serie de la lista** (`alternarEnLista` + `renderizar()`), no cambiar una clase.
4. **Nunca se llama a `renderizar()`**: falta `renderizar();` al final del archivo.
