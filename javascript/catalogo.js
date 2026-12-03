// =========================================================
// catalogo.js · Lógica de index.html
// =========================================================

let seriesOriginales = [];
let seriesVisibles = [];
let textoBusqueda = "";
let generoActivo = "Todos"; 
let ordenActivo = "nombreAZ";

// ---------- REFERENCIAS AL DOM ----------

const lista = document.querySelector("#catalogo");
const contador = document.querySelector("#contador-series");
const buscador = document.querySelector("#buscador");
const orden = document.querySelector("#orden");
const generos = document.querySelector("#generos");
let btnGeneros = [];
const sinResultados = document.querySelector("#sin-resultados");
const btnQueVeo = document.querySelector("#btn-que-veo")

// ---------- CÁLCULO DE LO QUE SE VE ----------

// Filtra por género y nombre, y ordena según el desplegable.
// Decisión: sort sobre el array nuevo que devuelve filter, porque sort es mutable (y no sobre seriesOriginales, porque perdería el orden original).
function obtenerSeriesVisibles() {
    const texto = textoBusqueda.trim().toLowerCase();

    seriesVisibles = seriesOriginales.filter(serie => (generoActivo === "Todos" || serie.genres.includes(generoActivo)) && serie.name.toLowerCase().includes(texto));

    if (ordenActivo === "nombreAZ") seriesVisibles.sort((a, b) => a.name.localeCompare(b.name));
    if (ordenActivo === "nombreZA") seriesVisibles.sort((a, b) => b.name.localeCompare(a.name));
    if (ordenActivo === "puntuacionMayor") seriesVisibles.sort((a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0));
    if (ordenActivo === "puntuacionMenor") seriesVisibles.sort((a, b) => (a.rating.average ?? 0) - (b.rating.average ?? 0));
}

// Devuelve la serie de una tarjeta (busca su data-id en seriesVisibles).
// Decisión: ==, porque dataset da texto y serie.id es número (y no ===, porque sin Number() daría false).
function buscarSerie(element) {
    const id = element.closest("[data-id]").dataset.id;
    return seriesVisibles.find(serie => serie.id == id);
}

// ---------- PINTAR ----------

// Pinta las tarjetas de seriesVisibles y actualiza el contador.
// Decisión: una sola función que vacía y vuelve a pintar la lista, porque así la pantalla siempre refleja el estado (y no cambiar tarjetas sueltas, porque se desincronizan).
function renderizar() {

    lista.innerHTML = "";

    obtenerSeriesVisibles();

    btnGeneros.forEach(btn => {
        btn.textContent === generoActivo ? btn.classList.add("active") : btn.classList.remove("active");
    });

    seriesVisibles.forEach(serie => {
        lista.appendChild(crearTarjeta(serie));
    });

    contador.textContent = seriesVisibles.length;
    sinResultados.classList.toggle("d-none", seriesVisibles.length !== 0);
}

// Crea en #generos el botón "Todos" y uno por cada género (sin repetir).
// Decisión: flatMap + Set, porque saca los géneros sin repetir de los datos (y no escribirlos a mano, porque cambian con la API).
function pintarGeneros() {
    generos.innerHTML = "";

    const todos = document.createElement("button");

    todos.type = "button";
    todos.classList.add("btn", "btn-outline-dark", "btn-sm", "active");
    todos.textContent = "Todos";

    generos.appendChild(todos);

    let listGenres = seriesOriginales.flatMap(({ genres }) => genres);

    listGenres = [...new Set(listGenres)];

    listGenres.sort((a,b) => a.localeCompare(b));

    listGenres.forEach(genero => {

        const item = document.createElement("button");

        item.type = "button";
        item.classList.add("btn", "btn-outline-dark", "btn-sm");
        item.textContent = genero;

        generos.appendChild(item);
    });

    btnGeneros = generos.querySelectorAll("button");
    renderizar();
}

// ---------- EVENTOS ----------
// Bloque: 🖱️ Eventos (input, change, click, keydown)

// Al escribir en el buscador, guarda el texto y vuelve a pintar.
buscador.addEventListener("input", () => {
    textoBusqueda = buscador.value;
    renderizar();
});

// Esc en el buscador: lo vacía y vuelve a pintar.
buscador.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        buscador.value = "";
        textoBusqueda = "";
        renderizar();
    }
});

// Al cambiar el desplegable, guarda el orden elegido y vuelve a pintar.
orden.addEventListener("change", () => {
    ordenActivo = orden.value;
    renderizar();
});

// Clic en un botón de género: guarda el género elegido y vuelve a pintar.
// Decisión: delegación en #generos, porque los botones los crea JS (y no un listener por botón, porque habría que ponerlo cada vez que se crean).
generos.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn === null) return;
    generoActivo = btn.textContent;
    renderizar();
});

// Clic en la lista: el ♥ marca favorita; el resto de la tarjeta abre la modal.
// Decisión: delegación en la lista, porque las tarjetas se crean y se borran en cada renderizar() (y no un listener por tarjeta, porque se perderían al repintar).
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");   // el único botón de la tarjeta es el ♥
    if (btn) {
        // stopPropagation + return: el ♥ no debe abrir la modal
        e.stopPropagation();
        alternarEnLista("favoritas", buscarSerie(btn));
        renderizar();
        return;
    }

    const tarjeta = e.target.closest("[data-id]");
    if (tarjeta) {
        abrirModal(buscarSerie(tarjeta));
    }
});

// Enter sobre una tarjeta enfocada (con Tab): abre la modal, igual que el clic.
lista.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("[data-id]")) {
        abrirModal(buscarSerie(e.target));
    }
});

// ---------- ARRANQUE ----------

// Pide las series, las pinta y, si falla, enseña el error.
// Decisión: try/catch/finally, porque el catch enseña el error en #error y el finally oculta la carga pase lo que pase (y no ocultarla en el try, porque si falla se quedaría para siempre).
async function iniciar() {
    try {
        seriesOriginales = await obtenerSeries();
        pintarGeneros();
    } catch (error) {
        document.querySelector("#error").classList.remove("d-none");
        document.querySelector("#error-mensaje").textContent = error.message;
    } finally {
        document.querySelector("#cargando").classList.add("d-none");
    }
}

// Reintentar: oculta el error, enseña la carga y vuelve a pedir las series.
document.querySelector("#btn-reintentar").addEventListener("click", () => {
    document.querySelector("#error").classList.add("d-none");
    document.querySelector("#cargando").classList.remove("d-none");
    iniciar();
});

// ---------- ¿QUÉ VEO HOY? (reto personal) ----------
// TODO: click en #btn-que-veo → queVeoHoy()
//  1. Todas mis series guardadas (las 3 listas juntas) → géneros con flatMap.
//  2. Contar cada género con reduce → { Drama: 7, Crime: 3 }.
//  3. El género que más se repite.
//  4. filter del catálogo: de ese género y que NO esté en mis listas (some).
//  5. Una al azar: Math.floor(Math.random() * candidatas.length).
//  6. abrirModal(serie) y escribir el motivo en #modal-motivo (quitarle d-none).
//  Casos límite: listas vacías o sin candidatas → mensaje para el usuario.

btnQueVeo.addEventListener("click", (e) => {
    
});

// (abrirModal y los botones de listas de la modal están en modal.js)

iniciar();
