// =========================================================
// favoritos.js · Lógica de favoritos.html
// =========================================================

// ---------- ESTADO ----------

// Las tres listas guardadas en localStorage.
let listas = leerListas();
let listaActiva = "favoritas";   // la pestaña elegida
const lista = document.querySelector("#favoritos");
const sinFavoritas = document.querySelector("#sin-favoritas");

// ---------- PINTAR ----------

// Pinta las tarjetas de la lista elegida (o el mensaje si está vacía).
function renderizar() {
    // TODO: lista[...] → listas[...] en el toggle y en el forEach (lista es el <ul>, listas son los datos).
    // TODO: #total-favoritas → length.
    // TODO: #media-favoritas → reduce de rating.average (?? 0), entre length (si es 0, no dividas) → toFixed(1).
    // TODO: #num-favoritas, #num-pendientes, #num-vistas → length de cada lista.

    listas = leerListas();

    sinFavoritas.classList.toggle("d-none", listas[listaActiva].length !== 0);

    lista.innerHTML = "";

    listas[listaActiva].forEach(serie => {    

        lista.appendChild(crearTarjeta(serie));

    });

}

// ---------- EVENTOS ----------

// Clic en una tarjeta: el ♥ la quita de la lista; el resto abre la modal.
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");   // el único botón de la tarjeta es el ♥
    // TODO: buscar la serie: closest("[data-id]").dataset.id → find en listas[listaActiva] (== como en catalogo.js).
    // TODO: si no es el ♥ (btn === null) → abrirModal(serie) y return (en vez de solo return).
    if (btn === null) return;

    // TODO: cambiar estas dos líneas por alternarEnLista(listaActiva, serie): toggle("favorita") se pierde al repintar.
    const tarjeta = btn.closest(".card");
    tarjeta.classList.toggle("favorita");
    renderizar();

})


// ---------- PESTAÑAS DE LISTAS ----------
// TODO: "change" con delegación en #pestanas → listaActiva = e.target.value → renderizar().

// ---------- PLANIFICADOR DE MARATÓN (reto personal) ----------
// TODO: pintarPlanificador()
//  - Una fila (list-group-item) por serie de Pendientes (ejemplo en favoritos.html).
//  - Si Pendientes está vacía → quitar d-none a #maraton-sin-series.
//
// TODO: "submit" en #form-maraton (event.preventDefault()) → calcularMaraton()
//  - Filas marcadas: filter de las filas con el checkbox checked.
//  - Pasar cada fila a { nombre, episodios, minutos } (map).
//    minutos = averageRuntime ?? 45  (puede venir null)
//  - Total de minutos con reduce.
//  - Pausas: Math.floor((totalEpisodios - 1) / cada) * minutosPausa.
//  - Hora de fin: new Date() con la hora de #maraton-inicio + minutos,
//    toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }).
//  - Pintar #maraton-total ("5 h 20 min"), #maraton-fin, #maraton-episodios,
//    #maraton-pausas y el horario en #maraton-horario.
//  - Guardar el plan en sessionStorage (y recuperarlo al cargar la página).
//
// Decisión: sessionStorage para el plan, porque … (y no localStorage, porque …)


renderizar();
