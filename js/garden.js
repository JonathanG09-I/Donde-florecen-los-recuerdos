
/* =========================================
   DONDE FLORECEN LOS RECUERDOS
   SISTEMA DE ESTACIONES DEL JARDÍN
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contenedor = document.getElementById("estaciones");

    if (!contenedor) return;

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
            mostrarIntroduccion(estacion);
        });

        contenedor.appendChild(tarjeta);

    });


    // =====================================
    // 3. MOSTRAR INTRODUCCIÓN
    // =====================================

    function mostrarIntroduccion(estacion) {

        const anterior = document.querySelector(".estacion-introduccion");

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

});
