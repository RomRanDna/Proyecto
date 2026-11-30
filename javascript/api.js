// =========================================================
// api.js · Petición a TVMaze
// =========================================================

const URL_API = "https://api.tvmaze.com/shows?page=0";


async function obtenerSeries() {
    const respuesta = await fetch(URL_API);

    if (!respuesta.ok) {
        throw new Error(`El servidor respondió con un error (${respuesta.status}).`);
    }

    return await respuesta.json();
}