/* =========================================
   BOTIQUÍN EMOCIONAL
   CONTENIDO Y FUNCIONALIDAD
   Donde florecen los recuerdos
========================================= */

const Botiquin = (() => {

    let categoriaActual = null;
    let mensajeActual = null;
    let modoActual = "categoria";

    // Controla los mensajes que ya aparecieron en cada grupo.
    const mensajesUsados = {};
    const ultimoMensaje = {};

    /* =========================================
       MENSAJES
    ========================================= */

    const categorias = [

        {
            id: "esencia",
            icono: "🌻",
            titulo: "Para recordar lo maravillosa que eres",
            mensajes: [
                {
                    texto: "Rakel, tienes un corazón enorme. La forma en que te preocupas por los demás dice mucho sobre la persona que eres."
                },
                {
                    texto: "Ojalá algún día puedas verte con la misma admiración con la que te ven quienes te quieren."
                },
                {
                    texto: "Tu sensibilidad no es una debilidad. Es una parte bonita de tu manera de entender el mundo."
                },
                {
                    texto: "No necesitas ser perfecta para ser una persona extraordinaria. Tus pequeñas imperfecciones también forman parte de ti."
                },
                {
                    texto: "Me encanta cómo puedes llenar de alegría un momento con una de tus ocurrencias."
                },
                {
                    texto: "Nunca olvides que tu valor no depende de cuánto hagas por los demás."
                },
                {
                    texto: "Hay personas que dejan recuerdos; tú dejas huellas."
                }
            ]
        },

        {
            id: "dias-grises",
            icono: "☀️",
            titulo: "Para los días grises",
            mensajes: [
                {
                    texto: "Está bien no tener un buen día. No tienes que poder con todo al mismo tiempo."
                },
                {
                    texto: "Respira, descansa y date un poquito de paciencia. No todo tiene que resolverse hoy."
                },
                {
                    texto: "Tu valor no disminuye por cómo te sientas en un día difícil."
                },
                {
                    texto: "Permítete descansar. Avanzar también significa saber cuándo necesitas una pausa."
                },
                {
                    texto: "Un día complicado no define tu historia completa."
                },
                {
                    texto: "No te exijas tener todas las respuestas. A veces, dar un pequeño paso ya es suficiente."
                },
                {
                    texto: "Ojalá mañana encuentres un motivo inesperado para sonreír."
                }
            ]
        },

        {
            id: "esperanza",
            icono: "📖",
            titulo: "Para cuando necesites esperanza",
            mensajes: [
                {
                    texto: "Los libros y las personas bonitas tienen algo en común: siempre dejan algo dentro de nosotros."
                },
                {
                    texto: "Todavía quedan páginas en blanco, lugares por conocer y momentos que algún día recordarás con una sonrisa."
                },
                {
                    texto: "Está bien avanzar despacio; lo importante es no perder de vista todo lo que todavía puedes descubrir."
                },
                {
                    texto: "No todos los capítulos son fáciles, pero eso no significa que los siguientes no puedan ser hermosos."
                },
                {
                    texto: "A veces, las cosas más bonitas llegan cuando menos las esperamos."
                },
                {
                    texto: "No permitas que un momento difícil te haga olvidar todas las posibilidades que tienes por delante."
                },
                {
                    texto: "Tu historia todavía tiene muchas cosas bonitas por contar."
                }
            ]
        },

        {
            id: "acompanamiento",
            icono: "🌷",
            titulo: "Para recordarte que no estás sola",
            mensajes: [
                {
                    texto: "No tienes que fingir que todo está bien para merecer compañía y cariño."
                },
                {
                    texto: "Gracias por enseñarme que escuchar y estar presente también son formas bonitas de demostrar cariño."
                },
                {
                    texto: "Recuerda que también mereces recibir la misma atención y cuidado que tantas veces das a los demás."
                },
                {
                    texto: "Aunque a veces no encuentre las palabras perfectas, quiero que sepas que me importa cómo estás."
                },
                {
                    texto: "No tienes que resolverlo todo por tu cuenta. Está bien apoyarte en las personas que te quieren."
                },
                {
                    texto: "Gracias por aquellos momentos en los que tu compañía hizo mis días un poquito más llevaderos."
                },
                {
                    texto: "Espero que siempre encuentres personas con quienes puedas ser tú misma, sin tener que aparentar nada."
                }
            ]
        },

        {
            id: "sonrisas",
            icono: "🦋",
            titulo: "Para cuando necesites una sonrisa",
            mensajes: [
                {
                    texto: "Creo que una de tus formas favoritas de demostrar cariño es molestarme. Todavía estoy investigando esa teoría. 😂"
                },
                {
                    texto: "A veces me desesperas un poquito... y aun así terminas haciéndome sonreír."
                },
                {
                    texto: "Tienes un talento bastante particular para decir cualquier ocurrencia y cambiar el ambiente."
                },
                {
                    texto: "Si algún día te quedas sin ideas para molestarme, no te preocupes: seguro se te ocurre algo en cinco minutos."
                },
                {
                    texto: "Advertencia: esta tarjeta contiene una dosis elevada de ocurrencias y una pequeña posibilidad de que me saques una sonrisa."
                },
                {
                    texto: "Pequeña, pero peligrosa. Creo que esa descripción sigue siendo bastante acertada."
                },
                {
                    texto: "Espero que hoy tengas al menos una razón para reírte de esas que hacen que se te olvide todo por un ratito."
                }
            ]
        },

        {
            id: "carino",
            icono: "💛",
            titulo: "Pequeñas razones por las que te quiero",
            mensajes: [
                {
                    texto: "Rakel, tienes la habilidad de cambiar mi día con una sonrisa o una de tus ocurrencias."
                },
                {
                    texto: "Me gusta tu manera de ser: espontánea, sentimental, alegre y con esa forma tan tuya de ver las cosas."
                },
                {
                    texto: "Gracias por los recuerdos, las conversaciones y hasta por esas pequeñas molestias que terminan convirtiéndose en anécdotas."
                },
                {
                    texto: "Contigo aprendí que la tranquilidad también puede encontrarse en la compañía de alguien especial."
                },
                {
                    texto: "Admiro la forma en que ayudas a los demás, incluso en esos pequeños detalles que quizá nadie nota."
                },
                {
                    texto: "Hay recuerdos que me hacen sonreír automáticamente, y muchos de ellos tienen que ver contigo."
                },
                {
                    texto: "No sé si alguna vez te lo he dicho suficiente, pero admiro profundamente la persona que eres."
                }
            ]
        },

        {
            id: "fe",
            icono: "✨",
            titulo: "Un poquito de fe",
            mensajes: [
                {
                    texto: "Arroja tu carga sobre Jehová mismo, y él mismo te sustentará. Nunca permitirá que tambalee el justo.",
                    fuente: "Salmo 55:22"
                },
                {
                    texto: "Jehová está cerca de los que tienen el corazón destrozado; salva a los que están hundidos en el desánimo.",
                    fuente: "Salmo 34:18"
                },
                {
                    texto: "No tengas miedo, porque estoy contigo. No te angusties, porque yo soy tu Dios. Yo te daré fuerzas. Sí, yo te ayudaré. Con mi mano derecha de justicia, de veras te sostendré",
                    fuente: "Isaías 41:10"
                },
                {
                    texto: "No tienes que sentirte fuerte todos los días. Jehová puede renovar las fuerzas de quienes confían en él.",
                    fuente: "Isaías 40:29-31"
                },
                {
                    texto: "Yo, Jehová tu Dios, tengo agarrada tu mano derecha; soy el que te dice: 'No tengas miedo. Yo te ayudaré'.",
                    fuente: "Isaías 41:13"
                },
                {
                    texto: "Si estás cansada de llevar tantas cosas en la mente, recuerda que puedes acercarte a Jehová y buscar el descanso que necesitas.",
                    fuente: "Mateo 11:28"
                },
                {
                    texto: "Aunque todavía no sepas qué te espera más adelante, no pierdas la esperanza. Jehová desea para sus siervos un futuro lleno de paz.",
                    fuente: "Jeremías 29:11"
                },
                {
                    texto: "Así como un pastor guía y cuida a sus ovejas, Jehová puede guiarte hacia momentos de tranquilidad y descanso.",
                    fuente: "Salmo 23:1-2"
                },
                {
                    texto: "Confía en Jehová con todo tu corazón y no te apoyes en tu propio entendimiento. Tómalo en cuenta en todos tus caminos, y él hará derechas tus sendas.",
                    fuente: "Proverbios 3:5, 6"
                },
                {
                    texto: "Jehová no olvida el amor que demuestras ni las cosas buenas que haces por los demás. Incluso esos pequeños actos tienen valor para él.",
                    fuente: "Hebreos 6:10"
                }
            ]
        },

        {
            id: "inspiraciones",
            icono: "🎧",
            titulo: "Entre canciones y páginas",
            mensajes: [

                // Inspirados en canciones de Morat

                {
                    texto: "Hay personas que, sin proponérselo, terminan formando parte de esos recuerdos a los que siempre volvemos con una sonrisa.",
                    fuente: "Inspirado en «Acuérdate de Mí» — Morat"
                },
                {
                    texto: "Y es que para aprender a quererte voy a estudiar cómo se cumplen tus sueños.",
                    fuente: "Inspirado en «Aprender a Quererte» — Morat"
                },
                {
                    texto: "Tu sonrisa es el único sol que no quema.",
                    fuente: "Inspirado en «Mi Nuevo Vicio» — Morat"
                },
                {
                    texto: "A veces, una coincidencia termina convirtiéndose en uno de esos regalos inesperados que agradecemos haber encontrado.",
                    fuente: "Inspirado en «Mi Suerte» — Morat"
                },
                {
                    texto: "No hay dos como tú, no hay nadie que brille como brillas tú.",
                    fuente: "Inspirado en «No Hay Dos Como Tú» — Morat"
                },
                {
                    texto: "Tu paz borra todas mis guerras.",
                    fuente: "Inspirado en «Punto y Aparte» — Morat"
                },
                {
                    texto: "Eres ese cable a tierra que me salva de caer.",
                    fuente: "Inspirado en «Mil Tormentas» — Morat"
                },
                {
                    texto: "Nunca olvides que mereces cariño sincero, de ese que se demuestra con respeto, atención y pequeños detalles.",
                    fuente: "Inspirado en «Si te hace falta amor» — Morat"
                },
                {
                    texto: "Si el mundo se cayera a pedazos, yo sé que en tus brazos estaría seguro.",
                    fuente: "Inspirado en «Mil tormentas» — Morat"
                },

                // Inspirados en canciones de Zhamira

                {
                    texto: "A veces, las experiencias más bonitas comienzan cuando nos permitimos descubrir algo nuevo sin conocer cada detalle del camino.",
                    fuente: "Inspirado en «Salto de fe» — Zhamira"
                },
                {
                    texto: "Hay personas que hacen que los momentos más sencillos tengan un encanto especial. A veces, eso es lo que más recordamos.",
                    fuente: "Inspirado en «Canela» — Zhamira"
                },
                {
                    texto: "No tienes que resolver todos tus sentimientos de una vez. Date tiempo, paciencia y el cariño que también mereces recibir.",
                    fuente: "Inspirado en «Curita para el corazón» — Zhamira"
                },
                {
                    texto: "No siempre tenemos que conocer todas las respuestas. También podemos permitirnos vivir el presente y descubrir las cosas poco a poco.",
                    fuente: "Inspirado en «Mil preguntas» — Zhamira"
                },

                // Inspirados en Antes de diciembre

                {
                    texto: "A veces, sin estar buscando nada extraordinario, conocemos a alguien que termina haciendo especiales muchos momentos de nuestra historia.",
                    fuente: "Inspirado en «Antes de diciembre»"
                },
                {
                    texto: "No siempre hacen falta años para construir recuerdos importantes. A veces basta con encontrar a alguien con quien podamos ser nosotros mismos.",
                    fuente: "Inspirado en «Antes de diciembre»"
                },
                {
                    texto: "Hay personas que nos enseñan, nos hacen reír y nos regalan momentos que conservamos con cariño. Cada una deja algo distinto en nuestra historia.",
                    fuente: "Inspirado en «Antes de diciembre»"
                },
                {
                    texto: "No permitas que las experiencias difíciles te hagan pensar que ya no quedan personas capaces de tratarte con cariño y sinceridad.",
                    fuente: "Inspirado en «Antes de diciembre»"
                },
                {
                    texto: "Incluso en las noches más tranquilas, las estrellas siguen ahí. A veces, solo necesitamos levantar la mirada para recordar que todavía existe luz.",
                    fuente: "Inspirado en «Antes de diciembre»"
                }
            ]
        },

        {
            id: "especiales",
            icono: "💌",
            titulo: "Dosis especiales",
            mensajes: [
                {
                    texto: "Si fueras una variable, serías mi constante favorita. Y eso que en programación las variables pueden cambiar. 😂"
                },
                {
                    texto: "Si la vida fuera código, tú serías una de esas funciones que hacen que todo tenga un poquito más de sentido."
                },
                {
                    texto: "Ogni momento con te è un ricordo prezioso che porto nel cuore. 💛",
                    fuente: "Italiano: Cada momento contigo es un recuerdo precioso que llevo en el corazón."
                },
                {
                    texto: "No todos los recuerdos necesitan una explicación; algunos simplemente merecen permanecer."
                },
                {
                    texto: "Hay detalles que parecen pequeños, pero terminan convirtiéndose en recuerdos enormes."
                },
                {
                    texto: "Esta tarjeta no tiene una gran explicación. Solo quería recordarte que eres alguien muy especial para mí."
                },
                {
                    texto: "Las cosas que hago no son para que me quieras, sino para que sepas lo mucho que te quiero."
                },

                // Inspiraciones literarias

                {
                    texto: "Lo verdaderamente especial no siempre se encuentra a simple vista; muchas veces está en los pequeños detalles que aprendemos a valorar.",
                    fuente: "Inspirado en «El Principito» — Antoine de Saint-Exupéry"
                },
                {
                    texto: "A veces, una puerta que no sabíamos que existía puede llevarnos a descubrir un mundo lleno de posibilidades.",
                    fuente: "Inspirado en «Las Crónicas de Narnia» — C. S. Lewis"
                },
                {
                    texto: "Nunca dejes de reservarte un espacio para tus ideas, tus sueños y todo aquello que te hace ser tú.",
                    fuente: "Inspirado en «Una habitación propia» — Virginia Woolf"
                },
                {
                    texto: "Incluso en los momentos complicados, un pequeño acto de bondad puede significar muchísimo para alguien.",
                    fuente: "Inspirado en «Los Miserables» — Victor Hugo"
                },
                {
                    texto: "Hay personas con las que una conversación sencilla termina convirtiéndose en uno de los momentos más bonitos del día.",
                    fuente: "Inspirado en la sensibilidad literaria de Mario Benedetti"
                }
            ]
        }

    ];


    /* =========================================
       FUNCIONES AUXILIARES
    ========================================= */

    function obtenerCategoria(id) {
        return categorias.find(categoria => categoria.id === id);
    }


    function obtenerMensajesDelGrupo(grupo) {
        if (grupo === "*") {
            return categorias.flatMap(categoria =>
                categoria.mensajes.map(mensaje => ({
                    ...mensaje,
                    categoria: categoria.titulo
                }))
            );
        }

        const categoria = obtenerCategoria(grupo);

        return categoria ? categoria.mensajes : [];
    }


    function obtenerSiguiente(grupo) {

        const mensajes = obtenerMensajesDelGrupo(grupo);

        if (!mensajes.length) {
            return null;
        }

        if (!mensajesUsados[grupo]) {
            mensajesUsados[grupo] = [];
        }

        // Cuando se muestran todos, comienza un nuevo ciclo.
        if (mensajesUsados[grupo].length >= mensajes.length) {
            mensajesUsados[grupo] = [];
        }

        const disponibles = mensajes
            .map((mensaje, indice) => indice)
            .filter(indice => !mensajesUsados[grupo].includes(indice));

        let indiceElegido;

        // Evita repetir el último mensaje al comenzar un nuevo ciclo.
        const opciones = disponibles.length > 1
            ? disponibles.filter(indice => indice !== ultimoMensaje[grupo])
            : disponibles;

        indiceElegido = opciones[
            Math.floor(Math.random() * opciones.length)
        ];

        mensajesUsados[grupo].push(indiceElegido);
        ultimoMensaje[grupo] = indiceElegido;

        return mensajes[indiceElegido];
    }


    /* =========================================
       ABRIR BOTIQUÍN
    ========================================= */

    function abrir() {

        cerrar();

        categoriaActual = null;
        mensajeActual = null;
        modoActual = "categoria";

        const contenedor = document.createElement("section");

        contenedor.id = "botiquin";
        contenedor.className = "botiquin";

        contenedor.innerHTML = `

            <div class="botiquin__contenido">

                <header class="botiquin__encabezado">

                    <span class="botiquin__etiqueta">
                        Un pequeño espacio para ti
                    </span>

                    <img
                        class="botiquin__flor-ilustracion"
                        src="assets/images/illustrations/botanica/bot-01-girasol.png"
                        alt=""
                        aria-hidden="true"
                        width="515"
                        height="638"
                    >

                    <h2>Botiquín emocional</h2>

                    <p>
                        Para los días buenos, los días difíciles
                        y todos los que están en medio.
                    </p>

                </header>


                <div class="botiquin__caja">

                    <div class="botiquin__caja-icono">💌</div>

                    <h3>Un mensaje para ti</h3>

                    <p>
                        A veces, unas pocas palabras pueden
                        acompañarnos durante el día.
                    </p>

                    <button
                        class="botiquin__sorpresa"
                        id="botiquin-sorpresa"
                        type="button"
                    >
                        ✨ Sorpréndeme
                    </button>

                </div>


                <div class="botiquin__categorias">

                    <h3>¿Qué necesitas hoy?</h3>

                    <p class="botiquin__ayuda">
                        Elige una categoría y descubre una tarjeta.
                    </p>

                    <div class="botiquin__rejilla">

                        ${categorias.map(categoria => `
                            <button
                                class="botiquin__categoria"
                                type="button"
                                data-categoria="${categoria.id}"
                            >
                                <span>${categoria.icono}</span>
                                <span>${categoria.titulo}</span>
                            </button>
                        `).join("")}

                    </div>

                </div>


                <div
                    class="botiquin__resultado"
                    id="botiquin-resultado"
                    hidden
                    aria-live="polite"
                ></div>


                <button
                    class="botiquin__cerrar"
                    id="botiquin-cerrar"
                    type="button"
                >
                    Volver al jardín
                </button>

            </div>

        `;

        document.body.appendChild(contenedor);


        // Botón de sorpresa.
        contenedor
            .querySelector("#botiquin-sorpresa")
            .addEventListener("click", sorprender);


        // Selección de categorías.
        contenedor
            .querySelectorAll("[data-categoria]")
            .forEach(boton => {

                boton.addEventListener("click", () => {
                    seleccionarCategoria(
                        boton.dataset.categoria
                    );
                });

            });


        // Volver al jardín.
        contenedor
            .querySelector("#botiquin-cerrar")
            .addEventListener("click", cerrar);


        contenedor.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    /* =========================================
       SELECCIONAR CATEGORÍA
    ========================================= */

    function seleccionarCategoria(id) {

        const categoria = obtenerCategoria(id);

        if (!categoria) return;

        categoriaActual = id;
        modoActual = "categoria";

        const mensaje = obtenerSiguiente(id);

        mostrarMensaje(categoria.titulo, mensaje);

    }


    /* =========================================
       SORPRÉNDEME
    ========================================= */

    function sorprender() {

        categoriaActual = "*";
        modoActual = "sorpresa";

        const mensaje = obtenerSiguiente("*");

        mostrarMensaje("Una sorpresa para ti", mensaje);

    }


    /* =========================================
       OTRA TARJETA
    ========================================= */

    function otraTarjeta() {

        if (!categoriaActual) return;

        const mensaje = obtenerSiguiente(categoriaActual);

        let titulo = "Una sorpresa para ti";

        if (modoActual === "categoria") {
            const categoria = obtenerCategoria(categoriaActual);

            if (categoria) {
                titulo = categoria.titulo;
            }
        }

        mostrarMensaje(titulo, mensaje);

    }


    /* =========================================
       MOSTRAR MENSAJE
    ========================================= */

    function mostrarMensaje(titulo, mensaje) {

        const resultado = document.querySelector(
            "#botiquin-resultado"
        );

        if (!resultado || !mensaje) return;

        mensajeActual = mensaje;

        const fuenteHTML = mensaje.fuente
            ? `
                <p class="botiquin__fuente">
                    ${mensaje.fuente}
                </p>
            `
            : "";

        resultado.innerHTML = `

            <article class="botiquin__tarjeta">

                <div class="botiquin__tarjeta-flor">
                    🌼
                </div>

                <span class="botiquin__etiqueta">
                    ${titulo}
                </span>

                <p>
                    ${mensaje.texto}
                </p>

                ${fuenteHTML}

                <button
                    class="botiquin__otra"
                    id="botiquin-otra"
                    type="button"
                >
                    Descubrir otra tarjeta ✨
                </button>

            </article>

        `;

        resultado.hidden = false;

        resultado
            .querySelector("#botiquin-otra")
            .addEventListener("click", otraTarjeta);

        resultado.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    /* =========================================
       CERRAR BOTIQUÍN
    ========================================= */

    function cerrar() {

        const botiquin = document.querySelector("#botiquin");

        if (botiquin) {
            botiquin.remove();
        }

        categoriaActual = null;
        mensajeActual = null;
        modoActual = "categoria";

    }


    /* =========================================
       API PÚBLICA
    ========================================= */

    return {
        abrir,
        cerrar
    };

})();