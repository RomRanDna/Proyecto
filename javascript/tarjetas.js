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

    // Valores por defecto: la API puede traer datos vacíos o null.
    const generos = serie.genres.length !== 0 ? serie.genres.join(" · ") : "Sin géneros";
    const imagen = serie.image ? serie.image.medium : "img/sin-imagen.svg";
    const rating = serie.rating.average ? serie.rating.average : " - ";
    const language = serie.language ? serie.language : "Idioma desconocido";

    // Decisión: el ♥ sale de localStorage, porque así se ve bien al repintar (y no con una clase al hacer clic, porque se pierde).
    const favorita = estaEnLista("favoritas", serie.id);

    item.innerHTML = `
        <article class="card tarjeta h-100 bg-body-tertiary ${favorita ? "border-danger" : ""}" data-id="${serie.id}" tabindex="0">
            <div class="position-relative border-bottom">
                <div class="ratio ratio-poster bg-dark">
                    <img src="${imagen}" class="object-fit-cover" alt="Póster de ${serie.name}" loading="lazy">
                </div>
                <span class="badge text-bg-warning border border-dark position-absolute top-0 end-0 m-2">★ ${rating}</span>
                <button type="button" class="btn btn-light btn-sm text-danger position-absolute top-0 start-0 m-2" aria-label="${favorita ? `Quitar ${serie.name} de` : `Añadir ${serie.name} a`} favoritas"><i class="bi ${favorita ? "bi-heart-fill" : "bi-heart"}" aria-hidden="true"></i></button>
            </div>
            <div class="card-body d-flex flex-column gap-1">
                <h2 class="card-title fs-4 mb-0">${serie.name}</h2>
                <p class="dato small text-uppercase text-primary mb-0">${generos}</p>
                <p class="dato small text-body-secondary border-top border-1 border-dashed mt-auto pt-2 mb-0">${language}</p>
            </div>
        </article>
    `;

    return item;
}
