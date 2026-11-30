// =========================================================
// detalle.js · Lógica de detalle.html (ficha semántica)
// La estructura está en el HTML; aquí solo se rellenan los huecos.
// =========================================================

// ---------- LEER EL ID DE LA URL ----------
// TODO: new URLSearchParams(location.search).get("id")
//  - Si no hay id → mostrar #error con un mensaje claro.

// ---------- PEDIR LA SERIE ----------
// TODO: función async que haga fetch a `https://api.tvmaze.com/shows/${id}`
//  - Comprobar response.ok (si el id no existe, TVMaze devuelve 404).
//  - try/catch → #error visible para el usuario; finally → ocultar #cargando.

// ---------- RELLENAR LA FICHA ----------
// TODO: rellenarFicha(serie)
//  - Desestructurar: const { name, image, summary, genres, rating, premiered,
//    language, status, type, runtime, averageRuntime, ended, officialSite,
//    network, schedule } = serie;
//  - textContent en #detalle-nombre, #detalle-idioma, #miga-nombre, document.title…
//  - summary trae HTML → innerHTML en #detalle-resumen.
//  - genres → map a <li> con template literals → #detalle-generos.
//  - Cuidado con los null: image, rating.average, network, officialSite, ended.
//  - Quitar d-none a #ficha (classList).

// ---------- ACCIONES ----------
// TODO: click en #detalle-favorito → alternarFavorita(...) y cambiar el texto/clase.
// TODO: (listas propias) click en los botones [data-lista] → leer dataset.lista
//       y añadir/quitar la serie de esa lista.
