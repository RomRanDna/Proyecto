// =========================================================
// storage.js · Favoritos en localStorage (lo usan las dos páginas)
// Bloque: 💾 Persistencia
// =========================================================

const CLAVE_FAVORITOS = "seriesapp-favoritos";

// DECISIÓN QUE TIENES QUE TOMAR: qué guardas de cada favorita.
//  a) Solo los id → favoritos.html tendría que volver a pedir la API.
//  b) Objetos con lo necesario (id, name, image, rating, genres…) →
//     favoritos.html funciona sin hacer otra petición.
// Decisión: … , porque … (y no … , porque …)

// TODO: leerFavoritos()
//  - JSON.parse de localStorage.getItem(CLAVE_FAVORITOS)
//  - Si todavía no hay nada guardado (null), devolver [] para que la app funcione igual.

// TODO: guardarFavoritos(lista)
//  - localStorage.setItem con JSON.stringify

// TODO: esFavorita(id)  → true/false (pista: un método de array que devuelve booleano)

// TODO: alternarFavorita(serie)
//  - Si ya está, quitarla; si no, añadirla.
//  - Aquí encaja bien el spread para añadir sin modificar: [...favoritos, nueva]
//  - Después: guardar y volver a pintar.
