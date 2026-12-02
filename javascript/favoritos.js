// =========================================================
// favoritos.js · Lógica de favoritos.html
// =========================================================

// ---------- ESTADO ----------

let favoritos = leerListas();

const lista = document.querySelector("#favoritos");
const catalogo = document.querySelector("#catalogo");
const liCatalogo = document.querySelectorAll("li");

// ---------- PINTAR ----------
// TODO: pintarFavoritos()
//  - Si no hay favoritas: mostrar #sin-favoritas (classList) y vaciar la lista.
//  - Si hay: tarjetas con map + crearTarjeta.
//  - #total-favoritas → length
//  - #media-favoritas → media de rating.average
//      (pista: reduce; cuidado con las que tienen rating null y con dividir entre 0)


function renderizar() {

    if (favoritos.favoritos.length === 0) {
        document.querySelector("#sin-favoritas").classList.toggle("d-none");
    }

    lista.innerHTML = "";

    favoritos.favoritos.forEach(serie => {    

        lista.appendChild(crearTarjeta(serie));

    });

}

// ---------- EVENTOS ----------
// TODO: "click" con delegación en #favoritos → quitar favorita
//       → guardar → volver a pintar.

lista.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-accion='favorito']");
    if (btn === null) return;

    const tarjeta = btn.closest(".tarjeta-serie");
    tarjeta.classList.toggle("favorita");
    renderizar();

})


// ---------- PESTAÑAS DE LISTAS ----------
// TODO: click con DELEGACIÓN en #pestanas → dataset.lista → listaActiva →
//       mover .activa con classList → pintarFavoritos()
//       #num-favoritas, #num-pendientes, #num-vistas → length de cada lista.

// ---------- PLANIFICADOR DE MARATÓN (reto personal) ----------
// TODO: pintarPlanificador()
//  - Una .fila-maraton por serie de Pendientes (ejemplo en favoritos.html).
//  - Si Pendientes está vacía → quitar d-none a #maraton-sin-series.
//
// TODO: "submit" en #form-maraton (event.preventDefault()) → calcularMaraton()
//  - Filas marcadas: filter de las .fila-maraton con el checkbox checked.
//  - Pasar cada fila a { nombre, episodios, minutos } (map).
//    minutos = averageRuntime ?? 45  (puede venir null)
//  - Total de minutos con reduce.
//  - Pausas: Math.floor((totalEpisodios - 1) / cada) * minutosPausa.
//  - Hora de fin: new Date() con la hora de #maraton-inicio + minutos,
//    toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }).
//  - Pintar #maraton-total ("5 h 20 min"), #maraton-fin, #maraton-episodios,
//    #maraton-pausas y el horario en #maraton-horario.
//  - Guardar el plan en sessionStorage (y recuperarlo al cargar la página).
//
// Decisión: sessionStorage para el plan, porque … (y no localStorage, porque …)


renderizar();
