// =========================================================
// modal.js · Modal de detalle (la usan las dos páginas)
// Bloque: 🧱 DOM y estado · 🖱️ Eventos
// =========================================================
// renderizar() es la de la página en la que estés (catálogo o Mis listas).

// Decisión: modal.js aparte, porque la modal está en las dos páginas (y no en catalogo.js, porque Mis listas no la tendría).

// La serie que se ve ahora en la modal (la usan los botones de listas).
let serieAbierta = null;

// Abre la modal con los datos de una serie.
function abrirModal(serie) {
    // TODO: serieAbierta = serie.
    // TODO: rellenar #modal-titulo y #modal-cuerpo con un template literal (ejemplo en index.html).
    // TODO: ocultar #modal-motivo (añadir d-none; solo lo enseña "¿Qué veo hoy?").
    // TODO: cada checkbox de #modal-listas (forEach): input.checked = estaEnLista(input.value, serie.id).
    // TODO: bootstrap.Modal.getOrCreateInstance("#modal-detalle").show();
};

// TODO: "change" con delegación en #modal-listas → alternarEnLista(e.target.value, serieAbierta) → renderizar().
