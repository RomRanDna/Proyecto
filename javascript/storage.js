// =========================================================
// storage.js · Listas en localStorage (lo usan las dos páginas)
// Bloque: 💾 Persistencia
// =========================================================

const CLAVE_LISTAS = "seriesapp-listas";


// Decisión: localStorage, porque las listas deben seguir al cerrar el navegador (y no sessionStorage, porque se borra al cerrar la pestaña).
// Decisión: guardo un objeto con los datos de la serie, porque Mis listas no pide la API (y no solo el id, porque tendría que volver a pedirla).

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
        const {id, name, image, genres, rating, language, averageRuntime} = serie;
        listas[nombreLista] = [...listas[nombreLista], {id, name, image, genres, rating, language, averageRuntime}];
    }

    guardarListas(listas);
}

// ---------- TEMA CLARO / OSCURO (las dos páginas cargan storage.js) ----------
// TODO: al cargar, leer el tema de localStorage y ponerlo en <html> (document.documentElement).
// TODO: "click" en #btn-tema → poner/quitar data-bs-theme="dark" en <html>,
//       cambiar su aria-label ("Cambiar a modo claro/oscuro") y guardarlo en localStorage.
