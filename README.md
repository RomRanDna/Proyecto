# SeriesApp

Aplicación para descubrir series (API de TVMaze), ver su detalle y organizarlas en listas propias (favoritas, pendientes, vistas).

Proyecto final del 1.er trimestre · DWEC + DIW · CFGS DAW 2.º

---

## Cómo abrir y usar la aplicación

1. Descomprimir el ZIP.
2. Abrir `index.html` en el navegador (doble clic; no hace falta servidor). Necesita conexión a internet para la API, Bootstrap y las fuentes.
3. **Catálogo:** buscar por nombre (la lista se actualiza al escribir; `Esc` limpia), filtrar por género con los chips y ordenar con el desplegable.
4. **Detalle:** pulsar una tarjeta abre una ventana modal con la información ampliada y los botones de listas. El corazón de la tarjeta marca/desmarca favorita sin abrir la modal.
5. **Mis listas:** `favoritos.html` muestra cada lista, cuántas series tiene y su puntuación media.

## Capturas

| Catálogo | Modal de detalle | Mis listas |
|---|---|---|
| ![Catálogo](img/captura-catalogo.png) | ![Modal](img/captura-modal.png) | ![Mis listas](img/captura-listas.png) |

## Estructura

```
index.html          → Catálogo + modal de detalle (contenido generado con JS)
favoritos.html      → Mis listas: favoritas, pendientes, vistas (+ la misma modal)
css/styles.css      → Estilos propios (paleta y tipografía en :root, al principio)
javascript/
  api.js            → Petición a TVMaze
  storage.js        → localStorage (listas) y sessionStorage
  tarjetas.js       → HTML de las tarjetas (compartido)
  modal.js          → Modal de detalle y sus botones de listas (compartido)
  catalogo.js       → Lógica del catálogo
  favoritos.js      → Lógica de Mis listas
img/                → Imágenes propias y capturas
```

---

## Decisiones técnicas

Por cada bloque: qué elegí, por qué y qué alternativa descarté.

### 🌐 Datos y asincronía
- **Elegí:** `fetch` con `async/await` en `obtenerSeries()` (`api.js`). Compruebo `respuesta.ok` y, si no, lanzo un `Error`. El `try/catch/finally` está en `iniciar()` (`catalogo.js`).
- **Por qué:** `async/await` se lee de arriba abajo. `fetch` no falla con un 404 o un 500, por eso compruebo `ok`. El error se recoge en `iniciar()` porque allí lo enseño en pantalla (bloque "Sin señal"); el `finally` oculta la carga pase lo que pase.
- **Descarté:** `.then()` encadenados (más difícil de leer) y poner el `try/catch` en `api.js` (no conoce el HTML y el error se quedaría escondido).

### 🧮 Métodos de array
- **Elegí:**
- **Por qué:**
- **Descarté:**

### ⚙️ Funciones y sintaxis moderna
- **Elegí:**
- **Por qué:**
- **Descarté:**

### 🖱️ Eventos
- **Elegí:** `input` en el buscador (filtra al escribir), `change` en el desplegable de orden, `click` con **delegación** en la lista de tarjetas, `click` con delegación en los botones de género, y `keydown` (Esc limpia la búsqueda; Enter sobre una tarjeta enfocada abre la modal). El ♥ usa `stopPropagation()` + `return` para no abrir la modal.
- **Por qué:** las tarjetas y los chips se crean y se borran en cada `renderizar()`, así que un solo listener en el contenedor sigue funcionando; con `closest()` sé qué se ha pulsado. `input` responde a cada letra, sin botón de buscar.
- **Descarté:** un listener por tarjeta (se pierden al repintar) y `keyup` (`keydown` responde antes).

### 🧱 DOM y estado
- **Elegí:** los datos viven en arrays (`seriesOriginales`, `seriesVisibles`). Una sola función, `renderizar()`, vacía la lista y la vuelve a pintar. Cada tarjeta la crea `crearTarjeta()` (`tarjetas.js`) con `createElement("li")` + template literal, y guarda su id en `data-id`.
- **Por qué:** así la pantalla siempre refleja el estado. `crearTarjeta()` va en un archivo aparte porque la usan el catálogo y Mis listas; por lo mismo, la modal está en las dos páginas y su lógica en `modal.js`.
- **Descarté:** cambiar tarjetas sueltas (se desincronizan), `innerHTML +=` (rehace toda la lista en cada vuelta) y copiar el template en cada página.

### 💾 Persistencia (localStorage y sessionStorage)
- **localStorage:** las tres listas (favoritas, pendientes, vistas) en un solo objeto JSON con la clave `seriesapp-listas` (`storage.js`). Deben seguir ahí al cerrar el navegador, y es la única forma de pasar las listas de `index.html` a `favoritos.html`. De cada serie guardo los datos que pinta la tarjeta (`id`, `name`, `image`, `genres`, `rating`, `language`, `averageRuntime`) para que Mis listas no tenga que volver a pedir la API.
- **sessionStorage:** (qué guardo y por qué solo durante la sesión)
- **Descarté:** guardar solo los `id` (Mis listas tendría que volver a pedir la API) y una clave por lista (tres lecturas en vez de una).

### 🎨 Interfaz y estilos
- **Elegí:** Bootstrap 5.3.9 para casi todo: rejilla responsive, `navbar`, `card` (tarjetas), `modal`, `badge`, `list-group` (planificador), `ratio` y `object-fit-cover` (pósters), botones `btn` y utilidades (`d-flex`, `p-3`, `border`, `sticky-top`, `min-vh-100`…). Los géneros son botones `btn` normales y el elegido lleva la clase `active` de Bootstrap; las pestañas de Mis listas y los botones de listas de la modal son **`btn-check`** (radio y checkbox de Bootstrap con aspecto de botón). El modo oscuro es el de Bootstrap 5.3 (`data-bs-theme="dark"`). En `css/styles.css` solo queda la paleta, las fuentes y los detalles propios (barras de ajuste, "en directo", carga, "sin señal", sombras duras).
- **Por qué:** con las variables `--bs-*` apuntando a mi paleta, todas las clases de Bootstrap usan mis colores, bordes y fuentes (también `btn-danger`, `text-primary`, `bg-body-tertiary`…), así el CSS propio es mucho más corto. Con `btn-check` el navegador marca el botón elegido y Bootstrap lo pinta: JS lee la opción con `e.target.value` y no tiene que mover clases ni usar `data-*` (el único `data-*` propio es `data-id` en la tarjeta). La cabecera es `sticky-top` y "volver arriba" es un enlace a `#top`, sin JS.
- **Descarté:** la alfa de Bootstrap 6 (no es estable y el enunciado pide Bootstrap 5), clases de botón y de tarjeta propias (repetían lo que Bootstrap ya hace) y un atributo propio para el modo oscuro (Bootstrap 5.3 ya trae `data-bs-theme`).

## Tabla de métodos de array

| Método | Archivo / función | Para qué lo uso | ¿Mutable? |
|---|---|---|---|
| `forEach` | `catalogo.js` · `renderizar()` | Crear y añadir una tarjeta por cada serie visible | No (no devuelve nada ni cambia el array) |
| `join` | `tarjetas.js` · `crearTarjeta()` | Unir los géneros en un texto con " · " | No (devuelve un texto nuevo) |
| `find` | `catalogo.js` · clic en la lista | Buscar la serie pulsada por su `id` | No (devuelve el elemento) |
| `some` | `storage.js` · `estaEnLista()` | Saber si una serie ya está en una lista | No (devuelve true/false) |
| `filter` | `storage.js` · `alternarEnLista()` y `catalogo.js` · `obtenerSeriesVisibles()` | Quitar una serie de una lista; quedarme con las series del género y nombre buscados | No (devuelve un array nuevo) |
| `sort` | `catalogo.js` · `obtenerSeriesVisibles()` | Ordenar por nombre (`localeCompare`) o puntuación (`?? 0` para las que no tienen nota) | **Sí**: por eso ordeno el array nuevo de `filter` y nunca `seriesOriginales` |
| `includes` | `catalogo.js` · `obtenerSeriesVisibles()` | Saber si una serie tiene el género elegido (en el array `genres`) | No (devuelve true/false) |
| `flatMap` | `catalogo.js` · `pintarGeneros()` | Juntar los géneros de todas las series en un solo array (luego `new Set` + spread quita los repetidos) | No (devuelve un array nuevo) |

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
  | `--color-secundario` | `#2b44b5` azul de tubo | Enlaces, géneros, filtro activo |
  | `--color-destacado` | `#edb431` mostaza | Puntuación |

- **Tipografía:** *Anton* (titulares estrechos en mayúsculas, como los de las revistas de TV), *IBM Plex Sans* (texto, muy legible) e *IBM Plex Mono* (datos: notas, fechas, idiomas, como un teletipo).
- **Composición:** bordes de 2 px y esquinas rectas como en un impreso; sombras duras sin difuminar; la tarjeta "se levanta" al pasar el ratón.
- **Detalles propios:** barras de ajuste de color bajo la navegación; el indicador de carga son barras de señal ("Sintonizando…"); el error es una pantalla de "Sin señal"; punto rojo parpadeante de "en directo".
- **Qué aporté yo:**
- **Por qué encaja con la app y con quien la va a usar:**

### Cómo cambiar la paleta de toda la aplicación

Todas las variables están en `:root`, en el bloque 1 de `css/styles.css`. Cambiando sus valores cambia toda la app, incluidos los componentes de Bootstrap, porque en el bloque 2 sus variables `--bs-*` apuntan a las mías. El tema oscuro (`[data-tema="oscuro"]`) solo redefine esas mismas variables.

---

## Reto personal

### 1. Listas propias
- **Qué es:** además de favoritas, listas de Pendientes y Vistas.
- **Dónde:** botones `data-lista` en la modal; pestañas en `favoritos.html`.
- **Cómo funciona:**
- **Dificultades:**

### 2. ¿Qué veo hoy?
- **Qué es:** botón en el catálogo que recomienda una serie del género que más se repite en mis listas.
- **Dónde:** `#btn-que-veo` en `index.html`; el resultado se abre en la modal con el motivo.
- **Cómo funciona:**
- **Dificultades:**

### 3. Planificador de maratón
- **Qué es:** eliges series de Pendientes, cuántos episodios de cada una y la hora de inicio, y calcula la duración total, la hora de fin y un horario con pausas.
- **Dónde:** sección al final de `favoritos.html`.
- **Cómo funciona:**
- **Dificultades:**

## Uso de la IA

| Dónde | Para qué |
|---|---|
| Estructura inicial (carpetas, HTML base con Bootstrap enlazado, esqueleto de archivos JS con TODOs) | Organizar el proyecto según la guía. |
| Maquetación HTML de las dos páginas y `css/styles.css` | Propuesta de paleta, tipografías y estilo "revista de programación de TV", y su maquetación con Bootstrap. Después, simplificar el CSS usando clases de Bootstrap, la cabecera fija (`sticky-top`) y el botón "volver arriba". Revisé y ajusté: … |
| Revisión de mi JS | Encontrar fallos en mi código: me daba pistas y tareas, y yo lo corregía (por ejemplo, la nota `null`, los géneros vacíos y el `innerHTML +=` en `tarjetas.js`). |
| Corrección de `catalogo.js` | Yo había escrito el filtro, el orden y los eventos; la IA corrigió los fallos: `value` en vez de `textContent`, `localeCompare` para ordenar texto, `?? 0` para las notas `null`, `dataset.genero` en los chips, `Number` + `===` con el `data-id`, y añadió Enter sobre la tarjeta, "sin resultados" y "Reintentar". |
| Comentarios `// Decisión:` | Redactarlos de forma corta a partir de lo que yo había elegido. |
| `PLAN.md` y este README | Organizar las tareas por día y la plantilla de las secciones. |

### Dónde NO usé IA y por qué
-

## Dónde falla mi proyecto (limitaciones conocidas)
- Solo carga la página 0 de TVMaze (~240 series), no el catálogo completo.
- Necesita conexión: sin internet no hay datos, ni Bootstrap, ni fuentes.
- El botón "volver arriba" se ve siempre, también al principio de la página.
