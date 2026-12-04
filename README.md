# SeriesApp

Aplicación para descubrir series (API de TVMaze), ver su detalle y organizarlas en listas propias (favoritas, pendientes, vistas).

Proyecto final del 1.er trimestre · DWEC + DIW · CFGS DAW 2.º

---

## Cómo abrir y usar la aplicación

1. Descomprimir el ZIP.
2. Abrir `index.html` en el navegador (doble clic; no hace falta servidor). Necesita conexión a internet para la API, Bootstrap, Bootstrap Icons y las fuentes.
3. **Catálogo:** buscar por nombre (la lista se actualiza al escribir; `Esc` limpia), filtrar por género con los botones y ordenar con el desplegable.
4. **Detalle:** pulsar una tarjeta (o `Enter` si está enfocada con `Tab`) abre una ventana modal con el resumen, los datos de la serie, su número de episodios y los botones para añadirla o quitarla de cada lista. El corazón de la tarjeta marca o desmarca favorita sin abrir la modal.
5. **¿Qué veo hoy?:** el botón "Sorpréndeme" recomienda una serie según lo que más se repite en mis listas.
6. **Mis listas:** `favoritos.html` muestra cada lista en una pestaña, cuántas series tiene y su puntuación media.
7. **Modo oscuro:** el botón ☾ / ☀ de la cabecera cambia el tema y se recuerda al recargar y al cambiar de página.

## Capturas

| Catálogo | Modal de detalle | Mis listas |
|---|---|---|
| ![Catálogo](img/captura-catalogo.png) | ![Modal](img/captura-modal.png) | ![Mis listas](img/captura-listas.png) |

## Estructura

```
index.html          → Catálogo + "¿Qué veo hoy?" + modal de detalle
favoritos.html      → Mis listas: favoritas, pendientes, vistas (+ la misma modal)
css/styles.css      → Estilos propios (paleta y tipografía en :root, al principio)
javascript/
  storage.js        → localStorage: listas y tema claro/oscuro (compartido)
  api.js            → Peticiones a TVMaze: series, número de episodios y resumen (compartido)
  tarjetas.js       → HTML de las tarjetas (compartido)
  modal.js          → Modal de detalle y sus botones de listas (compartido)
  catalogo.js       → Lógica del catálogo y de "¿Qué veo hoy?"
  favoritos.js      → Lógica de Mis listas
img/                → Imagen para series sin póster y capturas
```

Los scripts son clásicos (no módulos), así la app funciona abriéndola con `file://`. Todos comparten las variables globales, por eso las de la modal llevan `modal` delante (`modalTitulo`, `modalListas`…) y no chocan con las de `catalogo.js`.

---

## Decisiones técnicas

Por cada bloque: qué elegí, por qué y qué alternativa descarté. En el código, cada bloque lleva su comentario `// Decisión:`.

### 🌐 Datos y asincronía
- **Elegí:** `fetch` con `async/await` en `obtenerSeries()` y `obtenerNumEpisodios()` (`api.js`). Compruebo `respuesta.ok` y, si no, lanzo un `Error`. El `try/catch/finally` está en `iniciar()` (`catalogo.js`) y el de los episodios en `pintarEpisodios()` (`modal.js`).
- **Por qué:** `async/await` se lee de arriba abajo. `fetch` no falla con un 404 o un 500, por eso compruebo `ok`. El error se recoge donde se enseña en pantalla (bloque "Sin señal" o " - " en la modal); el `finally` oculta la carga pase lo que pase. Los episodios los pido al abrir la modal porque `/shows` no los trae.
- **Descarté:** `.then()` encadenados (más difícil de leer), poner el `try/catch` en `api.js` (no conoce el HTML) y pedir los episodios de todas las series al cargar (serían cientos de peticiones).

### 🧮 Métodos de array
- **Elegí:** `filter` + `includes` para buscar y filtrar por género, `sort` con `localeCompare` para ordenar, `flatMap` + `Set` para sacar los géneros sin repetir, `find` para encontrar la serie pulsada, `some` para saber si una serie está en una lista, `forEach` para pintar, `join` para los géneros y `reduce` para contar géneros y sumar notas (ver la tabla de abajo).
- **Por qué:** cada uno hace justo una cosa y devuelve el resultado, sin bucles `for` con contadores. `sort` es el único que cambia el array, por eso siempre ordeno el array nuevo que devuelve `filter` y nunca `seriesOriginales`.
- **Descarté:** bucles `for` (más código y más fácil equivocarse con el índice) y escribir los géneros a mano (cambian con la API).

### ⚙️ Funciones y sintaxis moderna
- **Elegí:** funciones flecha en los callbacks, template literals para el HTML de tarjetas y modal, desestructuración (`({ genres }) =>`, `({ id }) =>`, `const [genero, veces] = ranking[0]`, y en `alternarEnLista()` para quedarme solo con los datos que necesito), spread (`[...new Set()]`, juntar las tres listas), `??` para valores que pueden venir `null` y `const`/`let` (nunca `var`).
- **Por qué:** el código es más corto y se ve de un vistazo qué datos usa cada función. `??` solo cambia `null`/`undefined`, no el `0`. Las funciones compartidas (`crearTarjeta`, `abrirModal`, `leerListas`…) están en su propio archivo para no repetirlas en las dos páginas.
- **Descarté:** concatenar HTML con `+` (difícil de leer) y `||` para los valores por defecto de números (trataría una nota `0` como si no existiera).

### 🖱️ Eventos
- **Elegí:**
  - `input` en el buscador (filtra al escribir) y `keydown` (`Esc` limpia la búsqueda, salvo si sale de dentro de la modal, porque ese `Esc` solo la cierra; `Enter` sobre una tarjeta enfocada abre la modal).
  - `change` en el desplegable de orden, en las pestañas de Mis listas y en los botones de listas de la modal.
  - `click` con **delegación** en la lista de tarjetas y en los botones de género, y `click` en "Sorpréndeme", "Reintentar" y el botón de tema.
  - En el catálogo, el ♥ usa `stopPropagation()` + `return` para no abrir la modal.
- **Por qué:** las tarjetas y los géneros se crean y se borran en cada `renderizar()`, así que un solo listener en el contenedor sigue funcionando; con `closest()` sé qué se ha pulsado (el ♥ o el resto de la tarjeta). `change` es el evento de los radio y checkbox (`btn-check`).
- **Descarté:** un listener por tarjeta o por botón (se pierden al repintar y repiten código), un botón de buscar (un paso más) y `keyup` (`keydown` responde antes).

### 🧱 DOM y estado
- **Elegí:** los datos viven en variables (`seriesOriginales`, `seriesVisibles`, `generoActivo`, `listaActiva`…). Una sola función, `renderizar()`, vacía la lista y la vuelve a pintar (cada página tiene la suya). Cada tarjeta la crea `crearTarjeta()` con `createElement("li")` + template literal y guarda su id en `data-id`. El ♥ relleno o vacío sale de `estaEnLista()` al crear la tarjeta.
- **Por qué:** así la pantalla siempre refleja el estado. `modal.js` llama a `renderizar()` y funciona en las dos páginas porque cada una define la suya.
- **Descarté:** cambiar tarjetas sueltas o poner clases al hacer clic (se pierden al repintar), `innerHTML +=` (rehace toda la lista en cada vuelta) y copiar el template en cada página.

### 💾 Persistencia (localStorage)
- **Elegí:**
  - Las tres listas en un solo objeto JSON con la clave `seriesapp-listas` (`storage.js`). De cada serie guardo los datos que pinta la tarjeta (`id`, `name`, `image`, `genres`, `rating`, `language`, `averageRuntime`) y el resumen (`summary`) para la modal.
  - El tema (`"light"` o `"dark"`) con la clave `seriesapp-tema`, como texto simple, sin JSON.
- **Por qué:** las listas y el tema deben seguir al cerrar el navegador, y localStorage es la única forma de pasar las listas de `index.html` a `favoritos.html`. Guardar los datos de la serie evita volver a pedir la API en Mis listas. Las series guardadas antes de que se guardara el resumen lo piden a `/shows/{id}` la primera vez que se abre su modal (`pintarResumen()` en `modal.js`) y lo guardan en sus listas.
- **Descarté:** sessionStorage (se borra al cerrar la pestaña y perdería las listas), guardar solo los `id` (Mis listas tendría que volver a pedir la API) y una clave por lista (tres lecturas en vez de una).

### 🎨 Interfaz y estilos
- **Elegí:** Bootstrap 5.3.9 para casi todo: rejilla responsive, `navbar`, `card` (tarjetas), `modal`, `badge`, `ratio` y `object-fit-cover` (pósters), botones `btn` y utilidades (`d-flex`, `p-3`, `border`, `sticky-top`, `min-vh-100`…). Bootstrap Icons para el corazón (`bi-heart` / `bi-heart-fill`). Los géneros son botones `btn` y el elegido lleva la clase `active`; las pestañas de Mis listas y los botones de listas de la modal son **`btn-check`** (radio y checkbox de Bootstrap con aspecto de botón). El modo oscuro es el de Bootstrap 5.3 (`data-bs-theme="dark"` en `<html>`). En `css/styles.css` solo queda la paleta, las fuentes y los detalles propios.
- **Por qué:** con las variables `--bs-*` apuntando a mi paleta, todas las clases de Bootstrap usan mis colores, bordes y fuentes, así el CSS propio es mucho más corto. Con `btn-check` el navegador marca el botón elegido y Bootstrap lo pinta: JS lee la opción con `e.target.value`. La cabecera es `sticky-top` y "volver arriba" es un enlace a `#top`, sin JS.
- **Descarté:** la alfa de Bootstrap 6 (no es estable y el enunciado pide Bootstrap 5), clases de botón y de tarjeta propias (repetían lo que Bootstrap ya hace) y un atributo propio para el modo oscuro (Bootstrap 5.3 ya trae `data-bs-theme`).

## Tabla de métodos de array

| Método | Archivo / función | Para qué lo uso | ¿Mutable? |
|---|---|---|---|
| `forEach` | `catalogo.js` · `renderizar()`, `favoritos.js` · `renderizar()`, `modal.js` · `abrirModal()` | Pintar una tarjeta por serie; marcar los botones de listas de la modal | No (no devuelve nada ni cambia el array) |
| `join` | `tarjetas.js` · `crearTarjeta()`, `modal.js` · `abrirModal()` | Unir los géneros en un texto con " · " | No (devuelve un texto nuevo) |
| `find` | `catalogo.js` · `buscarSerie()`, `favoritos.js` · clic en la lista | Buscar la serie pulsada por su `id` | No (devuelve el elemento) |
| `findIndex` | `catalogo.js` · `queVeoHoy()` | Quitar las series repetidas de las tres listas juntas (me quedo con la primera vez que sale cada `id`) | No (devuelve una posición) |
| `some` | `storage.js` · `estaEnLista()`, `catalogo.js` · `queVeoHoy()` | Saber si una serie ya está en una lista | No (devuelve true/false) |
| `filter` | `storage.js` · `alternarEnLista()`, `catalogo.js` · `obtenerSeriesVisibles()` y `queVeoHoy()`, `favoritos.js` · `renderizar()` | Quitar una serie de una lista; quedarme con las series del género y nombre buscados; las candidatas a recomendar; las series con nota para la media | No (devuelve un array nuevo) |
| `sort` | `catalogo.js` · `obtenerSeriesVisibles()`, `pintarGeneros()` y `queVeoHoy()` | Ordenar por nombre (`localeCompare`) o puntuación (`?? 0` para las que no tienen nota); ordenar géneros por repeticiones | **Sí**: por eso ordeno el array nuevo de `filter` y nunca `seriesOriginales` |
| `includes` | `catalogo.js` · `obtenerSeriesVisibles()` y `queVeoHoy()` | Saber si una serie tiene un género (en el array `genres`) | No (devuelve true/false) |
| `flatMap` | `catalogo.js` · `pintarGeneros()` y `queVeoHoy()` | Juntar los géneros de varias series en un solo array (luego `new Set` + spread quita los repetidos) | No (devuelve un array nuevo) |
| `reduce` | `catalogo.js` · `queVeoHoy()`, `favoritos.js` · `renderizar()` | Contar cuántas veces sale cada género (`{ Drama: 7 }`); sumar las notas de las series que tienen nota para la media | No (devuelve un valor nuevo) |

---

## Diseño

- **Estilo visual:** revista de programación de televisión en papel. Encaja con SeriesApp porque hace lo mismo que esas revistas: enseñarte qué hay y ayudarte a decidir qué ver.
- **Paleta:**

  | Variable | Color | Uso |
  |---|---|---|
  | `--color-fondo` | `#efe8da` papel | Fondo general, como papel de revista sin blanquear |
  | `--color-superficie` | `#fbf7ef` | Tarjetas, modal, paneles |
  | `--color-texto` | `#1a1712` tinta | Texto, bordes y sombras duras |
  | `--color-acento` | `#d63a24` rojo "en directo" | Favorita y acción principal |
  | `--color-secundario` | `#2b44b5` azul de tubo | Enlaces, géneros, foco |
  | `--color-destacado` | `#edb431` mostaza | Puntuación y botón activo |

- **Tipografía:** *Anton* (titulares estrechos en mayúsculas, como los de las revistas de TV), *IBM Plex Sans* (texto, muy legible) e *IBM Plex Mono* (datos: notas, idiomas, botones, como un teletipo).
- **Composición:** bordes de 2 px y esquinas rectas como en un impreso; sombras duras sin difuminar; la tarjeta "se levanta" al pasar el ratón.
- **Detalles propios:** barras de ajuste de color bajo la navegación; el indicador de carga son barras de señal ("Sintonizando…"); el error es una pantalla de "Sin señal"; punto rojo parpadeante de "en directo".
- **Qué aporté yo:** el botón activo (género elegido, pestaña y listas de la modal) en mostaza en vez de azul, para que case con la puntuación; el corazón de las tarjetas con el mismo botón siempre y solo el icono relleno o vacío; el botón de tema cuadrado y de tamaño fijo; el número de episodios en la modal; y el mensaje "¿Y si empezamos con…?" cuando las listas están vacías.
- **Por qué encaja con la app y con quien la va a usar:** quien usa SeriesApp quiere decidir rápido qué ver. La revista de TV es una referencia que todo el mundo reconoce, los datos van en letra de teletipo para leerlos de un vistazo y el rojo solo marca lo importante (favoritas y acciones principales). El modo oscuro sirve para usarla de noche, que es cuando se suelen ver series.

### Cómo cambiar la paleta de toda la aplicación

Todas las variables están en `:root`, en el bloque 1 de `css/styles.css`. Cambiando sus valores cambia toda la app, incluidos los componentes de Bootstrap, porque en el bloque 2 sus variables `--bs-*` apuntan a las mías. El tema oscuro (`[data-bs-theme="dark"]`) solo redefine esas mismas variables.

---

## Reto personal

### 1. Listas propias
- **Qué es:** además de favoritas, listas de Pendientes y Vistas.
- **Dónde:** botones `btn-check` en el pie de la modal (`#modal-listas`); pestañas en `favoritos.html` (`#pestanas`).
- **Cómo funciona:** cada checkbox tiene como `value` el nombre de su lista (`"favoritas"`, `"pendientes"`, `"vistas"`), el mismo que la clave en localStorage. Al abrir la modal, `estaEnLista(input.value, serie.id)` marca los que tocan; al cambiar uno, `alternarEnLista(e.target.value, serieAbierta)` añade o quita la serie y `renderizar()` repinta la página. En Mis listas, las pestañas son radios: `listaActiva = e.target.value` y se repinta esa lista con su total, su media y el número de series de cada pestaña.
- **Dificultades:** al principio usé `lista[...]` (el `<ul>`) en vez de `listas[...]` (los datos) y la página daba error. También que el ♥ cambiaba una clase al hacer clic y se perdía al repintar; lo resolví sacándolo de `estaEnLista()` al crear la tarjeta.

### 2. ¿Qué veo hoy?
- **Qué es:** botón en el catálogo que recomienda una serie según mis listas: del género que más se repite y que todavía no tengo y, si ya lo tengo todo, algo distinto o una de mis propias listas.
- **Dónde:** `#btn-que-veo` en `index.html`, función `queVeoHoy()` en `catalogo.js`; el resultado se abre en la modal con el motivo en una franja amarilla.
- **Cómo funciona:** junto las tres listas con spread, quito las series repetidas (`filter` + `findIndex`, para que una serie en dos listas no cuente doble), saco sus géneros con `flatMap` y los cuento con `reduce` en un objeto (`{ Drama: 7, Crime: 3 }`). Con `Object.entries` + `sort` me quedo con el más repetido, filtro el catálogo por ese género quitando las que ya están en mis listas (`some`) y elijo una al azar con `Math.random()`. Va de lo más parecido a mis gustos a lo menos, y cada caso tiene su mensaje:
  1. Listas vacías → una al azar del catálogo ("¿Y si empezamos con…?").
  2. Hay series de mi género favorito que no tengo → una de ellas ("Porque Drama aparece 7 veces en tus listas").
  3. Ya tengo todas las de ese género → cualquier otra que no tenga ("¿Y si ampliamos gustos con…?").
  4. Ya tengo todo el catálogo → una de Pendientes ("¿Y si nos ponemos al día…?"), si no hay, de Favoritas ("Vamos a lo seguro…") y, si no, de Vistas ("¿Nos volvemos a ver…?").

  Las funciones `alAzar()` y `recomendar()` evitan repetir el sorteo y las tres líneas de abrir la modal con el motivo en cada caso.
- **Dificultades:** entender el `reduce` con un objeto como acumulador (el `{}` del final es el valor inicial y el `?? 0` sirve para la primera vez que sale un género). Y que el motivo hay que escribirlo después de `abrirModal()`, porque `abrirModal()` lo oculta.

### 3. Modo oscuro y episodios
- **Qué es:** botón de tema claro/oscuro que se recuerda entre páginas, y el número de episodios de cada serie en la modal.
- **Dónde:** `storage.js` (tema), `api.js` · `obtenerNumEpisodios()` y `modal.js` · `pintarEpisodios()` (episodios).
- **Cómo funciona:** el tema se guarda en localStorage y se aplica con `data-bs-theme` en `<html>` al cargar cada página. Los episodios se piden a `/shows/{id}/episodes` al abrir la modal: primero sale "Cargando…" y luego el número (`length` del array).
- **Dificultades:** el icono del tema se quedaba siempre en el sol porque la barra de navegación también tiene `data-bs-theme="dark"`; lo arreglé poniendo `html` delante del selector en el CSS.

## Uso de la IA

| Dónde | Para qué |
|---|---|
| Estructura inicial (carpetas, HTML base con Bootstrap enlazado, esqueleto de archivos JS con TODOs) | Organizar el proyecto según la guía. |
| Maquetación HTML de las dos páginas y `css/styles.css` | Propuesta de paleta, tipografías y estilo "revista de programación de TV", y su maquetación con Bootstrap. Después, simplificar el CSS usando clases de Bootstrap, la cabecera fija (`sticky-top`) y el botón "volver arriba". |
| Revisión de mi JS | Encontrar fallos en mi código: me daba pistas y tareas, y yo lo corregía (por ejemplo, la nota `null`, los géneros vacíos, el `innerHTML +=` en `tarjetas.js`, `lista`/`listas` en `favoritos.js` y los nombres mal escritos en `queVeoHoy()`). |
| Arreglo de dos limitaciones | Código para quitar las series repetidas antes de contar géneros en `queVeoHoy()` y para pedir el resumen que faltaba a las series guardadas antes (`obtenerResumen()` en `api.js`, `pintarResumen()` en `modal.js`). |
| Comentarios del código | Escribir los comentarios de todos los archivos a partir de mi código, para que se entienda qué hace cada parte. Al final, revisar que todos los `// Decisión:` siguen la estructura "X, porque … (y no Y, porque …)". |
| Este README | Redactar la documentación a partir del proyecto para documentarlo todo de forma rápida; después la revisé y la ajusté yo. |

### Dónde NO usé IA y por qué
- La lógica del catálogo: búsqueda, filtro por género, orden, botones de género y el arranque con `iniciar()`, porque es lo principal del proyecto y quería entenderlo bien para la defensa.
- Las funciones de listas de `storage.js` (`leerListas`, `guardarListas`, `estaEnLista`, `alternarEnLista`) y `obtenerSeries()` en `api.js`.
- La primera versión de `crearTarjeta()` (la IA solo me señaló fallos que corregí yo).
- Las pruebas en el navegador y en móvil.

## Dónde falla mi proyecto (limitaciones conocidas)
- Solo carga la página 0 de TVMaze (~240 series), no el catálogo completo.
- Necesita conexión: sin internet no hay datos, ni Bootstrap, ni iconos, ni fuentes.
- Los episodios se piden cada vez que se abre la modal (no se guardan).
- El botón "volver arriba" se ve siempre, también al principio de la página.
