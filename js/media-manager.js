
/* =========================================
   DONDE FLORECEN LOS RECUERDOS
   CONTROL GLOBAL DE MULTIMEDIA
========================================= */

const MediaManager = (() => {

    let elementoActual = null;

    // Detectar cuando comienza la reproducción de cualquier audio o video.
    document.addEventListener("play", (evento) => {

        const nuevoElemento = evento.target;

        if (
            !(nuevoElemento instanceof HTMLMediaElement)
        ) {
            return;
        }

        // Detener el medio que estaba reproduciéndose.
        if (
            elementoActual &&
            elementoActual !== nuevoElemento
        ) {
            elementoActual.pause();
            elementoActual.currentTime = 0;
        }

        elementoActual = nuevoElemento;

    }, true);

    // Liberar el reproductor cuando se pausa.
    document.addEventListener("pause", (evento) => {

        if (elementoActual === evento.target) {
            elementoActual = null;
        }

    }, true);

    // Liberar el reproductor cuando termina.
    document.addEventListener("ended", (evento) => {

        if (elementoActual === evento.target) {
            elementoActual = null;
        }

    }, true);

    // Detener cualquier reproducción activa.
    function detenerTodo() {

        if (elementoActual) {
            elementoActual.pause();
            elementoActual.currentTime = 0;
            elementoActual = null;
        }

    }

    return {
        detenerTodo
    };

})();
