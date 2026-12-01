// =========================================================
// catalogo.js · Lógica de index.html
// =========================================================

let seriesOriginales = [];
let seriesVisibles = [];
let textoBusqueda = "";
let generoActivo = "Todos";
let ordenActivo = "";

// ---------- REFERENCIAS AL DOM ----------
// TODO: querySelector de #catalogo, #buscador, #filtro-generos, #orden, #cargando, #error, #sin-resultados, #contador-series, modal…

const lista = document.querySelector(".lista-series");
const contador = document.querySelector("#contador-series");



// ---------- CÁLCULO DE LO QUE SE VE ----------
// TODO: obtenerSeriesVisibles()
//  - Partir de una copia de seriesOriginales.
//  - Filtrar por nombre (textoBusqueda) y por género (generoActivo).
//  - Ordenar según ordenActivo.
//    ⚠ sort() es MUTABLE: si lo usas sobre seriesOriginales lo estropeas.
//    Ordena una copia ([...array] o lo que devuelva filter). Aquí tienes
//    tu "método mutable usado a propósito" bien justificado.
//
// Decisión: … , porque … (y no … , porque …)

function obtenerSeriesVisibles() {
    seriesVisibles = seriesOriginales;
}

// ---------- PINTAR ----------

// Decisión: una sola función que vacía y vuelve a pintar la lista, porque así la pantalla siempre refleja el estado (y no cambiar tarjetas sueltas, porque se desincronizan).
function renderizar() {

    lista.innerHTML = "";

    obtenerSeriesVisibles();

    seriesVisibles.forEach(serie => {    

        lista.appendChild(crearTarjeta(serie));

    });

    contador.textContent = seriesVisibles.length;

}



// TODO: pintarGeneros()
//  - Sacar todos los géneros sin repetir a partir de los datos
//    (pista: flatMap + Set, o reduce) y crear un <button class="chip-genero" data-genero="..."> por género
//    dentro de #filtro-generos (el botón "Todos" ya está en el HTML).

// TODO: abrirModal(serie)
//  - Rellenar #modal-titulo y #modal-cuerpo (summary, premiered, language…).
//  - summary viene con etiquetas HTML (<p>, <b>) de la API.
//  - Botón de favorito también dentro del modal.
//  - Abrir con bootstrap.Modal.getOrCreateInstance(...).show()

// ---------- EVENTOS ----------
// Bloque: 🖱️ Eventos (mínimo 4 tipos distintos, uno de teclado)
//
// TODO: "input" en #buscador → actualizar textoBusqueda y pintar()
// TODO: "change" en #orden → actualizar estado y pintar()
// TODO: "click" en #filtro-generos con DELEGACIÓN → leer dataset.genero,
//       mover la clase .activo con classList y pintar()
// TODO: "click" en #catalogo con DELEGACIÓN:
//  - event.target.closest("[data-accion='favorito']") → alternar favorita
//      y stopPropagation() para que NO se abra el modal
//      (o comprobar primero el botón y hacer return; elige y justifícalo)
//  - event.target.closest("[data-id]") → leer dataset.id → find → abrirModal
// TODO: un evento de teclado ("keydown"/"keyup"), p. ej. Escape para limpiar
//       el buscador o Enter para abrir una tarjeta enfocada.
//
// Decisión: delegación en #catalogo, porque … (y no un listener por tarjeta, porque …)

lista.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-accion='favorito']");
    if (btn) {
        e.stopPropagation();
        
        const tarjeta = btn.closest(".tarjeta-serie");
        tarjeta.classList.toggle("favorita");

        return;
    }

    const tarjeta = e.target.closest("[data-id]");
    if (tarjeta) {
        const id = tarjeta.dataset.id;
        const tarjetaEncontrada = seriesVisibles.find(serie => serie.id == id)
    }

})


// ---------- ARRANQUE ----------

// Decisión: try/catch/finally, porque el catch enseña el error en #error y el finally oculta la carga pase lo que pase (y no ocultarla en el try, porque si falla se quedaría para siempre).
async function iniciar() {
    try {
        seriesOriginales = await obtenerSeries();
        renderizar();
    } catch (error) {
        document.querySelector("#error").classList.remove("d-none");
        document.querySelector("#error-mensaje").textContent = error.message;
    } finally {
        document.querySelector("#cargando").classList.add("d-none");
    };
};

// ---------- ¿QUÉ VEO HOY? (reto personal) ----------
// TODO: click en #btn-que-veo → queVeoHoy()
//  1. Todas mis series guardadas (las 3 listas juntas) → géneros con flatMap.
//  2. Contar cada género con reduce → { Drama: 7, Crime: 3 }.
//  3. El género que más se repite.
//  4. filter del catálogo: de ese género y que NO esté en mis listas (some).
//  5. Una al azar: Math.floor(Math.random() * candidatas.length).
//  6. abrirModal(serie) y escribir el motivo en #modal-motivo (quitarle d-none).
//     Al abrir la modal desde una tarjeta normal, volver a ocultar #modal-motivo.
//  Casos límite: listas vacías o sin candidatas → mensaje para el usuario.

// ---------- BOTONES DE LISTAS EN LA MODAL ----------
// TODO: click con DELEGACIÓN en #modal-listas → closest("[data-lista]") →
//       dataset.lista → alternarEnLista(nombreLista, serie) →
//       .en-lista con classList, y volver a pintar() las tarjetas.



iniciar();