
/* =========================================
   DONDE FLORECEN LOS RECUERDOS
   SISTEMA DE SORPRESAS
========================================= */

const Surprises = (() => {

    // Archivos de las cinco sorpresas de audio.
    const audios = [
        {
            titulo: "Una flor para ti",
            descripcion: "Hay detalles pequeños que también pueden guardar mucho cariño.",
            archivo: "assets/audio/sorpresas/Una flor para ti.m4a",
            icono: "🌻"
        },
        {
            titulo: "Una canción para ti",
            descripcion: "Un pequeño detalle que preparé pensando en ti.",
            archivo: "assets/audio/sorpresas/Una canción para ti.m4a",
            icono: "🎵"
        },
        {
            titulo: "Una pequeña molestia",
            descripcion: "Porque no podían faltar un poquito de mis ocurrencias.",
            archivo: "assets/audio/sorpresas/Una pequeña molestia.m4a",
            icono: "😄"
        },
        {
            titulo: "Una lectura curiosa",
            descripcion: "Hay palabras que merecen escucharse de una manera diferente.",
            archivo: "assets/audio/sorpresas/Una lectura curiosa.m4a",
            icono: "📖"
        },
        {
            titulo: "Toby tiene algo que decir",
            descripcion: "Parece que alguien también quiso formar parte de esto.",
            archivo: "assets/audio/sorpresas/Toby tiene algo que decir.m4a",
            icono: "🐶"
        }
    ];

    // Video sorpresa.
    const video = {
        titulo: "Hay algo que quiero compartir contigo",
        descripcion: "Preparé una pequeña sorpresa. Descúbrela cuando quieras.",
        archivo: "assets/video/sorpresa_video.mp4",
        icono: "✨"
    };


    // =====================================
    // CREAR TARJETA DE AUDIO
    // =====================================

    function crearTarjetaAudio(audio) {

        const tarjeta = document.createElement("article");
        tarjeta.className = "sorpresa-tarjeta";

        const encabezado = document.createElement("div");
        encabezado.className = "sorpresa-tarjeta__encabezado";

        const icono = document.createElement("span");
        icono.className = "sorpresa-tarjeta__icono";
        icono.textContent = audio.icono;
        icono.setAttribute("aria-hidden", "true");

        const contenido = document.createElement("div");
        contenido.className = "sorpresa-tarjeta__contenido";

        const titulo = document.createElement("h3");
        titulo.textContent = audio.titulo;

        const descripcion = document.createElement("p");
        descripcion.textContent = audio.descripcion;

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "sorpresa-tarjeta__boton";
        boton.textContent = "Descubrir sorpresa";

        const reproductor = document.createElement("audio");
        reproductor.className = "sorpresa-tarjeta__reproductor";
        reproductor.controls = true;
        reproductor.preload = "none";
        reproductor.src = audio.archivo;
        reproductor.setAttribute("controlslist", "nodownload");
        reproductor.hidden = true;

        const estado = document.createElement("span");
        estado.className = "sorpresa-tarjeta__estado";
        estado.setAttribute("aria-live", "polite");

        contenido.append(
            titulo,
            descripcion,
            boton,
            reproductor,
            estado
        );

        encabezado.append(icono, contenido);
        tarjeta.appendChild(encabezado);

        // Mostrar el reproductor.
        boton.addEventListener("click", () => {

            reproductor.hidden = false;
            boton.hidden = true;

            estado.textContent = "Tu sorpresa está lista para escuchar.";

            reproductor.load();

        });

        // Estado de reproducción.
        reproductor.addEventListener("play", () => {
            estado.textContent = "Reproduciendo...";
        });

        reproductor.addEventListener("ended", () => {
            estado.textContent =
                "Sorpresa escuchada. Puedes volver a reproducirla.";
        });

        reproductor.addEventListener("pause", () => {

            if (!reproductor.ended) {
                estado.textContent = "Reproducción pausada.";
            }

        });

        reproductor.addEventListener("error", () => {
            estado.textContent =
                "No se pudo cargar este audio. Comprueba el archivo.";
        });

        return tarjeta;

    }


    // =====================================
    // CREAR TARJETA DEL VIDEO
    // =====================================

    function crearTarjetaVideo() {

        const tarjeta = document.createElement("article");
        tarjeta.className =
            "sorpresa-tarjeta sorpresa-tarjeta--video";

        const icono = document.createElement("span");
        icono.className = "sorpresa-tarjeta__icono";
        icono.textContent = video.icono;
        icono.setAttribute("aria-hidden", "true");

        const titulo = document.createElement("h3");
        titulo.textContent = video.titulo;

        const descripcion = document.createElement("p");
        descripcion.textContent = video.descripcion;

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "sorpresa-tarjeta__boton";
        boton.textContent = "Descubrir";

        const reproductor = document.createElement("video");
        reproductor.className = "sorpresa-tarjeta__video";
        reproductor.controls = true;
        reproductor.preload = "none";
        reproductor.playsInline = true;
        reproductor.hidden = true;

        const fuente = document.createElement("source");
        fuente.src = video.archivo;
        fuente.type = "video/mp4";

        reproductor.appendChild(fuente);

        const estado = document.createElement("span");
        estado.className = "sorpresa-tarjeta__estado";
        estado.setAttribute("aria-live", "polite");

        tarjeta.append(
            icono,
            titulo,
            descripcion,
            boton,
            reproductor,
            estado
        );

        // Mostrar el video.
        boton.addEventListener("click", () => {

            reproductor.hidden = false;
            boton.hidden = true;

            estado.textContent = "Aquí está tu sorpresa.";

            reproductor.load();

        });

        // Estado de reproducción.
        reproductor.addEventListener("play", () => {
            estado.textContent = "Reproduciendo...";
        });

        reproductor.addEventListener("ended", () => {
            estado.textContent =
                "Espero que hayas disfrutado esta sorpresa.";
        });

        reproductor.addEventListener("pause", () => {

            if (!reproductor.ended) {
                estado.textContent = "Reproducción pausada.";
            }

        });

        reproductor.addEventListener("error", () => {
            estado.textContent =
                "No se pudo cargar el video. Comprueba el archivo.";
        });

        return tarjeta;

    }


    // =====================================
    // MOSTRAR TODAS LAS SORPRESAS
    // =====================================

    function render(contenedor) {

        if (!contenedor) {
            console.error(
                "No se encontró el contenedor de sorpresas."
            );
            return;
        }

        contenedor.replaceChildren();

        const lista = document.createElement("div");
        lista.className = "sorpresas-lista";

        audios.forEach((audio) => {
            lista.appendChild(crearTarjetaAudio(audio));
        });

        lista.appendChild(crearTarjetaVideo());

        contenedor.appendChild(lista);

    }


    return {
        render
    };

})();
