
/* =========================================
   DONDE FLORECEN LOS RECUERDOS
   FUNCIONALIDAD PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. ELEMENTOS DEL DOM

    const portada = document.getElementById("portada");
    const bienvenida = document.getElementById("bienvenida");
    const jardin = document.getElementById("jardin");

    const botonDescubrir = document.getElementById("abrir-sobre");
    const sobre = document.getElementById("sobre");

    const botonAbrirCarta = document.getElementById("abrir-carta");
    const botonEntrarJardin = document.getElementById("entrar-jardin");

    // 2. MOSTRAR EL SOBRE

    botonDescubrir.addEventListener("click", () => {

        sobre.classList.add("activo");

        sobre.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        botonDescubrir.disabled = true;
        botonDescubrir.textContent = "Tu carta está esperando...";

    });

    // 3. ABRIR LA CARTA

    botonAbrirCarta.addEventListener("click", () => {

        botonAbrirCarta.disabled = true;

        portada.classList.add("cerrando");

        setTimeout(() => {

            portada.hidden = true;
            bienvenida.hidden = false;

            window.scrollTo(0, 0);

        }, 700);

    });

    // 4. ENTRAR AL JARDÍN

    botonEntrarJardin.addEventListener("click", () => {

        bienvenida.hidden = true;
        jardin.hidden = false;

        window.scrollTo(0, 0);

    });

});
