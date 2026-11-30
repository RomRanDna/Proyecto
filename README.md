# SeriesApp

Aplicación para descubrir series (API de TVMaze), ver su ficha y organizarlas en listas propias (favoritas, pendientes, vistas).

Proyecto final del 1.er trimestre · DWEC + DIW · CFGS DAW 2.º

---

## Cómo abrir y usar la aplicación

1. Descomprimir el ZIP.
2. Abrir `index.html` en el navegador (doble clic; no hace falta servidor). Necesita conexión a internet para la API, Bootstrap y las fuentes.
3. **Catálogo:** buscar por nombre (la lista se actualiza al escribir; `Esc` limpia), filtrar por género con los chips y ordenar con el desplegable.
4. **Detalle rápido:** pulsar una tarjeta abre una ventana modal. El corazón de la tarjeta marca/desmarca favorita sin abrir la modal.
5. **Ficha completa:** desde la modal, "Ver ficha completa" abre `detalle.html?id=…`.
6. **Mis listas:** `favoritos.html` muestra cada lista, cuántas series tiene y su puntuación media.

## Capturas

| Catálogo | Modal de detalle | Ficha | Mis listas |
|---|---|---|---|
| ![Catálogo](img/captura-catalogo.png) | ![Modal](img/captura-modal.png) | ![Ficha](img/captura-detalle.png) | ![Mis listas](img/captura-listas.png) |

## Estructura

```
index.html          → Catálogo + modal de detalle rápido (contenido generado con JS)
detalle.html        → Ficha completa de una serie (estructura semántica en el HTML)
favoritos.html      → Mis listas: favoritas, pendientes, vistas
css/styles.css      → Estilos propios (paleta y tipografía en :root, al principio)
javascript/
  api.js            → Petición a TVMaze
  storage.js        → localStorage (listas) y sessionStorage
  tarjetas.js       → HTML de las tarjetas (compartido)
  catalogo.js       → Lógica del catálogo
  detalle.js        → Lógica de la ficha
  favoritos.js      → Lógica de Mis listas
img/                → Imágenes propias y capturas
```

### Dos detalles distintos

| | Modal (`index.html`) | Ficha (`detalle.html`) |
|---|---|---|
| Cómo se construye | El contenido lo genera JS con template literals | La estructura está escrita en HTML; JS solo rellena huecos con `id` |
| Etiquetas | `div` genéricos dentro de la modal de Bootstrap | `article`, `header`, `figure`, `section`, `dl`, `aside`, `time` |
| Datos | Los del array ya cargado (sin nueva petición) | Petición nueva a `/shows/:id` |
| Para qué | Vistazo rápido sin salir del catálogo | Página enlazable, con toda la información |

---

## Decisiones técnicas

Por cada bloque: qué elegí, por qué y qué alternativa descarté.

### 🌐 Datos y asincronía
- **Elegí:**
- **Por qué:**
- **Descarté:**

### 🧮 Métodos de array
- **Elegí:**
- **Por qué:**
- **Descarté:**

### ⚙️ Funciones y sintaxis moderna
- **Elegí:**
- **Por qué:**
- **Descarté:**

### 🖱️ Eventos
- **Elegí:**
- **Por qué:**
- **Descarté:**

### 🧱 DOM y estado
- **Elegí:**
- **Por qué:**
- **Descarté:**

### 💾 Persistencia (localStorage y sessionStorage)
- **localStorage:** (qué guardo y por qué debe sobrevivir al cerrar el navegador)
- **sessionStorage:** (qué guardo y por qué solo durante la sesión)
- **Descarté:**

### 🎨 Interfaz y estilos
- **Elegí:** Bootstrap 5 para la rejilla responsive, el menú plegable y la modal; estilos propios en `css/styles.css` para toda la identidad visual.
- **Por qué:**
- **Descarté:**

## Tabla de métodos de array

| Método | Archivo / función | Para qué lo uso | ¿Mutable? |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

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
- **Dónde:** botones `data-lista` en la modal y en la ficha; pestañas en `favoritos.html`.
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
| Estructura inicial (carpetas, HTML base con Bootstrap enlazado, esqueleto de archivos JS con TODOs) | Organizar el proyecto según la guía. Los TODO son pistas; el código JS lo escribí yo. |
| Maquetación HTML de las tres páginas y `css/styles.css` | Propuesta de paleta, tipografías y estilo "revista de programación de TV", y su maquetación con Bootstrap. Revisé y ajusté: … |
| Este README (estructura y sección de diseño) | Plantilla de las secciones. Las decisiones técnicas las redacté yo. |
| | |

### Dónde NO usé IA y por qué
-

## Dónde falla mi proyecto (limitaciones conocidas)
- Solo carga la página 0 de TVMaze (~240 series), no el catálogo completo.
- Necesita conexión: sin internet no hay datos, ni Bootstrap, ni fuentes.
-
