// =========================================================
// catalogo.js · Lógica de index.html
// =========================================================

// ---------- ESTADO ----------
// Los datos viven aquí, no en el HTML.
// seriesOriginales NO se modifica nunca (requisito): buscar, filtrar y ordenar
// trabajan sobre copias.
let seriesOriginales = [];
let textoBusqueda = "";
let generoActivo = "";
let ordenActivo = "";

// ---------- REFERENCIAS AL DOM ----------
// TODO: querySelector de #catalogo, #buscador, #filtro-genero, #orden, #cargando, #error, modal…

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

// ---------- PINTAR ----------
// TODO: pintar()
//  - Una sola función que se llama CADA VEZ que cambia el estado.
//  - Genera el HTML de las tarjetas con map + crearTarjeta y lo mete en #catalogo.
//  - Si no hay resultados, un mensaje.

// TODO: pintarGeneros()
//  - Sacar todos los géneros sin repetir a partir de los datos
//    (pista: flatMap + Set, o reduce) y crear las <option>.

// TODO: abrirModal(serie)
//  - Rellenar #modal-titulo y #modal-cuerpo (summary, premiered, language…).
//  - summary viene con etiquetas HTML (<p>, <b>) de la API.
//  - Botón de favorito también dentro del modal.
//  - Abrir con bootstrap.Modal.getOrCreateInstance(...).show()

// ---------- EVENTOS ----------
// Bloque: 🖱️ Eventos (mínimo 4 tipos distintos, uno de teclado)
//
// TODO: "input" en #buscador → actualizar textoBusqueda y pintar()
// TODO: "change" en #filtro-genero y #orden → actualizar estado y pintar()
// TODO: "click" en #catalogo con DELEGACIÓN:
//  - event.target.closest("[data-accion='favorito']") → alternar favorita
//      y stopPropagation() para que NO se abra el modal
//      (o comprobar primero el botón y hacer return; elige y justifícalo)
//  - event.target.closest("[data-id]") → leer dataset.id → find → abrirModal
// TODO: un evento de teclado ("keydown"/"keyup"), p. ej. Escape para limpiar
//       el buscador o Enter para abrir una tarjeta enfocada.
//
// Decisión: delegación en #catalogo, porque … (y no un listener por tarjeta, porque …)

// ---------- ARRANQUE ----------
// TODO: función async iniciar()
//  - Mostrar #cargando
//  - try { seriesOriginales = await ... ; pintarGeneros(); pintar(); }
//  - catch (error) { mostrar mensaje claro en #error }
//  - finally { ocultar #cargando }
