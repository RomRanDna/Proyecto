// =========================================================
// tarjetas.js · Generar el HTML de una tarjeta (lo usan las dos páginas)
// Bloque: 🧱 DOM y estado · ⚙️ Template literals
// =========================================================

// TODO: crearTarjeta(serie) → devuelve un string de HTML con template literals.
//  - Imagen (image.medium; ojo, algunas series no tienen imagen → poner una por defecto)
//  - Nombre, géneros, rating.average (también puede venir null)
//  - data-id="${serie.id}" en el elemento raíz de la tarjeta
//  - Botón de favorito con su propio data-* (p. ej. data-accion="favorito")
//  - Si es favorita, la clase .es-favorita
//
// Pista para el requisito de desestructuración en un callback:
//  series.map(({ id, name, genres }) => ...)
