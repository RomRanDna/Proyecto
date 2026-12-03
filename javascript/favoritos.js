// =========================================================
// favoritos.js · Lógica de favoritos.html
// Usa abrirModal() de modal.js (ahí están también los botones de listas de la modal).
// =========================================================

// ---------- ESTADO ----------

// Las tres listas guardadas en localStorage.
// Decisión: leo las listas de localStorage, porque es lo único que comparten las dos páginas (y no seriesOriginales, porque solo existe en index.html).
let listas = leerListas();
let listaActiva = "favoritas";   // la pestaña elegida

const lista = document.querySelector("#favoritos");
const sinFavoritas = document.querySelector("#sin-favoritas");
const pestanas = document.querySelector("#pestanas");

// ---------- PINTAR ----------

// Pinta las tarjetas de la lista elegida (o el mensaje si está vacía), las estadísticas y los contadores.
function renderizar() {
    listas = leerListas();
    const actual = listas[listaActiva];

    sinFavoritas.classList.toggle("d-none", actual.length !== 0);

    lista.innerHTML = "";

    actual.forEach(serie => {
        lista.appendChild(crearTarjeta(serie));
    });

    // Total y nota media de la lista elegida (si ninguna tiene nota, "–").
    // Decisión: la media solo cuenta las series con nota, porque las que no tienen bajarían la media (y no contarlas como 0, porque no es su nota real).
    const conNota = actual.filter(serie => serie.rating.average);
    const suma = conNota.reduce((total, serie) => total + serie.rating.average, 0);
    document.querySelector("#total-favoritas").textContent = actual.length;
    document.querySelector("#media-favoritas").textContent = conNota.length !== 0 ? (suma / conNota.length).toFixed(1) : "–";

    // Número de series de cada pestaña.
    document.querySelector("#num-favoritas").textContent = listas.favoritas.length;
    document.querySelector("#num-pendientes").textContent = listas.pendientes.length;
    document.querySelector("#num-vistas").textContent = listas.vistas.length;
}

// ---------- EVENTOS ----------

// Clic en una tarjeta: el ♥ la marca o desmarca como favorita; el resto abre la modal.
// Decisión: delegación en la lista, porque las tarjetas se crean en cada renderizar() (y no un listener por tarjeta, porque se perderían al repintar).
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");   // el único botón de la tarjeta es el ♥

    // Buscar la serie de la tarjeta (== porque dataset da texto y id es número).
    const tarjeta = e.target.closest("[data-id]");
    if (tarjeta === null) return;   // clic en el hueco entre tarjetas
    const serie = listas[listaActiva].find(serie => serie.id == tarjeta.dataset.id);

    if (btn === null) {
        abrirModal(serie);
    } else {
        alternarEnLista("favoritas", serie);
        renderizar();
    }
});

// Enter sobre una tarjeta enfocada (con Tab): abre la modal, igual que el clic.
lista.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("[data-id]")) {
        abrirModal(listas[listaActiva].find(serie => serie.id == e.target.dataset.id));
    }
});

// ---------- PESTAÑAS DE LISTAS ----------

// Al cambiar de pestaña, guarda la lista elegida y vuelve a pintar.
// Decisión: delegación en #pestanas, porque un listener sirve para las 3 (y no uno por pestaña, porque repite código).
pestanas.addEventListener("change", (e) => {
    listaActiva = e.target.value;
    renderizar();
});

// ---------- ARRANQUE ----------

renderizar();
