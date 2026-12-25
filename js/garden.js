
/* =========================================
   DONDE FLORECEN LOS RECUERDOS
   SISTEMA DE ESTACIONES DEL JARDÍN
   VERSIÓN 2.6 — SIN ÁRBOL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contenedor = document.getElementById("estaciones");


    // =====================================
    // 1. INFORMACIÓN DE LAS ESTACIONES
    // =====================================

    const estaciones = [
        {
            id: 1,
            titulo: "Nuestra historia",
            icono: "🌸",
            elemento: "Arco de flores",
            descripcion: "Algunas historias comienzan sin que sepamos cuánto llegarán a significar."
        },
        {
            id: 2,
            titulo: "Tu esencia",
            icono: "🌳",
            elemento: "Árbol dorado",
            descripcion: "Hay personas que tienen una manera muy especial de hacer más bonito lo que las rodea."
        },
        {
            id: 3,
            titulo: "Nuestras palabras",
            icono: "💌",
            elemento: "Gazebo de cartas",
            descripcion: "Hay cosas que merecen quedarse escritas, y otras que merecen escucharse."
        },
        {
            id: 4,
            titulo: "Nuestros recuerdos",
            icono: "📷",
            elemento: "Álbum de fotografías",
            descripcion: "Hay momentos que parecen pequeños mientras suceden, pero con el tiempo descubrimos lo mucho que significan."
        },
        {
            id: 5,
            titulo: "Lo que viene",
            icono: "✨",
            elemento: "Sendero iluminado",
            descripcion: "Todavía quedan tantos lugares por descubrir, sueños por cumplir y momentos bonitos esperando encontrarte."
        },
        {
            id: 6,
            titulo: "Siempre aquí",
            icono: "🌷",
            elemento: "Puente junto al estanque",
            descripcion: "Hay personas que, sin proponérselo, terminan convirtiéndose en una parte muy bonita de nuestra historia."
        }
    ];


    // =====================================
    // 2. CREAR LAS ESTACIONES
    // =====================================

    if (contenedor && !contenedor.dataset.inicializado) {

        estaciones.forEach((estacion) => {

            const tarjeta = document.createElement("button");

            tarjeta.type = "button";
            tarjeta.className = "estacion";
            tarjeta.dataset.id = estacion.id;

            tarjeta.innerHTML = `
                <span class="estacion__icono" aria-hidden="true">
                    ${estacion.icono}
                </span>

                <h3>${estacion.titulo}</h3>

                <p>${estacion.elemento}</p>
            `;

            tarjeta.setAttribute(
                "aria-label",
                `Descubrir capítulo ${estacion.id}: ${estacion.titulo}`
            );

            tarjeta.addEventListener("click", () => {

                if (typeof Chapters !== "undefined") {
                    Chapters.abrir(estacion.id);
                } else {
                    console.error("No se encontró el módulo Chapters.");
                }

            });

            contenedor.appendChild(tarjeta);

        });

        contenedor.dataset.inicializado = "true";
    }


    // =====================================
    // 3. MOSTRAR INTRODUCCIÓN
    // =====================================

    function mostrarIntroduccion(estacion) {

        const anterior = document.querySelector(
            ".estacion-introduccion"
        );

        if (anterior) {
            anterior.remove();
        }

        const panel = document.createElement("div");

        panel.className = "estacion-introduccion";

        panel.innerHTML = `
            <div class="estacion-introduccion__contenido">

                <span class="estacion-introduccion__numero">
                    CAPÍTULO 0${estacion.id}
                </span>

                <h2>${estacion.titulo}</h2>

                <p>${estacion.descripcion}</p>

                <button
                    class="estacion-introduccion__cerrar"
                    type="button"
                >
                    Volver al jardín
                </button>

            </div>
        `;

        if (!contenedor) return;

        contenedor.after(panel);

        panel.querySelector(
            ".estacion-introduccion__cerrar"
        ).addEventListener("click", () => {
            panel.remove();
        });

        panel.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    // =====================================
    // 4. ACCESO A LOS PEQUEÑOS SECRETOS
    // =====================================

    const mensajeJardin = document.querySelector(
        ".jardin__mensaje"
    );

    if (
        mensajeJardin &&
        !document.querySelector(".sorpresas-acceso")
    ) {

        const seccionSorpresas = document.createElement("section");

        seccionSorpresas.className = "sorpresas-acceso";

        seccionSorpresas.innerHTML = `
            <div class="sorpresas-acceso__encabezado">

                <span aria-hidden="true">✧</span>

                <p>UNOS DETALLES MÁS</p>

                <h2>Pequeños secretos del jardín</h2>

                <p>
                    Algunos detalles esperan pacientemente
                    a ser descubiertos. Quizás aquí encuentres
                    algo que no esperabas.
                </p>

            </div>

            <button
                type="button"
                class="sorpresas-acceso__boton"
                aria-expanded="false"
                aria-controls="sorpresas-contenedor"
            >
                Descubrir pequeños secretos
                <span aria-hidden="true">✿</span>
            </button>

            <div
                id="sorpresas-contenedor"
                class="sorpresas-acceso__contenido"
                hidden
            ></div>
        `;

        mensajeJardin.insertAdjacentElement(
            "afterend",
            seccionSorpresas
        );

        const botonSorpresas = seccionSorpresas.querySelector(
            ".sorpresas-acceso__boton"
        );

        const contenedorSorpresas = seccionSorpresas.querySelector(
            "#sorpresas-contenedor"
        );

        botonSorpresas.addEventListener("click", () => {

            const estaOculto = contenedorSorpresas.hidden;

            if (estaOculto) {

                contenedorSorpresas.hidden = false;

                if (!contenedorSorpresas.dataset.inicializado) {

                    if (typeof Surprises !== "undefined") {

                        Surprises.render(contenedorSorpresas);

                        contenedorSorpresas.dataset.inicializado = "true";

                    } else {

                        console.error(
                            "No se encontró el módulo Surprises."
                        );

                    }

                }

                botonSorpresas.innerHTML = `
                    Cerrar pequeños secretos
                    <span aria-hidden="true">✧</span>
                `;

                botonSorpresas.setAttribute(
                    "aria-expanded",
                    "true"
                );

                seccionSorpresas.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            } else {

                if (typeof MediaManager !== "undefined") {
                    MediaManager.detenerTodo();
                }

                contenedorSorpresas.hidden = true;

                botonSorpresas.innerHTML = `
                    Descubrir pequeños secretos
                    <span aria-hidden="true">✿</span>
                `;

                botonSorpresas.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }

});
