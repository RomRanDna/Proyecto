// =========================================================
// modal.js · Modal de detalle (la usan las dos páginas)
// Bloque: 🧱 DOM y estado · 🖱️ Eventos
// =========================================================
// Va después de storage.js y tarjetas.js, y antes de catalogo.js / favoritos.js.
// Cada página tiene su propia renderizar(): modal.js llama a la de la página en la que esté.

// Decisión: … , porque … (y no … , porque …)

// La serie que se ve ahora en la modal (la usan los botones de listas).
let serieAbierta = null;

// TODO: abrirModal(serie)
//  - Guardar la serie en serieAbierta.
//  - Rellenar #modal-titulo y #modal-cuerpo (template literal; ejemplo en index.html).
//    summary viene con etiquetas HTML (<p>, <b>) de la API.
//  - Ocultar #modal-motivo (classList.add("d-none")).
//  - Marcar los botones de #modal-listas: para cada [data-lista],
//    classList.toggle("en-lista", estaEnLista(boton.dataset.lista, serie.id)).
//  - Abrir: bootstrap.Modal.getOrCreateInstance("#modal-detalle").show()

function abrirModal(serie) {

};

// TODO: "click" con DELEGACIÓN en #modal-listas
//  - closest("[data-lista]") → si es null, return.
//  - alternarEnLista(boton.dataset.lista, serieAbierta)
//  - boton.classList.toggle("en-lista")
//  - renderizar()   ← repinta el catálogo o Mis listas, según la página
