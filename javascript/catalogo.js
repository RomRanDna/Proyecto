// =========================================================
// catalogo.js · Lógica de index.html (catálogo y "¿Qué veo hoy?")
// Usa abrirModal() de modal.js (ahí están también los botones de listas de la modal).
// =========================================================

// ---------- ESTADO ----------
// Decisión: guardo el estado en variables y repinto con renderizar(), porque así la pantalla sale siempre de los datos (y no leer el DOM, porque se desincroniza).

let seriesOriginales = [];   // todas las series de la API, sin tocar
let seriesVisibles = [];     // las que se ven tras buscar, filtrar y ordenar
let textoBusqueda = "";
let generoActivo = "Todos";
let ordenActivo = "nombreAZ";

// ---------- REFERENCIAS AL DOM ----------

const lista = document.querySelector("#catalogo");
const contador = document.querySelector("#contador-series");
const buscador = document.querySelector("#buscador");
const orden = document.querySelector("#orden");
const generos = document.querySelector("#generos");
let btnGeneros = [];   // se rellena en pintarGeneros(), cuando ya existen los botones
const sinResultados = document.querySelector("#sin-resultados");
const btnQueVeo = document.querySelector("#btn-que-veo");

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

// Pinta las tarjetas de seriesVisibles, marca el género elegido y actualiza el contador.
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
// Decisión: evento input, porque filtra con cada letra (y no un botón de buscar, porque es un paso más).
buscador.addEventListener("input", () => {
    textoBusqueda = buscador.value;
    renderizar();
});

// Esc en cualquier parte de la página: vacía el buscador y vuelve a pintar (si la modal está abierta, Esc solo la cierra).
// Decisión: keydown en document, porque limpia la búsqueda esté donde esté el foco (y no solo en el buscador, porque habría que volver a él).
// Decisión: ignorar el Esc que sale de dentro de la modal con closest(".modal"), porque ese Esc es para cerrarla (y no limpiar siempre, porque se perdería la búsqueda al cerrar la modal).
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && e.target.closest(".modal") === null) {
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

// Clic en la lista: el ♥ marca o desmarca favorita; el resto de la tarjeta abre la modal.
// Decisión: delegación en la lista, porque las tarjetas se crean y se borran en cada renderizar() (y no un listener por tarjeta, porque se perderían al repintar).
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");   // el único botón de la tarjeta es el ♥
    if (btn) {
        // return: el ♥ no llega al código de abrir la modal (stopPropagation: el clic no sube a otros listeners)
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

// Devuelve un elemento al azar de un array.
function alAzar(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Abre la modal con la serie y enseña el motivo (después de abrirModal, porque abrirModal lo oculta).
function recomendar(serie, motivo) {
    abrirModal(serie);
    modalMotivo.textContent = motivo;
    modalMotivo.classList.remove("d-none");
}

// Recomienda una serie, de lo más parecido a mis gustos a lo menos:
//  1. Listas vacías → una al azar del catálogo.
//  2. Del género que más se repite y que no tenga guardada.
//  3. Ya tengo todas las de ese género → cualquiera que no tenga guardada.
//  4. Ya tengo todo el catálogo → una de Pendientes, si no de Favoritas, si no de Vistas.
// Decisión: reduce con un objeto, porque cuenta todos los géneros en una pasada (y no un filter por género, porque recorre la lista muchas veces).
// Decisión: una función recomendar(), porque los 6 casos abren la modal con un motivo (y no repetir las 3 líneas en cada caso, porque habría que cambiarlas en 6 sitios).
function queVeoHoy() {
    // Si la API falló no hay catálogo del que elegir.
    if (seriesOriginales.length === 0) return;

    // Las 3 listas juntas en un solo array.
    const listas = leerListas();
    const guardadas = [...listas.favoritas, ...listas.pendientes, ...listas.vistas];

    // Cada serie una sola vez, aunque esté en varias listas (me quedo con la primera vez que sale su id).
    // Decisión: quitar repetidas antes de contar, porque una serie en dos listas contaría sus géneros dos veces (y no contar por lista, porque inflaría el género).
    const unicas = guardadas.filter((serie, i) => guardadas.findIndex(({ id }) => id === serie.id) === i);

    // Cuenta cada género: { Drama: 7, Crime: 3 }.
    const count = unicas.flatMap(({ genres }) => genres).reduce((cuenta, genero) => {cuenta[genero] = (cuenta[genero] ?? 0) + 1; return cuenta;}, {});

    // De más a menos repetido: [["Drama", 7], ["Crime", 3]].
    const ranking = Object.entries(count).sort((a,b) => b[1] - a[1]);

    // 1. Listas vacías: una serie al azar de todo el catálogo.
    if (ranking.length === 0) {
        const serie = alAzar(seriesOriginales);
        recomendar(serie, `¿Y si empezamos con ${serie.name}?`);
        return;
    }

    const [genero, veces] = ranking[0];

    // Series del catálogo que no estén en ninguna de mis listas.
    const noGuardadas = seriesOriginales.filter(serie => !guardadas.some(({ id }) => id === serie.id));

    // 2. Del género que más se repite.
    const candidatas = noGuardadas.filter(serie => serie.genres.includes(genero));
    if (candidatas.length !== 0) {
        recomendar(alAzar(candidatas), `Porque ${genero} aparece ${veces} ${veces === 1 ? "vez" : "veces"} en tus listas`);
        return;
    }

    // 3. Ya tengo todas las de ese género: otra cualquiera que no tenga.
    if (noGuardadas.length !== 0) {
        const serie = alAzar(noGuardadas);
        recomendar(serie, `Ya tienes todas las series de ${genero}. ¿Y si ampliamos gustos con ${serie.name}?`);
        return;
    }

    // 4. Ya tengo todo el catálogo: una de mis listas.
    if (listas.pendientes.length !== 0) {
        const serie = alAzar(listas.pendientes);
        recomendar(serie, `¿Y si nos ponemos al día con tus pendientes? Empezando con ${serie.name}`);
    } else if (listas.favoritas.length !== 0) {
        const serie = alAzar(listas.favoritas);
        recomendar(serie, `Vamos a lo seguro con una de tus favoritas: ¿qué tal ${serie.name}?`);
    } else {
        const serie = alAzar(listas.vistas);
        recomendar(serie, `¿Nos volvemos a ver ${serie.name}?`);
    }
}

// Clic en "Sorpréndeme": recomienda una serie.
btnQueVeo.addEventListener("click", queVeoHoy);

// Primera carga de la página.
iniciar();
