
/* =========================================
   DONDE FLORECEN LOS RECUERDOS
   REPRODUCTOR DE AUDIOS PRINCIPALES
========================================= */

const AudioPlayer = (() => {

    let audioEnReproduccion = null;

    const audios = [
        {
            id: "antes-comenzar",
            numero: "01",
            titulo: "Antes de comenzar",
            descripcion: "Unas primeras palabras para acompañar el recorrido.",
            archivo: "assets/audio/principales/Antes de comenzar.m4a"
        },
        {
            id: "algo-especial",
            numero: "02",
            titulo: "Hay algo especial en ti",
            descripcion: "Un pequeño recordatorio de todas esas cosas bonitas que te hacen ser tú.",
            archivo: "assets/audio/principales/Hay algo especial en ti.m4a"
        },
        {
            id: "entre-paginas",
            numero: "03",
            titulo: "Entre páginas y recuerdos",
            descripcion: "Un mensaje inspirado en las historias y los recuerdos que guardamos.",
            archivo: "assets/audio/principales/Entre página y recuerdos.m4a"
        },
        {
            id: "historia-nombre",
            numero: "04",
            titulo: "Una historia que lleva tu nombre",
            descripcion: "Palabras sobre una historia que me alegra haber compartido contigo.",
            archivo: "assets/audio/principales/Una historia que lleva tu nombre.m4a"
        },
        {
            id: "dias-escucharlo",
            numero: "05",
            titulo: "Para los días que necesitas escucharlo",
            descripcion: "Un mensaje al que puedes volver cuando quieras recordar lo mucho que vales.",
            archivo: "assets/audio/principales/Para los días que necesitas escucharlo.m4a"
        },
        {
            id: "gracias-estar",
            numero: "06",
            titulo: "Gracias por estar",
            descripcion: "Un agradecimiento por los momentos y los pequeños gestos compartidos.",
            archivo: "assets/audio/principales/Gracias por estar.m4a"
        },
        {
            id: "deseo-ti",
            numero: "07",
            titulo: "Lo que deseo para ti",
            descripcion: "Un último mensaje con buenos deseos para todo lo que viene.",
            archivo: "assets/audio/principales/Lo que deseo para ti.m4a"
        }
    ];

    function render(contenedor) {

        if (!contenedor) return;

        detenerActual();

        contenedor.innerHTML = `
            <div class="audios-lista">

                ${audios.map(audio => `
                    <article class="audio-tarjeta" data-audio="${audio.id}">

                        <div class="audio-tarjeta__numero">
                            ${audio.numero}
                        </div>

                        <div class="audio-tarjeta__contenido">

                            <h4>${audio.titulo}</h4>

                            <p>${audio.descripcion}</p>

                            <audio
                                class="audio-tarjeta__reproductor"
                                controls
                                preload="none"
                                controlslist="nodownload"
                                aria-label="Reproducir ${audio.titulo}"
                            >
                                <source
                                    src="${audio.archivo}"
                                    type="audio/mp4"
                                >
                                Tu navegador no puede reproducir este audio.
                            </audio>

                            <span
                                class="audio-tarjeta__estado"
                                aria-live="polite"
                            ></span>

                        </div>

                        <span class="audio-tarjeta__adorno" aria-hidden="true">
                            ♫
                        </span>

                    </article>
                `).join("")}

            </div>

            <p class="audios-lista__nota">
                Puedes escucharlos a tu ritmo. Cada mensaje estará aquí
                cuando quieras volver a él. ♡
            </p>
        `;

        const reproductores = contenedor.querySelectorAll("audio");

        reproductores.forEach(reproductor => {

            const tarjeta = reproductor.closest(".audio-tarjeta");
            const estado = tarjeta.querySelector(".audio-tarjeta__estado");

            reproductor.addEventListener("play", () => {

                if (
                    audioEnReproduccion &&
                    audioEnReproduccion !== reproductor
                ) {
                    audioEnReproduccion.pause();
                }

                audioEnReproduccion = reproductor;

                contenedor.querySelectorAll(".audio-tarjeta").forEach(elemento => {
                    elemento.classList.remove("audio-tarjeta--activo");

                    const texto = elemento.querySelector(
                        ".audio-tarjeta__estado"
                    );

                    if (texto) texto.textContent = "";
                });

                tarjeta.classList.add("audio-tarjeta--activo");
                estado.textContent = "Reproduciendo...";
            });

            reproductor.addEventListener("pause", () => {

                tarjeta.classList.remove("audio-tarjeta--activo");

                if (estado) {
                    estado.textContent = reproductor.ended
                        ? "Mensaje finalizado"
                        : "";
                }

                if (audioEnReproduccion === reproductor) {
                    audioEnReproduccion = null;
                }

            });

            reproductor.addEventListener("ended", () => {

                tarjeta.classList.remove("audio-tarjeta--activo");
                estado.textContent = "Mensaje finalizado";

                if (audioEnReproduccion === reproductor) {
                    audioEnReproduccion = null;
                }

            });

            reproductor.addEventListener("error", () => {
                estado.textContent = "No se pudo cargar este audio. Revisa el archivo y su ruta.";
            });

        });

    }

    function detenerActual() {

        if (audioEnReproduccion) {
            audioEnReproduccion.pause();
            audioEnReproduccion.currentTime = 0;
            audioEnReproduccion = null;
        }

    }

    return {
        render,
        detenerActual
    };

})();
