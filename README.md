# SeriesApp

Aplicación para descubrir series (API de TVMaze) y guardar tus favoritas.

Proyecto final del 1.er trimestre · DWEC + DIW · CFGS DAW 2.º

---

## Cómo abrir y usar la aplicación

1. Descomprimir el ZIP.
2. Abrir `index.html` en el navegador (doble clic; no hace falta servidor).
3. …

## Capturas

| Catálogo | Modal de detalle | Favoritos |
|---|---|---|
| ![Catálogo](img/captura-catalogo.png) | ![Detalle](img/captura-modal.png) | ![Favoritos](img/captura-favoritos.png) |

## Estructura

```
index.html          → Catálogo + modal de detalle
favoritos.html      → Favoritos
css/styles.css      → Estilos propios (paleta en :root)
javascript/
  api.js            → Petición a TVMaze
  storage.js        → localStorage (favoritos)
  tarjetas.js       → HTML de las tarjetas (compartido)
  catalogo.js       → Lógica del catálogo
  favoritos.js      → Lógica de favoritos
img/                → Imágenes propias y capturas
```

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

### 💾 Persistencia
- **Elegí:**
- **Por qué:**
- **Descarté:**

### 🎨 Interfaz y estilos
- **Elegí:**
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

- **Estilo visual:**
- **Paleta:** (colores y por qué)
- **Tipografía:** (fuentes y por qué)
- **Composición:**
- **Qué aporté yo:**
- **Por qué encaja con la app y con quien la va a usar:**

### Cómo cambiar la paleta de toda la aplicación

Todas las variables de color están en `:root`, al principio de `css/styles.css`. Cambiando sus valores cambia toda la app, incluidos los componentes de Bootstrap enlazados a ellas.

---

## Reto personal

- **Qué añadí:**
- **Cómo funciona:**
- **Dificultades:**

## Uso de la IA

| Dónde | Para qué |
|---|---|
| Estructura inicial (carpetas, HTML base con Bootstrap enlazado, esqueleto de archivos con TODOs) | Ahorrar tiempo en una parte mecánica y organizar el proyecto según la guía. El código lo escribí yo. |
| | |

### Dónde NO usé IA y por qué
-

## Limitaciones conocidas
-
