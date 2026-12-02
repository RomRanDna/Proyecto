// =========================================================
// tarjetas.js · Generar el HTML de una tarjeta (lo usan las dos páginas)
// Bloque: 🧱 DOM y estado · ⚙️ Template literals
// =========================================================

// Crea el <li> de la tarjeta de una serie (imagen, nota, ♥, nombre, géneros, idioma).
// Decisión: crearTarjeta en un archivo aparte, porque la usan el catálogo y Mis listas (y no copiarla en cada página, porque habría que cambiarla en dos sitios).
// Decisión: createElement + template literal, porque creo el <li> con classList y relleno su HTML de una vez (y no innerHTML +=, porque rehace toda la lista en cada vuelta).
function crearTarjeta(serie) {
    const item = document.createElement("li");

    item.classList.add("col");

    const generos = serie.genres.length !== 0 ? serie.genres.join(" ·   ") : "Sin géneros";
    const imagen = serie.image ? serie.image.medium : "img/sin-imagen.svg";
    const rating = serie.rating.average ? serie.rating.average : " - ";

    item.innerHTML = `
        <article class="tarjeta-serie" data-id="${serie.id}" tabindex="0">
            <div class="tarjeta-serie__poster">
                <img src="${imagen}" alt="Póster de ${serie.name}" loading="lazy">
                <span class="tarjeta-serie__nota">★ ${rating}</span>
                <button type="button" class="btn-fav" data-accion="favorito" aria-label="Añadir ${serie.name} a favoritas">♡</button>
            </div>
            <div class="tarjeta-serie__cuerpo">
                <h2 class="tarjeta-serie__titulo">${serie.name}</h2>
                <p class="tarjeta-serie__generos">${generos}</p>
                <p class="tarjeta-serie__meta dato">${serie.language}</p>
            </div>
         </article>
    `;

    return item;
}
