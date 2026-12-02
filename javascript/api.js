// =========================================================
// api.js · Petición a TVMaze
// Bloque: 🌐 Datos y asincronía
// =========================================================

const URL_API = "https://api.tvmaze.com/shows?page=0";

// Pide las series a TVMaze y devuelve el array.
// Decisión: async/await, porque se lee de arriba abajo (y no .then(), porque encadena callbacks).
// Decisión: sin try/catch aquí, porque el error lo enseña iniciar() en pantalla (y no aquí, porque api.js no conoce el HTML).
async function obtenerSeries() {

    // await espera a que llegue la respuesta del servidor
    const respuesta = await fetch(URL_API);

    // Decisión: compruebo respuesta.ok, porque fetch no falla con un 404 o un 500 (y no uso los datos directamente, porque podrían ser un error).
    if (!respuesta.ok) {
        // throw lanza el error a iniciar(), que lo recoge en su catch
        throw new Error(`El servidor respondió con un error (${respuesta.status}).`);
    }

    // .json() convierte la respuesta en el array de series
    return await respuesta.json();
}
