
/* =========================================
   DONDE FLORECEN LOS RECUERDOS
   SISTEMA DE GALERÍA + LIGHTBOX
========================================= */

const Gallery = (() => {

    let galeriaActual = null;
    let lightboxActual = null;
    let imagenActual = 0;
    let todasLasImagenes = [];

    const secciones = [
        {
            id: "rakel",
            titulo: "Un poquito de ti",
            descripcion: "Algunas fotografías que guardan tu esencia y esos pequeños momentos que merecen permanecer.",
            imagenes: [
                {
                    src: "assets/images/rakel/rakel-01.jpg",
                    alt: "Rakel",
                    frase: "Hay personas que tienen una forma muy bonita de iluminar cualquier lugar."
                },
                {
                    src: "assets/images/rakel/rakel-02.jpg",
                    alt: "Rakel",
                    frase: "Nunca olvides lo bonito que es ser tú, incluso en los días en que no lo notes."
                },
                {
                    src: "assets/images/rakel/rakel-03.jpg",
                    alt: "Rakel",
                    frase: "Una sonrisa que merece quedarse entre los recuerdos bonitos."
                },
                {
                    src: "assets/images/rakel/rakel-04.jpg",
                    alt: "Rakel",
                    frase: "Ojalá pudieras verte alguna vez con los mismos ojos con los que te ven quienes te aprecian."
                },
                {
                    src: "assets/images/rakel/rakel-05.jpg",
                    alt: "Rakel",
                    frase: "No necesitas hacer nada extraordinario para ser alguien especial."
                }
            ]
        },

        {
            id: "logros",
            titulo: "Pequeños grandes logros",
            descripcion: "Momentos que representan esfuerzo, dedicación y todo lo que has conseguido.",
            imagenes: [
                {
                    src: "assets/images/logros/certificaciones-colegio.jpg",
                    alt: "Recuerdo de las certificaciones del colegio",
                    frase: "Detrás de cada logro hay esfuerzo, constancia y una historia que merece celebrarse."
                }
            ]
        },

        {
            id: "graduacion",
            titulo: "Un capítulo que celebramos",
            descripcion: "Un recuerdo de una etapa que compartimos y que siempre tendrá un lugar especial.",
            imagenes: [
                {
                    src: "assets/images/graduacion/graduacion-01.jpg",
                    alt: "Graduación",
                    frase: "Una etapa que termina, pero que deja momentos y aprendizajes que siempre podremos recordar."
                },
                {
                    src: "assets/images/graduacion/graduacion-02.jpg",
                    alt: "Graduación",
                    frase: "Qué bonito haber coincidido en una etapa que nos dejó tantos recuerdos."
                }
            ]
        },

        {
            id: "recuerdos",
            titulo: "Momentos que permanecen",
            descripcion: "No todos los recuerdos necesitan una explicación; algunos simplemente merecen permanecer.",
            imagenes: [
                {
                    src: "assets/images/recuerdos/recuerdo-01.jpg",
                    alt: "Un recuerdo especial",
                    frase: "No todos los momentos necesitan una razón para convertirse en algo especial."
                },
                {
                    src: "assets/images/recuerdos/recuerdo-02.jpg",
                    alt: "Un recuerdo especial",
                    frase: "Hay pequeños instantes que, sin hacer ruido, terminan significando mucho."
                },
                {
                    src: "assets/images/recuerdos/recuerdo-03.jpg",
                    alt: "Un recuerdo especial",
                    frase: "Algunos recuerdos simplemente merecen un lugar donde quedarse."
                },
                {
                    src: "assets/images/recuerdos/recuerdo-04.jpg",
                    alt: "Un recuerdo especial",
                    frase: "Quizás algún día volvamos a mirar estas fotografías y recordemos cuánto vivimos."
                },
                {
                    src: "assets/images/recuerdos/recuerdo-05.jpg",
                    alt: "Un recuerdo especial",
                    frase: "La vida también está hecha de estos pequeños momentos que vale la pena guardar."
                },
                {
                    src: "assets/images/recuerdos/recuerdo-06.jpg",
                    alt: "Un recuerdo especial",
                    frase: "Entre tantas fotografías, siempre habrá algunas que nos recuerden lo bonito de coincidir."
                }
            ]
        }
    ];

    /* =====================================
       ABRIR GALERÍA
    ===================================== */

    function abrir() {

        cerrar();

        const jardin = document.getElementById("jardin");
        if (!jardin) return;

        todasLasImagenes = secciones.flatMap(seccion =>
            seccion.imagenes
        );

        galeriaActual = document.createElement("section");
        galeriaActual.className = "galeria";
        galeriaActual.id = "galeria";

        galeriaActual.innerHTML = `
            <div class="galeria__contenido">

                <header class="galeria__encabezado">
                    <span class="galeria__etiqueta">
                        UN RINCÓN DE RECUERDOS
                    </span>

                    <h2>Nuestros recuerdos</h2>

                    <p>
                        Hay momentos que merecen quedarse un poquito más.
                        Aquí guardé algunos de ellos, junto con palabras
                        que quiero que recuerdes.
                    </p>
                </header>

                <div class="galeria__secciones">

                    ${secciones.map(seccion => `
                        <article
                            class="galeria__seccion"
                            id="galeria-${seccion.id}"
                        >

                            <div class="galeria__seccion-encabezado">
                                <h3>${seccion.titulo}</h3>
                                <p>${seccion.descripcion}</p>
                            </div>

                            <div class="galeria__imagenes">

                                ${seccion.imagenes.map(imagen => `
                                    <figure class="galeria__foto">

                                        <img
                                            src="${imagen.src}"
                                            alt="${imagen.alt}"
                                            loading="lazy"
                                        >

                                        <figcaption class="galeria__frase">
                                            ${imagen.frase}
                                        </figcaption>

                                    </figure>
                                `).join("")}

                            </div>

                        </article>
                    `).join("")}

                </div>

                <footer class="galeria__pie">

                    <p>
                        Porque algunos momentos merecen
                        permanecer mucho más allá de una fotografía.
                    </p>

                    <button class="galeria__cerrar">
                        Volver al jardín
                    </button>

                </footer>

            </div>
        `;

        jardin.appendChild(galeriaActual);

        /* Eventos de las fotografías */

        const fotografias = galeriaActual.querySelectorAll(".galeria__foto");

        fotografias.forEach((figura, indice) => {

            figura.setAttribute("tabindex", "0");
            figura.setAttribute("role", "button");
            figura.setAttribute("aria-label", `Ampliar fotografía ${indice + 1}`);

            figura.addEventListener("click", () => {
                mostrarLightbox(indice);
            });

            figura.addEventListener("keydown", evento => {

                if (evento.key === "Enter" || evento.key === " ") {
                    evento.preventDefault();
                    mostrarLightbox(indice);
                }

            });

        });

        galeriaActual
            .querySelector(".galeria__cerrar")
            .addEventListener("click", cerrar);

        galeriaActual.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    /* =====================================
       CREAR LIGHTBOX
    ===================================== */

    function mostrarLightbox(indice) {

        if (lightboxActual) {
            lightboxActual.remove();
        }

        imagenActual = indice;

        lightboxActual = document.createElement("div");
        lightboxActual.className = "galeria__lightbox";

        lightboxActual.innerHTML = `
            <button
                class="lightbox__cerrar"
                aria-label="Cerrar fotografía"
            >
                &times;
            </button>

            <button
                class="lightbox__anterior"
                aria-label="Fotografía anterior"
            >
                &#10094;
            </button>

            <div class="lightbox__contenido">

                <img class="lightbox__imagen" src="" alt="">

                <p class="lightbox__frase"></p>

                <span class="lightbox__contador"></span>

            </div>

            <button
                class="lightbox__siguiente"
                aria-label="Fotografía siguiente"
            >
                &#10095;
            </button>
        `;

        document.body.appendChild(lightboxActual);

        lightboxActual
            .querySelector(".lightbox__cerrar")
            .addEventListener("click", cerrarLightbox);

        lightboxActual
            .querySelector(".lightbox__anterior")
            .addEventListener("click", anterior);

        lightboxActual
            .querySelector(".lightbox__siguiente")
            .addEventListener("click", siguiente);

        /* Cerrar al tocar el fondo */

        lightboxActual.addEventListener("click", evento => {

            if (evento.target === lightboxActual) {
                cerrarLightbox();
            }

        });

        actualizarLightbox();

        document.addEventListener("keydown", controlarTeclado);
    }

    /* =====================================
       ACTUALIZAR FOTOGRAFÍA
    ===================================== */

    function actualizarLightbox() {

        const imagen = todasLasImagenes[imagenActual];

        const elementoImagen = lightboxActual.querySelector(".lightbox__imagen");
        const elementoFrase = lightboxActual.querySelector(".lightbox__frase");
        const elementoContador = lightboxActual.querySelector(".lightbox__contador");

        elementoImagen.src = imagen.src;
        elementoImagen.alt = imagen.alt;

        elementoFrase.textContent = imagen.frase;

        elementoContador.textContent =
            `${imagenActual + 1} de ${todasLasImagenes.length}`;

        const botonAnterior = lightboxActual.querySelector(".lightbox__anterior");
        const botonSiguiente = lightboxActual.querySelector(".lightbox__siguiente");

        botonAnterior.disabled = todasLasImagenes.length <= 1;
        botonSiguiente.disabled = todasLasImagenes.length <= 1;
    }

    /* =====================================
       NAVEGACIÓN
    ===================================== */

    function anterior() {

        if (todasLasImagenes.length === 0) return;

        imagenActual =
            (imagenActual - 1 + todasLasImagenes.length) %
            todasLasImagenes.length;

        actualizarLightbox();
    }

    function siguiente() {

        if (todasLasImagenes.length === 0) return;

        imagenActual =
            (imagenActual + 1) % todasLasImagenes.length;

        actualizarLightbox();
    }

    /* =====================================
       CONTROLES DE TECLADO
    ===================================== */

    function controlarTeclado(evento) {

        if (!lightboxActual) return;

        if (evento.key === "Escape") {
            cerrarLightbox();
        }

        if (evento.key === "ArrowLeft") {
            anterior();
        }

        if (evento.key === "ArrowRight") {
            siguiente();
        }
    }

    /* =====================================
       CERRAR LIGHTBOX
    ===================================== */

    function cerrarLightbox() {

        if (lightboxActual) {
            lightboxActual.remove();
            lightboxActual = null;
        }

        document.removeEventListener("keydown", controlarTeclado);
    }

    /* =====================================
       CERRAR GALERÍA
    ===================================== */

    function cerrar() {

        cerrarLightbox();

        const existente = document.getElementById("galeria");

        if (existente) {
            existente.remove();
        }

        galeriaActual = null;
        todasLasImagenes = [];
    }

    return {
        abrir,
        cerrar
    };

})();
