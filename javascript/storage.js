// =========================================================
// storage.js · Listas y tema en localStorage (lo usan las dos páginas)
// Bloque: 💾 Persistencia
// =========================================================

const CLAVE_LISTAS = "seriesapp-listas";
const CLAVE_TEMA = "seriesapp-tema";
const btnTema = document.querySelector("#btn-tema");

// ---------- LISTAS (favoritas, pendientes, vistas) ----------
// Decisión: localStorage, porque las listas deben seguir al cerrar el navegador (y no sessionStorage, porque se borra al cerrar la pestaña).
// Decisión: guardo un objeto con los datos y el resumen de la serie, porque Mis listas no pide la API (y no solo el id, porque tendría que volver a pedirla).

// Devuelve las tres listas guardadas (o vacías si no hay nada).
function leerListas() {
    const guardado = localStorage.getItem(CLAVE_LISTAS);
    return guardado ? JSON.parse(guardado) : {favoritas: [], pendientes: [], vistas: []};
}

// Guarda las tres listas en localStorage como texto JSON.
function guardarListas(listas) {
    localStorage.setItem(CLAVE_LISTAS, JSON.stringify(listas));
}

// true si la serie con ese id está en la lista indicada.
function estaEnLista(nombreLista, idSerie) {
    return leerListas()[nombreLista].some(({id}) => id === idSerie);
}

// Si la serie está en la lista la quita; si no, la añade. Después guarda.
function alternarEnLista(nombreLista, serie) {
    const listas = leerListas();

    if (estaEnLista(nombreLista, serie.id)) {
        listas[nombreLista] = listas[nombreLista].filter(({id}) => id !== serie.id);
    } else {
        // Decisión: desestructuración + spread, porque copio solo los campos que uso y creo un array nuevo (y no push de la serie entera, porque guardaría datos que no uso).
        const {id, name, image, genres, rating, language, averageRuntime, summary} = serie;
        listas[nombreLista] = [...listas[nombreLista], {id, name, image, genres, rating, language, averageRuntime, summary}];
    }

    guardarListas(listas);
}

// ---------- TEMA CLARO / OSCURO (las dos páginas cargan storage.js) ----------
// Decisión: guardo el tema en localStorage, porque debe seguir al recargar y al cambiar de página (y no en una variable, porque se pierde al recargar).
// Decisión: data-bs-theme en <html>, porque Bootstrap cambia toda la página con un solo atributo (y no clases en cada elemento, porque habría que cambiarlas una a una).

// Devuelve el tema guardado, o "light" la primera vez (texto simple, sin JSON).
function leerTema() {
    return localStorage.getItem(CLAVE_TEMA) || "light";
}

// Pone el tema en <html>, cambia el aria-label del botón y lo guarda.
function aplicarTema(tema) {
    document.documentElement.setAttribute("data-bs-theme", tema);
    btnTema.setAttribute("aria-label", tema === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    localStorage.setItem(CLAVE_TEMA, tema);
}

// Al cargar: aplica el tema guardado.
aplicarTema(leerTema());

// Clic en el botón: cambia al tema contrario.
btnTema.addEventListener("click", () => {
    const actual = document.documentElement.getAttribute("data-bs-theme");
    aplicarTema(actual === "dark" ? "light" : "dark");
});