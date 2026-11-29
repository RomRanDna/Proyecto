// =========================================================
// api.js · Petición a TVMaze
// Bloque: 🌐 Datos y asincronía
// =========================================================

const URL_API = "https://api.tvmaze.com/shows?page=0";

// TODO: función async que haga fetch a URL_API y devuelva el array de series.
//  - Comprobar response.ok ANTES de usar los datos (si no, lanzar un Error).
//  - El try/catch va donde se llama a esta función (catalogo.js), para poder
//    enseñar el error al usuario en #error. Un console.error solo NO cuenta.
//
// Decisión: async/await, porque … (y no .then() encadenados, porque …)
