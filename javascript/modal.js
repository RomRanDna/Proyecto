// =========================================================
// modal.js · Modal de detalle (la usan las dos páginas)
// Bloque: 🧱 DOM y estado · 🖱️ Eventos
// =========================================================
// renderizar() es la de la página en la que estés (catálogo o Mis listas).

// Decisión: modal.js aparte, porque la modal está en las dos páginas (y no en catalogo.js, porque Mis listas no la tendría).

// La serie que se ve ahora en la modal (la usan los botones de listas).
let serieAbierta = null;

// Elementos de la modal ("modal" delante para no chocar con las variables de catalogo.js).
const modalTitulo = document.querySelector("#modal-titulo");
const modalCuerpo = document.querySelector("#modal-cuerpo");
const modalMotivo = document.querySelector("#modal-motivo");
const modalListas = document.querySelector("#modal-listas");

// Abre la modal con los datos de una serie.
function abrirModal(serie) {
    serieAbierta = serie;

    // Valores por defecto, igual que en tarjetas.js.
    const imagen = serie.image ? serie.image.medium : "img/sin-imagen.svg";
    const generos = serie.genres.length !== 0 ? serie.genres.join(" · ") : "Sin géneros";
    const rating = serie.rating.average ? serie.rating.average : " - ";
    const idioma = serie.language ? serie.language : "Idioma desconocido";
    const duracion = serie.averageRuntime ? `${serie.averageRuntime} min` : " - ";
    // undefined = guardada antes de añadir el resumen (lo pide pintarResumen); null = la API no tiene resumen.
    const resumen = serie.summary === undefined ? "Cargando…" : serie.summary ?? "";

    modalTitulo.textContent = serie.name;

    modalCuerpo.innerHTML = `
        <div class="row g-4">
            <div class="col-md-4"><img class="img-fluid border" src="${imagen}" alt="Póster de ${serie.name}"></div>
            <div class="col-md-8">
                <div id="modal-resumen">${resumen}</div>
                <dl class="row dato small mt-3 mb-0">
                    <dt class="col-4 fw-normal text-uppercase text-body-secondary">Géneros</dt><dd class="col-8">${generos}</dd>
                    <dt class="col-4 fw-normal text-uppercase text-body-secondary">Nota</dt><dd class="col-8">★ ${rating}</dd>
                    <dt class="col-4 fw-normal text-uppercase text-body-secondary">Idioma</dt><dd class="col-8">${idioma}</dd>
                    <dt class="col-4 fw-normal text-uppercase text-body-secondary">Duración</dt><dd class="col-8">${duracion}</dd>
                    <dt class="col-4 fw-normal text-uppercase text-body-secondary">Episodios</dt><dd class="col-8" id="modal-episodios">Cargando…</dd>
                </dl>
            </div>
        </div>
    `;

    // El motivo solo lo enseña "¿Qué veo hoy?".
    modalMotivo.classList.add("d-none");

    // Marca los botones de las listas en las que ya está la serie.
    modalListas.querySelectorAll("input").forEach(input => {
        input.checked = estaEnLista(input.value, serie.id);
    });

    bootstrap.Modal.getOrCreateInstance("#modal-detalle").show();

    pintarEpisodios(serie);

    if (serie.summary === undefined) pintarResumen(serie);
}

// Pide el resumen de una serie guardada sin él, lo escribe en la modal y lo guarda en sus listas.
// Decisión: pedirlo al abrir la modal y guardarlo, porque así se arregla solo la primera vez (y no obligar a quitar y volver a añadir la serie, porque es trabajo extra para el usuario).
async function pintarResumen(serie) {
    const celda = document.querySelector("#modal-resumen");
    try {
        const resumen = await obtenerResumen(serie.id);
        celda.innerHTML = resumen;

        // Lo guardo en todas las listas donde esté esa serie.
        const listas = leerListas();
        Object.values(listas).forEach(lista => {
            lista.forEach(guardada => {
                if (guardada.id === serie.id) guardada.summary = resumen;
            });
        });
        guardarListas(listas);
    } catch {
        celda.textContent = "";
    }
}

// Pide los episodios y los escribe en la modal (o " - " si falla).
// Decisión: pido los episodios al abrir la modal, porque /shows no los trae (y no al cargar, porque serían cientos de peticiones).
async function pintarEpisodios(serie) {
    const celda = document.querySelector("#modal-episodios");
    try {
        celda.textContent = await obtenerNumEpisodios(serie.id);
    } catch {
        celda.textContent = " - ";
    }
}

// Clic en un botón de lista: la añade o la quita y vuelve a pintar la página.
// Decisión: delegación en #modal-listas, porque un listener sirve para los 3 botones (y no uno por botón, porque repite código).
modalListas.addEventListener("change", (e) => {
    alternarEnLista(e.target.value, serieAbierta);
    renderizar();
});

// Al empezar a cerrar la modal, quita el foco de dentro.
// Decisión: blur() en hide.bs.modal, porque Bootstrap pone aria-hidden al cerrar y Chrome avisa si el foco sigue dentro (y no quitar aria-hidden, porque lo pone Bootstrap).
document.querySelector("#modal-detalle").addEventListener("hide.bs.modal", () => {
    document.activeElement.blur();
});
