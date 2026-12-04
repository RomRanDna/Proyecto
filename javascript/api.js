// =========================================================
// api.js · Peticiones a TVMaze (series, episodios y resumen)
// Bloque: 🌐 Datos y asincronía
// =========================================================

const URL_API = "https://api.tvmaze.com/shows?page=0";

// Pide las series a TVMaze y devuelve el array.
// Decisión: async/await, porque se lee de arriba abajo (y no .then(), porque encadena callbacks).
// Decisión: el try/catch va en iniciar(), porque ahí se enseña el error en pantalla (y no aquí en api.js, porque no conoce el HTML).
async function obtenerSeries() {

    // await espera a que llegue la respuesta del servidor
    const respuesta = await fetch(URL_API);

    // Decisión: compruebo respuesta.ok, porque fetch no falla con un 404 o un 500 (y no usar los datos directamente, porque podrían ser un error).
    if (!respuesta.ok) {
        // throw lanza el error a iniciar(), que lo recoge en su catch
        throw new Error(`El servidor respondió con un error (${respuesta.status}).`);
    }

    // .json() convierte la respuesta en el array de series
    return await respuesta.json();
}

// Pide los episodios de una serie y devuelve cuántos tiene.
// Igual que obtenerSeries: sin try/catch, el error lo recoge pintarEpisodios() en modal.js.
async function obtenerNumEpisodios(id) {
    const respuesta = await fetch(`https://api.tvmaze.com/shows/${id}/episodes`);

    if (!respuesta.ok) {
        throw new Error(`El servidor respondió con un error (${respuesta.status}).`);
    }

    const episodios = await respuesta.json();
    return episodios.length;
}

// Pide una serie por su id y devuelve su resumen (para las guardadas antes de que se guardara el resumen).
// Igual que las otras: sin try/catch, el error lo recoge pintarResumen() en modal.js.
async function obtenerResumen(id) {
    const respuesta = await fetch(`https://api.tvmaze.com/shows/${id}`);

    if (!respuesta.ok) {
        throw new Error(`El servidor respondió con un error (${respuesta.status}).`);
    }

    const serie = await respuesta.json();
    return serie.summary ?? "";
}
