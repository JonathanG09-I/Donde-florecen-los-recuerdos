
/* =========================================
   DONDE FLORECEN LOS RECUERDOS
   SISTEMA DE CAPÍTULOS
========================================= */

const Chapters = (() => {

    let capituloActual = null;

    const capitulos = {

        1: {
            titulo: "Nuestra historia",
            descripcion: "Algunas historias comienzan sin que sepamos cuánto llegarán a significar.",
            contenido: `
                <div class="historia">

                    <header class="historia__encabezado">
                        <span class="historia__etiqueta">
                            UNA HISTORIA QUE MERECE SER CONTADA
                        </span>

                        <h3>Todo comenzó sin imaginarlo...</h3>

                        <p>
                            Si me hubieran dicho que alguien que llegó
                            a mi salón terminaría convirtiéndose en una
                            persona tan especial, probablemente no
                            lo habría imaginado.
                        </p>
                    </header>

                    <article class="historia__momento">
                        <span class="historia__numero">01</span>

                        <div>
                            <span class="historia__subtitulo">
                                UN COMIENZO INESPERADO
                            </span>

                            <h3>Cuando nuestros caminos se cruzaron</h3>

                            <p>
                                Nos conocimos en el Colegio José Guardia Vega,
                                cuando llegaste a nuestro salón en 2025.
                                Al principio, nuestras conversaciones tenían
                                mucho que ver con las tareas, los ejercicios
                                y las cosas del colegio.
                            </p>

                            <p>
                                No sabía entonces cuánto iba a cambiar
                                la manera en que veía aquellos días.
                            </p>
                        </div>
                    </article>

                    <article class="historia__momento">
                        <span class="historia__numero">02</span>

                        <div>
                            <span class="historia__subtitulo">
                                POCO A POCO
                            </span>

                            <h3>Más allá de las conversaciones</h3>

                            <p>
                                Con el tiempo empezamos a conocernos
                                de verdad. Las conversaciones dejaron
                                de ser solamente sobre el colegio y
                                comenzaron a aparecer las bromas,
                                la confianza y esos pequeños momentos
                                que hacen especial una amistad.
                            </p>

                            <p>
                                Me sorprendió lo rápido que llegué
                                a sentir esa confianza contigo.
                                No todas las personas consiguen eso,
                                y tú lo hiciste de una manera muy natural.
                            </p>
                        </div>
                    </article>

                    <article class="historia__momento">
                        <span class="historia__numero">03</span>

                        <div>
                            <span class="historia__subtitulo">
                                LO QUE SIGNIFICÓ
                            </span>

                            <h3>Una persona que dejó huella</h3>

                            <p>
                                Entre tus ocurrencias, tus bromas,
                                tu manera de expresarte y esos momentos
                                en los que simplemente estabas ahí,
                                fuiste convirtiéndote en alguien
                                muy importante para mí.
                            </p>

                            <p>
                                También recuerdo que estuviste presente
                                cuando no estaba pasando por mis mejores
                                días. A veces bastaba con que preguntaras
                                cómo estaba o te quedaras un rato conmigo.
                                Quizá para ti eran detalles pequeños,
                                pero para mí significaron mucho.
                            </p>
                        </div>
                    </article>

                    <footer class="historia__final">
                        <span aria-hidden="true">
                            <img
                                src="assets/images/illustrations/botanica/bot-05-pequeno-ramo.png"
                                alt=""
                                width="54"
                                height="45"
                            >
                        </span>

                        <p>
                            A veces, las personas llegan sin hacer
                            demasiado ruido y terminan ocupando
                            un lugar que nunca imaginamos.
                        </p>

                        <small>
                            Y me alegra que nuestros caminos
                            se hayan cruzado.
                        </small>
                    </footer>

                </div>
            `
        },

        
        2: {
            titulo: "Tu esencia",
            descripcion: "Hay personas que tienen una manera muy especial de hacer más bonito lo que las rodea.",

            contenido: `
                <div class="esencia">

                    <header class="esencia__encabezado">
                        <span class="esencia__etiqueta">
                            ALGO QUE QUIERO QUE RECUERDES
                        </span>

                        <h3>Hay mucho de ti que merece ser apreciado...</h3>

                        <p>
                            No sé si siempre te das cuenta de todo lo bonito
                            que hay en ti, pero yo he tenido la oportunidad
                            de conocer una parte de ello.
                        </p>
                    </header>

                    <article class="esencia__detalle">
                        <span class="esencia__simbolo">✿</span>

                        <div>
                            <span class="esencia__subtitulo">
                                TU FORMA DE SER
                            </span>

                            <h3>Una alegría muy tuya</h3>

                            <p>
                                Tienes una manera muy particular de llenar
                                los momentos con tus ocurrencias, tus bromas
                                y esa espontaneidad que te caracteriza.
                                A veces puedes ser bastante impredecible,
                                pero creo que precisamente eso forma parte
                                de lo que te hace ser tú.
                            </p>

                            <p>
                                Me gusta esa combinación entre tu lado alegre,
                                tu manera de expresarte y esa facilidad que
                                tienes para convertir una conversación normal
                                en algo que termina sacándome una sonrisa.
                            </p>
                        </div>
                    </article>

                    <article class="esencia__detalle">
                        <span class="esencia__simbolo">♡</span>

                        <div>
                            <span class="esencia__subtitulo">
                                TU CORAZÓN
                            </span>

                            <h3>Un lado que quizá no todos conocen</h3>

                            <p>
                                También tienes un lado sentimental,
                                sensible y cariñoso. Aunque a veces
                                lo acompañes con bromas o con esa manera
                                tan tuya de molestarme, sé que hay mucho
                                cariño detrás de pequeños gestos.
                            </p>

                            <p>
                                He podido notar que te importan las personas,
                                que sabes expresar lo que sientes y que
                                tienes una forma especial de demostrar
                                afecto a quienes forman parte de tu vida.
                            </p>
                        </div>
                    </article>

                    <article class="esencia__detalle">
                        <span class="esencia__simbolo">✧</span>

                        <div>
                            <span class="esencia__subtitulo">
                                ESOS PEQUEÑOS DETALLES
                            </span>

                            <h3>Las cosas que te hacen ser tú</h3>

                            <p>
                                Tu gusto por las flores, los libros,
                                las manualidades, las cartas y esos
                                pequeños detalles que guardan un significado.
                                Tu cariño por Rapunzel, tus gustos musicales
                                y hasta tu forma de emocionarte con ciertas
                                cosas.
                            </p>

                            <p>
                                Son detalles que, por separado, quizá
                                parezcan sencillos. Pero juntos forman
                                una parte de esa persona que he tenido
                                la oportunidad de conocer.
                            </p>
                        </div>
                    </article>

                    <footer class="esencia__final">
                        <span>❀</span>

                        <p>
                            No tienes que ser perfecta para ser
                            una persona maravillosa.
                            No tienes que demostrar constantemente
                            cuánto vales.
                        </p>

                        <small>
                            Hay muchas cosas bonitas en ti, Rakel.
                            Ojalá nunca dejes de descubrirlas.
                        </small>
                    </footer>

                </div>
            `
        },


        
        
        3: {
            titulo: "Nuestras palabras",
            descripcion: "Hay cosas que a veces no digo en voz alta, pero que merecen tener un lugar entre estas páginas.",

            contenido: `
                <section class="palabras">

                    <!-- ENCABEZADO -->
                    <header class="palabras__encabezado">

                        <span class="palabras__etiqueta">
                            UN RINCÓN ESPECIAL
                        </span>

                        <div class="palabras__ornamento">✿</div>

                        <h3>Las palabras que guardé para ti</h3>

                        <p>
                            Algunas palabras nacen para ser dichas,
                            otras para ser escritas y algunas para
                            quedarse guardadas hasta encontrar
                            el momento adecuado.
                        </p>

                        <span class="palabras__firma">
                            Con cariño, para ti.
                        </span>

                    </header>


                    <!-- CARTA -->
                    <article class="palabras__carta">

                        <div class="palabras__carta-intro">

                            <span class="palabras__numero">01</span>

                            <div>
                                <span class="palabras__subtitulo">
                                    UNA CARTA PARA TI
                                </span>

                                <h3>Unas palabras que quería compartir</h3>
                            </div>

                        </div>


                        
                        <div class="palabras__sobre">

                            <div class="palabras__sobre-cuerpo">

                                <img
                                    class="palabras__sobre-ilustracion"
                                    src="assets/images/illustrations/correspondencia/cor-01-sobre-cerrado.svg"
                                    alt=""
                                    aria-hidden="true"
                                    width="180"
                                    height="120"
                                >

                                <span class="palabras__sello">✿</span>

                                <span class="palabras__sobre-texto">
                                    Querida Rakel...
                                </span>

                                <span class="palabras__sobre-detalle">
                                    Una pequeña carta hecha con cariño.
                                </span>

                            </div>

                        </div>



                        <button
                            class="palabras__abrir-carta"
                            id="abrir-carta"
                            type="button"
                            aria-expanded="false"
                            aria-controls="contenido-carta"
                        >
                            Abrir mi carta <span>✉</span>
                        </button>


                        <div
                            class="palabras__carta-interior"
                            id="contenido-carta"
                            hidden
                        >

                            <span class="palabras__carta-destino">
                                PARA RAKEL
                            </span>

                            <h3>Querida Rakel...</h3>

                            <p>
                                Rakel, quiero que sepas que valoro
                                muchísimo haberte conocido.
                            </p>

                            <p>
                                Gracias por cada conversación,
                                cada broma, cada momento compartido
                                y por esas pequeñas cosas que quizá
                                para ti fueron normales, pero que
                                para mí terminaron siendo recuerdos
                                muy especiales.
                            </p>

                            <p>
                                Admiro tu corazón, tu manera de
                                preocuparte por los demás y esa
                                forma tan tuya de hacer que un día
                                cualquiera tenga algo diferente.
                            </p>

                            <p>
                                No tienes que ser perfecta ni estar
                                bien todos los días. Espero que
                                nunca olvides lo valiosa que eres.
                            </p>

                            <p>
                                Y si alguna vez dudas de lo bonito
                                que hay en ti, recuerda que hay
                                personas que agradecen mucho que
                                formes parte de sus vidas.
                            </p>

                            <footer>
                                Con mucho cariño,
                                <strong>
                                    Alguien que agradece haberte conocido.
                                </strong>
                                <span class="palabras__firma-final">✿</span>
                            </footer>

                        </div>

                    </article>

                    <!-- AUDIOS -->
                    <article class="palabras__audios">

                        <div class="palabras__audios-encabezado">

                            <span class="palabras__numero">02</span>

                            <div>
                                <span class="palabras__subtitulo">
                                    VOCES Y RECUERDOS
                                </span>

                                <h3>Unas palabras para escuchar</h3>
                            </div>

                        </div>

                        <div class="palabras__cassette">

                            <div class="palabras__cassette-etiqueta">
                                <span>PERSONAL</span>
                                <span>01 — R</span>
                            </div>

                            <div class="palabras__cassette-centro">

                                <div class="palabras__cassette-cinta">
                                    <span>◎</span>
                                    <span>◎</span>
                                </div>

                                <div class="palabras__cassette-linea"></div>

                            </div>

                            <div class="palabras__cassette-pie">
                                <span>PLAY YOUR LITTLE MOMENT</span>
                                <span>♥</span>
                            </div>

                        </div>

                        <p class="palabras__audios-descripcion">
                            Hay cosas que preferí contarte con mi propia voz.
                            Preparé siete mensajes para ti, cada uno con algo
                            que quería compartir. Puedes escucharlos cuando quieras.
                        </p>

                        <div class="palabras__audios-nota">
                            <span>♫</span>
                            <p>
                                Una colección de pequeños mensajes,
                                preparados especialmente para ti.
                            </p>
                        </div>

                        <!-- AQUÍ SE GENERAN LOS SIETE REPRODUCTORES -->
                        <div id="audios-principales"></div>

                    </article>



                    <!-- BOTIQUÍN -->
                    <article class="palabras__botiquin">

                        <div class="palabras__botiquin-decoracion">
                            <span>✿</span>
                            <span>✧</span>
                            <span>❀</span>
                        </div>

                        <span class="palabras__numero">03</span>

                        <span class="palabras__subtitulo">
                            PARA CUALQUIER MOMENTO
                        </span>

                        <h3>Un pequeño botiquín emocional</h3>

                        <p>
                            Una colección de palabras, sonrisas,
                            recuerdos y pequeñas dosis de cariño.
                            Para los días buenos, los difíciles
                            y todos los que están en medio.
                        </p>

                        <button
                            class="palabras__boton-botiquin"
                            id="abrir-botiquin"
                            type="button"
                        >
                            Abrir mi botiquín emocional
                            <span>✿</span>
                        </button>

                    </article>

                </section>
            `
        },



        4: {
            titulo: "Nuestros recuerdos",
            descripcion: "Hay momentos que parecen pequeños mientras suceden, pero con el tiempo descubrimos lo mucho que significan."
        },

        5: {
            titulo: "Lo que viene",
            descripcion: "Todavía quedan muchas páginas por escribir, sueños por descubrir y momentos que merecen ser vividos.",

            contenido: `
                <section class="futuro">

                    <header class="futuro__encabezado">
                        <span class="futuro__etiqueta">
                            PARA TODO LO QUE TODAVÍA TE ESPERA
                        </span>

                        <div class="futuro__ornamento" aria-hidden="true">✧</div>

                        <h3>Las páginas que vienen</h3>

                        <p>
                            No sabemos qué nos espera en las páginas que vienen,
                            pero espero que encuentres en ellas motivos para sonreír,
                            sueños por cumplir y personas que hagan más bonito tu camino.
                            No tengas prisa por descubrirlo todo; todavía hay muchas
                            cosas maravillosas esperándote.
                        </p>
                    </header>

                    <article class="futuro__momento">
                        <span class="futuro__numero">01</span>

                        <div>
                            <span class="futuro__subtitulo">TODOS LOS SUEÑOS QUE TE ESPERAN</span>
                            <h3>Date la oportunidad de intentarlo</h3>

                            <p>
                                Ojalá nunca dejes de ilusionarte con las cosas que quieres
                                conseguir. Que tengas la valentía de intentar aquello que
                                te emociona, la paciencia para aprender cuando algo no
                                salga como esperabas y la confianza para recordar que eres
                                capaz de mucho más de lo que a veces imaginas.
                            </p>
                        </div>
                    </article>

                    <article class="futuro__momento">
                        <span class="futuro__numero">02</span>

                        <div>
                            <span class="futuro__subtitulo">A TU PROPIO RITMO</span>
                            <h3>No tienes que tener todas las respuestas</h3>

                            <p>
                                Puedes cambiar de opinión, descubrir nuevos caminos,
                                equivocarte y volver a intentarlo. Tu vida no es una
                                carrera y no tienes que compararla con la de nadie.
                                Lo importante es que encuentres un camino en el que
                                puedas sentirte feliz siendo tú misma.
                            </p>
                        </div>
                    </article>

                    <article class="futuro__deseos">
                        <span class="futuro__subtitulo">MIS DESEOS PARA TI</span>
                        <h3>De corazón, espero que...</h3>

                        <ul>
                            <li>Nunca te falten motivos para sonreír.</li>
                            <li>Encuentres personas que valoren tu corazón y tu manera de ser.</li>
                            <li>Puedas cumplir esos sueños que guardas con tanta ilusión.</li>
                            <li>Nunca pierdas esa espontaneidad que te hace tan especial.</li>
                            <li>Jehová te acompañe, te dé fuerzas y te ayude a encontrar tranquilidad.</li>
                            <li>Aprendas a reconocer lo valiosa que eres, incluso en los días en que te cueste hacerlo.</li>
                        </ul>
                    </article>

                    <article class="futuro__carta">
                        <span class="futuro__numero">03</span>
                        <span class="futuro__subtitulo">UNA CARTA PARA TU FUTURO</span>
                        <h3>Para las páginas que todavía no has escrito</h3>

                        <p>
                            Si algún día vuelves a leer estas palabras, espero que puedas
                            mirar atrás y sentirte orgullosa de todo lo que has aprendido
                            y superado. Quizá algunas cosas no hayan salido como imaginabas,
                            quizá hayas cambiado de sueños o descubierto otros nuevos.
                            Y está bien.
                        </p>

                        <p>
                            Solo espero que nunca pierdas esa parte de ti que se emociona
                            con las pequeñas cosas, que disfruta de una buena lectura,
                            que encuentra motivos para reír y que tiene tantas cosas
                            bonitas por compartir.
                        </p>

                        <p>
                            No tengas miedo de comenzar nuevos capítulos. Todavía tienes
                            mucho por descubrir.
                        </p>

                        <span class="futuro__firma">Con cariño, para todo lo que viene. ✿</span>
                    </article>

                </section>
            `
        },

        6: {
            titulo: "Siempre aquí",
            descripcion: "Un pequeño recordatorio de cuánto te aprecio y de que puedes contar conmigo.",

            contenido: `
                <section class="siempre">

                    <header class="siempre__encabezado">
                        <span class="siempre__etiqueta">
                            ALGO QUE QUIERO QUE NUNCA OLVIDES
                        </span>

                        <div class="siempre__ornamento" aria-hidden="true">✿</div>

                        <h3>Lo que quiero que recuerdes</h3>

                        <p>
                            Rakel, si hay algo que quisiera que te llevaras de este
                            pequeño jardín, es que nunca olvides lo importante que eres.
                            No solamente por los momentos que hemos compartido, sino
                            por la persona que eres incluso cuando nadie está mirando.
                        </p>
                    </header>

                    <article class="siempre__momento">
                        <span class="siempre__numero">01</span>
                        <span class="siempre__subtitulo">GRACIAS POR ESTAR</span>
                        <h3>Tu compañía significó mucho</h3>

                        <p>
                            Gracias por aquellos momentos en los que notaste que algo
                            no estaba bien y decidiste acercarte. Quizá para ti fueron
                            pequeños gestos, pero para mí significaron muchísimo.
                        </p>

                        <p>
                            Gracias por escucharme, por tus conversaciones, por tus
                            bromas y por esa manera tan tuya de hacer que algunos días
                            fueran un poquito más llevaderos.
                        </p>

                        <p>
                            A veces no hacen falta grandes acciones para demostrar
                            que alguien importa. Tu compañía me enseñó eso.
                        </p>
                    </article>

                    <article class="siempre__detalles">
                        <span class="siempre__numero">02</span>
                        <span class="siempre__subtitulo">COSAS QUE QUIZÁS NO TE DIGO SUFICIENTE</span>
                        <h3>Hay muchas cosas que admiro de ti</h3>

                        <div class="siempre__detalle">
                            <span aria-hidden="true">🌻</span>
                            <div>
                                <h4>Admiro tu corazón</h4>
                                <p>
                                    La manera en que te preocupas por los demás y buscas
                                    ayudar, incluso en los detalles pequeños.
                                </p>
                            </div>
                        </div>

                        <div class="siempre__detalle">
                            <span aria-hidden="true">🦋</span>
                            <div>
                                <h4>Me encanta tu espontaneidad</h4>
                                <p>
                                    Tus ocurrencias, tus bromas y esa capacidad de
                                    cambiar el ambiente.
                                </p>
                            </div>
                        </div>

                        <div class="siempre__detalle">
                            <span aria-hidden="true">🌷</span>
                            <div>
                                <h4>Valoro tu sensibilidad</h4>
                                <p>
                                    Esa parte sentimental que hace que expreses lo que
                                    sientes de una manera tan especial.
                                </p>
                            </div>
                        </div>

                        <div class="siempre__detalle">
                            <span aria-hidden="true">📖</span>
                            <div>
                                <h4>Aprecio tus pequeños detalles</h4>
                                <p>
                                    Tus cartas, tus manualidades, tus gustos y esas
                                    cosas que hacen que seas tú.
                                </p>
                            </div>
                        </div>
                    </article>

                    <article class="siempre__acompanamiento">
                        <span class="siempre__numero">03</span>
                        <span class="siempre__subtitulo">SIEMPRE PODRÁS CONTAR CONMIGO</span>
                        <h3>No tienes que encontrar las palabras perfectas</h3>

                        <p>
                            Quiero que sepas que puedes contar conmigo. No solamente
                            cuando las cosas se compliquen, sino también cuando tengas
                            algo bonito que contar, cuando quieras compartir una emoción,
                            cuando necesites una opinión o cuando simplemente quieras
                            conversar.
                        </p>

                        <p>
                            No tienes que buscar las palabras perfectas ni fingir que
                            todo está bien. Puedes ser tú misma.
                        </p>

                        <p>
                            Y aunque no siempre tenga la respuesta que necesitas,
                            siempre voy a intentar escucharte y acompañarte de la
                            mejor manera que pueda.
                        </p>
                    </article>

                    <article class="siempre__carta">
                        <span class="siempre__numero">04</span>
                        <span class="siempre__subtitulo">UNA CARTA PARA TI</span>

                        <div class="siempre__sobre">
                            <span class="siempre__sello" aria-hidden="true">✿</span>
                            <h3>Querida Rakel...</h3>
                            <p>Una última carta, escrita con mucho cariño.</p>
                        </div>

                        <div class="siempre__carta-contenido">
                            <p>Rakel:</p>

                            <p>
                                No sé si alguna vez voy a encontrar las palabras
                                suficientes para explicarte todo lo que significas
                                para mí, pero quería intentarlo una vez más.
                            </p>

                            <p>
                                Me alegra muchísimo que nuestros caminos se hayan
                                cruzado. Gracias por permitirme conocerte, por cada
                                conversación, cada risa, cada broma y cada recuerdo
                                que poco a poco fue encontrando un lugar especial
                                en mi vida.
                            </p>

                            <p>
                                Quiero que nunca olvides lo mucho que vales. Eres
                                una hermosa persona, con un corazón enorme y una
                                bondad que merece ser reconocida. No necesitas
                                cambiar quién eres para merecer cosas bonitas,
                                ni demostrar constantemente lo fuerte que puedes ser.
                            </p>

                            <p>
                                Si algún día necesitas compañía, alguien que te
                                escuche o simplemente alguien con quien compartir
                                un momento, recuerda que aquí tienes a una persona
                                que te aprecia y que desea verte bien.
                            </p>

                            <p>
                                No puedo prometerte que siempre tendré las palabras
                                correctas o que podré solucionar todo, pero sí puedo
                                decirte que, mientras esté en mis posibilidades,
                                intentaré estar presente para ti.
                            </p>

                            <p>
                                Gracias por ser parte de mi historia. Espero que
                                la vida te regale muchísimos motivos para sonreír
                                y que nunca te falten personas que te recuerden
                                lo maravillosa que eres.
                            </p>

                            <p class="siempre__carta-destacada">
                                No olvides que eres una persona muy especial
                                y que te quiero muchísimo. 💛
                            </p>

                            <footer>
                                Con mucho cariño,
                                <strong>Alguien que agradece haberte conocido.</strong>
                            </footer>
                        </div>
                    </article>

                    <article class="siempre__secreto">
                        <span class="siempre__subtitulo">UN ÚLTIMO DETALLE</span>
                        <h3>Una flor para recordar</h3>

                        <p>
                            Antes de terminar, hay algo más que quiero dejarte.
                        </p>

                        <button
                            class="siempre__flor-secreta"
                            id="revelar-secreto"
                            type="button"
                            aria-expanded="false"
                            aria-controls="mensaje-secreto"
                        >
                            <img
                                class="siempre__flor-ilustracion"
                                src="assets/images/illustrations/rapunzel/rap-02-flor-dorada.svg"
                                alt=""
                                aria-hidden="true"
                                width="120"
                                height="140"
                            >
                            <span>Descubre tu último mensaje</span>
                        </button>

                        <div
                            class="siempre__mensaje-secreto"
                            id="mensaje-secreto"
                            hidden
                        >
                            <p>
                                Si llegaste hasta aquí, quiero dejarte un último
                                recordatorio:
                            </p>

                            <p>
                                No hice este jardín para que nunca olvides nuestros
                                recuerdos, sino para que tampoco olvides lo mucho
                                que vales y que hay alguien que se alegra de tenerte
                                en su vida.
                            </p>

                            <p>
                                Cuídate mucho, Rakel. Sigue siendo tú. 🌻
                            </p>
                        </div>
                    </article>

                </section>
            `
        }

    };


    // =====================================
    // ABRIR CAPÍTULO
    // =====================================

    function abrir(id) {

        const capitulo = capitulos[id];

        if (!capitulo) return;

        cerrar();

        capituloActual = id;

        // La galería tiene su propio sistema.
        if (id === 4) {

            if (typeof Gallery !== "undefined") {
                Gallery.abrir();
            }

            return;
        }

        const jardin = document.getElementById("jardin");

        if (!jardin) return;

        const panel = document.createElement("section");

        panel.className = "capitulo-panel";
        panel.id = "capitulo-panel";

        panel.innerHTML = `
            <div class="capitulo-panel__contenido">

                <span class="capitulo-panel__numero">
                    CAPÍTULO 0${id}
                </span>

                <h2>${capitulo.titulo}</h2>

                <p class="capitulo-panel__descripcion">
                    ${capitulo.descripcion}
                </p>

                ${capitulo.contenido || ""}

                <button
                    class="capitulo-panel__cerrar"
                    type="button"
                >
                    Volver al jardín
                </button>

            </div>
        `;

        jardin.appendChild(panel);

        // Conectar los siete audios principales.
        const contenedorAudios = panel.querySelector("#audios-principales");

        if (contenedorAudios) {

            if (typeof AudioPlayer !== "undefined") {
                AudioPlayer.render(contenedorAudios);
            } else {
                console.error("No se encontró el módulo AudioPlayer.");
            }

        }

        // Botón para volver al jardín.
        panel.querySelector(
            ".capitulo-panel__cerrar"
        ).addEventListener("click", cerrar);

        // Conectar el Botiquín Emocional.
        const botonBotiquin = panel.querySelector(
            "#abrir-botiquin"
        );

        if (botonBotiquin) {

            botonBotiquin.addEventListener("click", () => {

                cerrar();

                if (typeof Botiquin !== "undefined") {
                    Botiquin.abrir();
                } else {
                    console.error(
                        "No se encontró el módulo Botiquin."
                    );
                }

            });

        }

        
        // Conectar la carta.
        const botonCarta = panel.querySelector("#abrir-carta");
        const contenidoCarta = panel.querySelector("#contenido-carta");

        if (botonCarta && contenidoCarta) {

            botonCarta.addEventListener("click", () => {

                const estaAbierta = !contenidoCarta.hidden;

                contenidoCarta.hidden = estaAbierta;

                botonCarta.setAttribute(
                    "aria-expanded",
                    String(!estaAbierta)
                );

                botonCarta.innerHTML = estaAbierta
                    ? 'Abrir mi carta <span>✉</span>'
                    : 'Cerrar mi carta <span>✉</span>';

            });

        }


        // Revelar el último mensaje del capítulo 6.
        const botonSecreto = panel.querySelector("#revelar-secreto");
        const mensajeSecreto = panel.querySelector("#mensaje-secreto");

        if (botonSecreto && mensajeSecreto) {
            botonSecreto.addEventListener("click", () => {
                const estaAbierto = !mensajeSecreto.hidden;

                mensajeSecreto.hidden = estaAbierto;
                botonSecreto.setAttribute(
                    "aria-expanded",
                    String(!estaAbierto)
                );

                botonSecreto.querySelector("span:last-child").textContent =
                    estaAbierto
                        ? "Descubre tu último mensaje"
                        : "Cerrar mi último mensaje";
            });
        }

        // Mostrar capítulo.
        panel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    // =====================================
    // CERRAR CAPÍTULO
    // =====================================

    
    function cerrar() {

        // Detener cualquier audio o video activo.
        if (typeof MediaManager !== "undefined") {
            MediaManager.detenerTodo();
        }

        // Eliminar el capítulo abierto.
        const panel = document.getElementById("capitulo-panel");

        if (panel) {
            panel.remove();
        }

        // Cerrar también la galería.
        if (typeof Gallery !== "undefined") {
            Gallery.cerrar();
        }

        capituloActual = null;

    }



    // =====================================
    // MÉTODOS DISPONIBLES
    // =====================================

    return {
        abrir,
        cerrar
    };

})();
