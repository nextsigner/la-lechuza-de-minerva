.pragma library
// Datos de La Lechuza de Minerva (app para Runik).
// Contenido redactado a partir de los apuntes de Historia de la Filosofía de
// "La lechuza de Minerva" (lalechuzademinerva.es), de Capilla Ramírez Estébanez
// y Enrique P. Mesa García. Licencia CC BY-NC-SA: uso no comercial, citando la
// fuente y compartiendo igual.

var fuente = {
    nombre: "La lechuza de Minerva. Sapere aude!",
    autores: "Capilla Ramírez Estébanez y Enrique P. Mesa García",
    url: "https://lalechuzademinerva.es/historia-de-la-filosofia/",
    licencia: "CC BY-NC-SA (Reconocimiento - No comercial - Compartir igual)"
}

var epocas = [
    { id: "antigua", nombre: "Filosofía antigua", periodo: "Siglos VII a.C. - V d.C.",
      texto: "Nace en las colonias griegas cuando el pensamiento pasa del mito al logos: explicar la naturaleza con razones y no con relatos de dioses. Los temas centrales son el principio de todas las cosas (arjé), el ser y el cambio, el conocimiento verdadero, la virtud y la vida en la polis." },
    { id: "medieval", nombre: "Filosofía medieval", periodo: "Siglos V - XV",
      texto: "La filosofía convive con la fe cristiana. El gran problema es la relación entre razón y fe, la existencia y naturaleza de Dios, la creación del mundo y el destino del alma. Se recupera primero a Platón (a través de San Agustín) y después a Aristóteles (Santo Tomás)." },
    { id: "moderna", nombre: "Filosofía moderna", periodo: "Siglos XV - XVIII",
      texto: "Renacimiento, revolución científica y nacimiento del Estado moderno. La pregunta principal es cómo conocemos y con qué certeza: racionalistas (confían en la razón) frente a empiristas (todo viene de la experiencia). La Ilustración defiende la autonomía de la razón, la crítica y el progreso." },
    { id: "contemporanea", nombre: "Filosofía contemporánea", periodo: "Siglos XIX - XXI",
      texto: "Tras Kant y el idealismo alemán, aparecen los grandes críticos de la modernidad (Marx, Nietzsche), el raciovitalismo de Ortega y las filosofías del lenguaje y de la comunicación (Habermas). Se discuten la sociedad industrial, la historia, la vida, los valores y la democracia." }
]

var filosofos = [
{
    id: "presocraticos", nombre: "Los presocráticos", corto: "los presocráticos", epoca: "antigua",
    fechas: "Siglos VII - V a.C.", lugar: "Jonia, Magna Grecia y Atenas",
    biografia: "Se llama presocráticos a los primeros filósofos griegos, anteriores a Sócrates. Los más conocidos son Tales, Anaximandro y Anaxímenes (Mileto), Pitágoras, Heráclito (Éfeso), Parménides (Elea), Empédocles, Anaxágoras y Demócrito. De casi todos solo conservamos fragmentos y testimonios de autores posteriores.",
    contexto: "Viven en las ricas colonias griegas, ciudades comerciales abiertas a otras culturas, con tiempo libre para pensar (ocio) y sin una religión de libro sagrado que cerrara las preguntas. Allí se produce el paso del mito al logos.",
    obras: ["Fragmentos (la mayoría con el título tradicional Sobre la naturaleza)", "Poema de Parménides"],
    problemas: {
        realidad: "Buscan el arjé, el principio único del que todo surge y al que todo vuelve: el agua (Tales), lo indefinido o ápeiron (Anaximandro), el aire (Anaxímenes), el número (Pitágoras), el fuego (Heráclito), los cuatro elementos (Empédocles) o los átomos y el vacío (Demócrito).",
        conocimiento: "Parménides separa la vía de la verdad (la razón) de la vía de la opinión (los sentidos). Heráclito, en cambio, ve el cambio como la ley misma de la realidad, guiada por un logos o razón universal."
    },
    conceptos: [
        { t: "Arjé", d: "Principio u origen de todas las cosas: aquello de lo que todo está hecho y en lo que todo se transforma." },
        { t: "Physis", d: "La naturaleza entendida como realidad que crece y se transforma por sí misma, objeto de estudio de los primeros filósofos." },
        { t: "Paso del mito al logos", d: "Cambio de explicar el mundo con relatos sobre dioses a explicarlo con argumentos racionales y causas naturales." },
        { t: "Devenir", d: "Todo fluye y cambia constantemente; la armonía nace de la lucha de contrarios (tesis de Heráclito)." },
        { t: "Ser (Parménides)", d: "Lo que es, es, y lo que no es, no es: el ser es único, eterno, inmóvil y sin cambio; el movimiento es una ilusión de los sentidos." },
        { t: "Ápeiron", d: "Lo indefinido o ilimitado, propuesto por Anaximandro como principio de todas las cosas." },
        { t: "Atomismo", d: "Teoría de Demócrito y Leucipo: la realidad está formada por partículas indivisibles (átomos) que se mueven en el vacío." }
    ],
    frase: "Nadie se baña dos veces en el mismo río. (Heráclito)",
    influencia: "Inauguran la filosofía y la ciencia occidentales. Platón intenta conciliar a Heráclito (mundo sensible cambiante) con Parménides (Ideas eternas)."
},
{
    id: "socrates", nombre: "Sócrates y los sofistas", corto: "Sócrates", epoca: "antigua",
    fechas: "Siglo V a.C. (Sócrates: 470-399 a.C.)", lugar: "Atenas",
    biografia: "Sócrates nació en Atenas, hijo de un escultor y de una partera. No escribió nada: lo conocemos por Platón y Jenofonte. Dialogaba en la plaza pública con todo el que quisiera. Fue acusado de no respetar a los dioses y de corromper a los jóvenes, y condenado a beber cicuta en el 399 a.C. Los sofistas (Protágoras, Gorgias) eran maestros que cobraban por enseñar retórica a los ciudadanos.",
    contexto: "La Atenas democrática de Pericles: siglo de oro, asamblea donde hablar bien daba poder. Después vino la derrota en la guerra del Peloponeso frente a Esparta y una gran crisis política. La filosofía gira del estudio de la naturaleza al ser humano y la sociedad.",
    obras: ["Sócrates no escribió obras", "Diálogos de Platón: Apología, Critón, Fedón", "Protágoras: Sobre la verdad (fragmentos)"],
    problemas: {
        conocimiento: "Los sofistas son relativistas y escépticos: no hay una verdad única. Sócrates busca definiciones universales (qué es la justicia, qué es la valentía) mediante el diálogo.",
        moral: "Sócrates defiende el intelectualismo moral: quien conoce el bien lo hace; el mal es fruto de la ignorancia. La virtud se puede enseñar.",
        politica: "Los sofistas distinguen la naturaleza (physis) de la ley (nomos): las leyes son convenciones humanas que pueden cambiar. Sócrates defiende obedecer las leyes de la ciudad, aun a costa de su vida."
    },
    conceptos: [
        { t: "Mayéutica", d: "Arte de ayudar a dar a luz la verdad: con preguntas, el maestro hace que el otro descubra por sí mismo lo que lleva dentro." },
        { t: "Ironía socrática", d: "Fingir no saber para que el interlocutor muestre sus ideas y descubra sus contradicciones." },
        { t: "Intelectualismo moral", d: "Identificar virtud y conocimiento: nadie obra mal a sabiendas; el malo es en realidad un ignorante." },
        { t: "Relativismo", d: "Doctrina que niega una verdad absoluta: la verdad depende de cada persona o de cada sociedad." },
        { t: "Homo mensura", d: "El hombre es la medida de todas las cosas: tesis relativista de Protágoras." },
        { t: "Nomos y physis", d: "Oposición entre la ley creada por convención humana (nomos) y lo que es por naturaleza (physis)." },
        { t: "Retórica", d: "Arte de persuadir con la palabra, enseñado por los sofistas para triunfar en la asamblea y los tribunales." }
    ],
    frase: "Solo sé que no sé nada. (Sócrates)",
    influencia: "Sócrates es el modelo de filósofo y el maestro de Platón. Su búsqueda de definiciones universales es el origen de la teoría de las Ideas."
},
{
    id: "platon", nombre: "Platón", corto: "Platón", epoca: "antigua",
    fechas: "427 - 347 a.C.", lugar: "Atenas",
    biografia: "Nació en Atenas en una familia aristocrática y quiso dedicarse a la política, pero la condena a muerte de su maestro Sócrates lo apartó de ella. Viajó por Egipto y la Magna Grecia, donde conoció a los pitagóricos. Intentó sin éxito aplicar sus ideas políticas en Siracusa. Hacia el 387 a.C. fundó en Atenas la Academia, primera gran escuela de filosofía.",
    contexto: "Época de decadencia de la democracia ateniense tras la guerra del Peloponeso, con el gobierno de los Treinta Tiranos y la muerte de Sócrates. Platón quiere encontrar verdades firmes frente al relativismo de los sofistas y un modelo de Estado justo.",
    obras: ["República", "Fedón", "Banquete", "Fedro", "Menón", "Apología de Sócrates", "Timeo", "Leyes"],
    problemas: {
        realidad: "Dualismo ontológico: el Mundo Sensible (material, múltiple, cambiante, imperfecto, copia) y el Mundo de las Ideas (inteligible, eterno, inmutable, perfecto, el verdadero ser). Las Ideas forman una jerarquía con la Idea de Bien en la cumbre. Las cosas participan de las Ideas e imitan a las Ideas. El Demiurgo modela el mundo mirando a las Ideas.",
        conocimiento: "Distingue la doxa u opinión (imaginación o eikasía y creencia o pistis) de la episteme o ciencia (razón discursiva o diánoia y pensamiento puro o nóesis). Conocer es recordar (reminiscencia). La dialéctica es el camino que asciende hasta las Ideas. Lo ilustra con el mito de la caverna y el símil de la línea.",
        serHumano: "Dualismo antropológico: el alma, inmortal y espiritual, está encerrada en el cuerpo como en una cárcel. El alma tiene tres partes: racional, irascible y concupiscible (mito del carro alado).",
        moral: "La virtud es el desarrollo del alma: sabiduría (racional), fortaleza o valor (irascible) y templanza (concupiscible). La justicia es la armonía de las tres partes, cada una cumpliendo su función.",
        politica: "En la República el Estado ideal tiene tres clases según el alma que predomina: gobernantes-filósofos (sabiduría), guardianes (valor) y productores (templanza). La mejor forma de gobierno es la aristocracia, el gobierno de los mejores, los filósofos."
    },
    conceptos: [
        { t: "Mundo de las Ideas", d: "Mundo inteligible, eterno, inmutable y perfecto, que es la verdadera realidad y modelo del mundo material." },
        { t: "Mundo sensible", d: "Mundo material y cambiante que percibimos con los sentidos; es solo copia o sombra de las Ideas." },
        { t: "Idea de Bien", d: "La Idea suprema, que da ser e inteligibilidad a las demás Ideas, como el sol da luz y vida." },
        { t: "Reminiscencia (anámnesis)", d: "Teoría según la cual conocer es recordar lo que el alma contempló en el Mundo de las Ideas antes de unirse al cuerpo." },
        { t: "Doxa", d: "Opinión: conocimiento del mundo sensible, que se divide en imaginación (eikasía) y creencia (pistis)." },
        { t: "Episteme", d: "Ciencia o conocimiento verdadero de las Ideas, que se divide en razón discursiva (diánoia) e intelección (nóesis)." },
        { t: "Dialéctica", d: "Método racional de ascenso desde lo sensible hasta la Idea de Bien; para Platón, la ciencia suprema." },
        { t: "Mito de la caverna", d: "Alegoría de unos prisioneros que solo ven sombras y del que se libera y sale a la luz: representa el paso de la ignorancia al conocimiento y la tarea del filósofo." },
        { t: "Alma tripartita", d: "División del alma en racional (cabeza), irascible (pecho) y concupiscible (vientre)." },
        { t: "Participación (méthexis)", d: "Relación por la que las cosas sensibles son lo que son porque participan de las Ideas." },
        { t: "Demiurgo", d: "Artesano divino que ordena la materia caótica tomando como modelo las Ideas (en el Timeo)." },
        { t: "Justicia (Platón)", d: "Armonía en el alma y en el Estado: que cada parte o cada clase social cumpla su propia función." }
    ],
    frase: "Que no entre aquí quien no sepa geometría. (inscripción atribuida a la Academia de Platón)",
    influencia: "Su dualismo marcó toda la filosofía occidental. San Agustín lo adapta al cristianismo; Descartes retoma el dualismo alma-cuerpo y las ideas innatas; Nietzsche lo critica como origen de la decadencia."
},
{
    id: "aristoteles", nombre: "Aristóteles", corto: "Aristóteles", epoca: "antigua",
    fechas: "384 - 322 a.C.", lugar: "Estagira (Macedonia) y Atenas",
    biografia: "Nació en Estagira; su padre era médico del rey de Macedonia. A los 17 años entró en la Academia de Platón, donde estuvo unos veinte años. Fue preceptor de Alejandro Magno. De vuelta en Atenas fundó el Liceo; sus discípulos se llamaron peripatéticos porque discutían paseando. Tras la muerte de Alejandro tuvo que huir de Atenas y murió en Calcis.",
    contexto: "Fin de la polis independiente: Macedonia (Filipo y Alejandro Magno) domina Grecia y comienza el helenismo. Aristóteles fue un gran investigador de la naturaleza: biología, física, lógica, política.",
    obras: ["Metafísica", "Física", "Ética a Nicómaco", "Política", "Acerca del alma", "Órganon (lógica)", "Poética", "Retórica"],
    problemas: {
        realidad: "Critica la teoría de las Ideas: no hay un mundo separado; la esencia está en las cosas. La realidad está formada por sustancias, compuestas de materia y forma (hilemorfismo). El cambio se explica como paso de la potencia al acto y por cuatro causas: material, formal, eficiente y final. El primer motor inmóvil, acto puro, mueve el universo como causa final.",
        conocimiento: "Todo conocimiento empieza por los sentidos: no hay ideas innatas. El entendimiento abstrae la forma universal a partir de los datos sensibles (abstracción). Grados: sensación, memoria, experiencia, técnica y ciencia.",
        serHumano: "El ser humano es una sustancia: el cuerpo es la materia y el alma es la forma. El alma es principio de vida, con funciones vegetativa, sensitiva y racional. El ser humano es un animal racional y social.",
        moral: "Ética eudemonista y teleológica: el fin último es la felicidad (eudaimonía), que consiste en desarrollar la función propia del ser humano, la razón. La virtud es un hábito que consiste en el término medio entre dos extremos. Hay virtudes éticas (de carácter) y dianoéticas (intelectuales), y la prudencia es clave.",
        politica: "El ser humano es por naturaleza un animal político (zóon politikón). La polis es natural y anterior al individuo, y existe para vivir bien. Clasifica las formas de gobierno en rectas (monarquía, aristocracia, politeia) y desviadas (tiranía, oligarquía, democracia)."
    },
    conceptos: [
        { t: "Sustancia", d: "Lo que existe por sí mismo y no en otro; el individuo concreto compuesto de materia y forma." },
        { t: "Hilemorfismo", d: "Teoría según la cual todo ser natural está compuesto de materia (hyle) y forma (morphé)." },
        { t: "Acto y potencia", d: "Potencia es la capacidad de llegar a ser algo; acto es la realización de esa capacidad. El cambio es el paso de la potencia al acto." },
        { t: "Cuatro causas", d: "Material (de qué está hecho), formal (qué es), eficiente (quién lo produce) y final (para qué existe)." },
        { t: "Primer motor inmóvil", d: "Acto puro sin materia, causa final del movimiento del universo, que mueve sin ser movido." },
        { t: "Abstracción", d: "Operación del entendimiento que separa la forma universal de los datos concretos de los sentidos." },
        { t: "Eudaimonía", d: "Felicidad entendida como fin último de la vida humana y realización plena de la propia naturaleza racional." },
        { t: "Término medio", d: "La virtud moral está entre dos vicios, uno por exceso y otro por defecto (el valor entre la cobardía y la temeridad)." },
        { t: "Prudencia (frónesis)", d: "Virtud intelectual que permite decidir con acierto lo que conviene hacer en cada situación concreta." },
        { t: "Zóon politikón", d: "Animal político: el ser humano solo se realiza plenamente viviendo en la polis." },
        { t: "Accidente", d: "Lo que existe en una sustancia y puede cambiar sin que ella deje de ser lo que es (el color, el tamaño)." }
    ],
    frase: "El hombre es por naturaleza un animal político. (Política)",
    influencia: "Su lógica y su física dominaron hasta el Renacimiento. Santo Tomás integra su filosofía con el cristianismo. Su ética de la virtud sigue viva hoy."
},
{
    id: "agustin", nombre: "San Agustín de Hipona", corto: "San Agustín", epoca: "medieval",
    fechas: "354 - 430", lugar: "Tagaste y Hipona (norte de África), Milán",
    biografia: "Nació en Tagaste, de padre pagano y madre cristiana, Santa Mónica. Estudió retórica en Cartago y vivió una juventud apasionada. Fue maniqueo y luego escéptico, hasta que en Milán, con los sermones de San Ambrosio y la lectura de los neoplatónicos, se convirtió al cristianismo (386). Fue obispo de Hipona y murió mientras los vándalos asediaban la ciudad.",
    contexto: "Decadencia del Imperio romano de Occidente (saqueo de Roma por los godos en el 410) y triunfo del cristianismo como religión oficial. Debates con herejías como el maniqueísmo y el pelagianismo.",
    obras: ["Confesiones", "La ciudad de Dios", "Sobre la Trinidad", "Contra los académicos", "Sobre el libre albedrío"],
    problemas: {
        dios: "Razón y fe colaboran: cree para entender y entiende para creer. Demuestra a Dios desde las verdades eternas que encontramos en nuestro interior: si hay verdades inmutables, debe existir una Verdad suprema que es Dios. Dios crea el mundo de la nada y en él están las ideas ejemplares (ejemplarismo); pone en la materia razones seminales.",
        conocimiento: "Contra los escépticos: si me engaño, existo (si fallor, sum). El conocimiento superior de las verdades eternas se logra por iluminación divina, mirando al interior del alma.",
        serHumano: "El ser humano es un alma racional que se sirve de un cuerpo. El alma es espiritual, inmortal y creada por Dios.",
        moral: "El mal no es una sustancia, es ausencia o privación de bien. El ser humano tiene libre albedrío, pero necesita la gracia de Dios para alcanzar el bien y la salvación. La moral es amor ordenado: amar a Dios sobre todas las cosas.",
        politica: "En La ciudad de Dios la historia es la lucha entre la ciudad terrena (amor a sí mismo hasta el desprecio de Dios) y la ciudad de Dios (amor a Dios hasta el desprecio de sí). El Estado debe someterse a la Iglesia."
    },
    conceptos: [
        { t: "Iluminación", d: "Dios ilumina la mente humana para que pueda conocer las verdades eternas, como el sol permite ver las cosas." },
        { t: "Si fallor, sum", d: "Si me engaño, existo: argumento contra el escepticismo, porque para engañarse hay que existir." },
        { t: "Creer para entender", d: "Fórmula de la colaboración entre fe y razón: la fe guía a la razón y la razón ayuda a comprender la fe." },
        { t: "Ejemplarismo", d: "Doctrina según la cual las ideas o modelos de todas las cosas están en la mente de Dios, que crea según ellas." },
        { t: "Razones seminales", d: "Gérmenes que Dios puso en la materia al crearla y que se desarrollan a lo largo del tiempo." },
        { t: "Mal como privación", d: "El mal no existe por sí mismo; es falta de un bien que debería estar." },
        { t: "Ciudad de Dios y ciudad terrena", d: "Dos sociedades enfrentadas en la historia según el tipo de amor que las mueve: a Dios o a uno mismo." },
        { t: "Gracia", d: "Ayuda gratuita de Dios sin la cual la voluntad humana, debilitada por el pecado, no puede alcanzar el bien." }
    ],
    frase: "Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti. (Confesiones)",
    influencia: "Fue la gran autoridad de la filosofía cristiana durante siglos. Su argumento contra el escepticismo anticipa el pienso, luego existo de Descartes."
},
{
    id: "tomas", nombre: "Santo Tomás de Aquino", corto: "Santo Tomás", epoca: "medieval",
    fechas: "1224/1225 - 1274", lugar: "Roccasecca (Italia), París, Nápoles",
    biografia: "Nació cerca de Aquino, en una familia noble. Contra la voluntad de su familia, que llegó a encerrarlo, ingresó en la orden de los dominicos. Fue discípulo de San Alberto Magno en París y Colonia y enseñó en la Universidad de París. Lo llamaban el buey mudo por su corpulencia y su silencio. Murió camino del Concilio de Lyon.",
    contexto: "Siglo XIII: auge de las ciudades, de las universidades y de las órdenes mendicantes (franciscanos y dominicos). Llegan a Europa las obras de Aristóteles a través de los árabes (Averroes), lo que provoca un gran debate sobre fe y razón.",
    obras: ["Suma teológica", "Suma contra gentiles", "Sobre el ente y la esencia", "Comentarios a Aristóteles"],
    problemas: {
        dios: "Fe y razón son distintas pero no se contradicen, porque ambas vienen de Dios. Hay verdades que comparten (preámbulos de la fe, como la existencia de Dios). La filosofía es auxiliar de la teología. Demuestra la existencia de Dios a posteriori, a partir de los efectos, con las cinco vías: movimiento, causa eficiente, contingencia, grados de perfección y orden del mundo.",
        realidad: "Adapta a Aristóteles: los seres creados son compuestos de esencia y existencia; solo en Dios esencia y existencia son lo mismo. También están formados por materia y forma.",
        conocimiento: "Conocemos a partir de los sentidos; el entendimiento agente abstrae la forma universal. Acepta el realismo moderado.",
        serHumano: "El alma es forma del cuerpo y forman una unidad sustancial, pero el alma racional es inmortal y creada por Dios.",
        moral: "Ética eudemonista: el fin último es la felicidad, que se alcanza plenamente en la contemplación de Dios. La ley natural es la participación de la ley eterna en la criatura racional; su primer precepto es hacer el bien y evitar el mal.",
        politica: "El ser humano es social por naturaleza. Las leyes humanas deben derivar de la ley natural; una ley injusta no es verdadera ley. El poder civil está subordinado, en lo espiritual, a la Iglesia."
    },
    conceptos: [
        { t: "Cinco vías", d: "Cinco pruebas a posteriori de la existencia de Dios: por el movimiento, la causalidad, la contingencia, los grados de perfección y el orden del mundo." },
        { t: "Esencia y existencia", d: "La esencia es lo que una cosa es; la existencia, el hecho de que sea. En las criaturas son distintas; en Dios, idénticas." },
        { t: "Preámbulos de la fe", d: "Verdades reveladas que también puede demostrar la razón, como la existencia de Dios o la inmortalidad del alma." },
        { t: "Ley eterna", d: "El plan racional de Dios que gobierna todo el universo." },
        { t: "Ley natural", d: "Participación de la ley eterna en el ser humano, conocida por la razón; su primer principio es hacer el bien y evitar el mal." },
        { t: "Ser contingente", d: "Ser que puede existir o no existir y que no tiene en sí mismo la razón de su existencia." },
        { t: "Demostración a posteriori", d: "Prueba que parte de los efectos conocidos por experiencia para llegar a su causa." },
        { t: "Teología natural", d: "Conocimiento de Dios que se alcanza con la sola razón, sin la revelación." }
    ],
    frase: "La gracia no destruye la naturaleza, sino que la perfecciona. (Suma teológica)",
    influencia: "Su síntesis entre Aristóteles y el cristianismo (tomismo) se convirtió en la filosofía oficial de la Iglesia católica."
},
{
    id: "maquiavelo", nombre: "Nicolás Maquiavelo", corto: "Maquiavelo", epoca: "moderna",
    fechas: "1469 - 1527", lugar: "Florencia",
    biografia: "Nació en Florencia. Fue secretario de la Segunda Cancillería de la República florentina y viajó como diplomático, lo que le permitió observar de cerca a gobernantes como César Borgia. Cuando los Médici volvieron al poder en 1512 fue encarcelado y torturado, y luego se retiró a su finca, donde escribió El príncipe.",
    contexto: "Renacimiento italiano. Italia estaba dividida en pequeños Estados enfrentados y era invadida por Francia y España, mientras surgían las grandes monarquías nacionales. Maquiavelo desea una Italia unida y fuerte.",
    obras: ["El príncipe", "Discursos sobre la primera década de Tito Livio", "El arte de la guerra", "La mandrágora"],
    problemas: {
        politica: "Funda la ciencia política moderna: estudia la política como es y no como debería ser (realismo político), separada de la moral y la religión. El fin del gobernante es conquistar y conservar el Estado; para ello debe usar la virtù (habilidad, energía, astucia) y aprovechar la fortuna. Debe ser zorro y león, mejor temido que amado si no puede ser ambas cosas, y nunca odiado.",
        serHumano: "Visión pesimista: los seres humanos son ingratos, volubles, simuladores y codiciosos; por eso el gobernante no puede fiarse de su bondad."
    },
    conceptos: [
        { t: "Realismo político", d: "Estudiar la política tal como es en los hechos, no como debería ser según la moral." },
        { t: "Virtù", d: "Capacidad del gobernante para actuar con energía, inteligencia y astucia según las circunstancias." },
        { t: "Fortuna", d: "El azar o las circunstancias imprevisibles, que el gobernante con virtù debe aprovechar y dominar." },
        { t: "Razón de Estado", d: "Idea de que la conservación del Estado justifica acciones que la moral común rechazaría." },
        { t: "Zorro y león", d: "El príncipe debe ser astuto como el zorro para ver las trampas y fuerte como el león para asustar a los lobos." }
    ],
    frase: "Es mucho más seguro ser temido que amado, si no se pueden tener ambas cosas. (El príncipe)",
    influencia: "Separa la política de la moral y da origen a la teoría moderna del Estado. De su nombre viene el adjetivo maquiavélico."
},
{
    id: "descartes", nombre: "René Descartes", corto: "Descartes", epoca: "moderna",
    fechas: "1596 - 1650", lugar: "La Haye (Francia), Países Bajos, Estocolmo",
    biografia: "Nació en Francia y estudió con los jesuitas en el colegio de La Flèche. Desilusionado por la falta de certeza del saber recibido, decidió leer el gran libro del mundo y se alistó como soldado. En 1619 concibió la idea de un método universal. Vivió veinte años en Holanda, buscando tranquilidad para pensar. Murió en Estocolmo, adonde fue invitado por la reina Cristina de Suecia.",
    contexto: "Revolución científica (Copérnico, Kepler, Galileo, condenado en 1633), crisis del saber escolástico, guerras de religión y escepticismo. Es el padre del racionalismo y de la filosofía moderna.",
    obras: ["Discurso del método", "Meditaciones metafísicas", "Principios de la filosofía", "Las pasiones del alma", "Reglas para la dirección del espíritu"],
    problemas: {
        conocimiento: "Busca una verdad absolutamente cierta para reconstruir el saber. Su método tiene cuatro reglas: evidencia, análisis, síntesis y enumeración. Usa la duda metódica: duda de los sentidos, de la realidad (no distinguir vigilia y sueño) y hasta de las matemáticas (genio maligno). La primera verdad indudable es pienso, luego existo (cogito). Su criterio de verdad es la claridad y distinción.",
        dios: "Encuentra en su mente la idea de un ser infinito y perfecto que no puede venir de él, ser finito: debe haberla puesto Dios (idea innata). Dios, que es bueno, no nos engaña y garantiza la existencia del mundo exterior.",
        realidad: "Tres sustancias: la sustancia infinita (Dios), la sustancia pensante (res cogitans) y la sustancia extensa (res extensa). El mundo material es extensión y funciona como una máquina (mecanicismo).",
        serHumano: "Dualismo antropológico: el ser humano es alma pensante y cuerpo extenso, unidos en la glándula pineal. Los animales son solo máquinas.",
        moral: "Propone una moral provisional mientras busca la verdad: obedecer las leyes y costumbres de su país, ser firme en las decisiones, cambiar los propios deseos antes que el orden del mundo y dedicarse a cultivar la razón."
    },
    conceptos: [
        { t: "Duda metódica", d: "Dudar de todo lo que no sea absolutamente cierto, no por escepticismo, sino como método para hallar una verdad indudable." },
        { t: "Cogito", d: "Pienso, luego existo: primera verdad indudable, porque al dudar estoy pensando y para pensar hay que existir." },
        { t: "Genio maligno", d: "Hipótesis de un ser poderoso y engañador que podría hacernos errar incluso en las matemáticas." },
        { t: "Ideas innatas", d: "Ideas que la mente posee por sí misma, sin recibirlas de la experiencia, como la idea de Dios o de pensamiento." },
        { t: "Claridad y distinción", d: "Criterio de verdad: es verdadero lo que se presenta a la mente con tanta evidencia que no se puede dudar." },
        { t: "Res cogitans", d: "Sustancia pensante: el alma o mente, cuya esencia es el pensamiento." },
        { t: "Res extensa", d: "Sustancia extensa: la materia, cuya esencia es la extensión (largo, ancho, profundo)." },
        { t: "Racionalismo", d: "Corriente que considera la razón como fuente principal del conocimiento y confía en ideas innatas y en el método deductivo." },
        { t: "Mecanicismo", d: "Concepción del mundo material como una máquina regida por el movimiento y las leyes de la física." },
        { t: "Moral provisional", d: "Reglas de conducta prácticas para vivir mientras se alcanza un saber definitivo." }
    ],
    frase: "Pienso, luego existo. (Discurso del método)",
    influencia: "Padre de la filosofía moderna y del racionalismo (Spinoza, Leibniz). Su dualismo planteó el problema de la relación mente-cuerpo, que sigue discutiéndose."
},
{
    id: "hume", nombre: "David Hume", corto: "Hume", epoca: "moderna",
    fechas: "1711 - 1776", lugar: "Edimburgo (Escocia)",
    biografia: "Nació en Edimburgo en una familia de la pequeña nobleza. Abandonó el Derecho por la filosofía. Su Tratado de la naturaleza humana pasó casi desapercibido, y él mismo dijo que nació muerto de la imprenta. Fue rechazado como profesor por su fama de escéptico y ateo. Trabajó como bibliotecario y diplomático en París, donde trató a los ilustrados, y escribió una exitosa Historia de Inglaterra.",
    contexto: "Ilustración escocesa e inglesa. Triunfo de la ciencia de Newton, que Hume quiere aplicar al estudio del ser humano. Inglaterra vive la monarquía parlamentaria tras la revolución de 1688. Es el máximo representante del empirismo, junto a Locke y Berkeley.",
    obras: ["Tratado de la naturaleza humana", "Investigación sobre el entendimiento humano", "Investigación sobre los principios de la moral", "Diálogos sobre la religión natural"],
    problemas: {
        conocimiento: "Empirismo: todo conocimiento procede de la experiencia. Los contenidos de la mente son percepciones: impresiones (vivas, directas) e ideas (copias débiles de las impresiones). Una idea sin impresión de origen carece de sentido. Distingue relaciones de ideas (matemáticas, necesarias) y cuestiones de hecho (probables). Critica la causalidad: no vemos una conexión necesaria, solo sucesión constante; la creemos por costumbre o hábito.",
        realidad: "No hay impresión de sustancia: ni del mundo exterior, ni del yo (que es un haz de percepciones), ni de Dios. Por eso no podemos afirmarlos con certeza: es un escepticismo moderado.",
        dios: "Critica las pruebas racionales de la existencia de Dios: no tenemos impresión de Dios, y el argumento causal va más allá de la experiencia.",
        moral: "Emotivismo moral: la moral no se basa en la razón, sino en el sentimiento de aprobación o desaprobación (simpatía). La razón es y debe ser esclava de las pasiones. No se puede pasar de lo que es a lo que debe ser (falacia naturalista).",
        politica: "La sociedad nace de la utilidad y de la costumbre, no de un contrato. La justicia es una virtud artificial útil para la convivencia."
    },
    conceptos: [
        { t: "Empirismo", d: "Corriente según la cual todo conocimiento procede de la experiencia sensible y no hay ideas innatas." },
        { t: "Impresiones", d: "Percepciones vivas e inmediatas que recibimos de los sentidos o de los sentimientos internos." },
        { t: "Ideas (Hume)", d: "Copias débiles de las impresiones que conservamos en la memoria o la imaginación." },
        { t: "Principio de copia", d: "Toda idea procede de una impresión; si no la encontramos, la idea no tiene contenido real." },
        { t: "Relaciones de ideas", d: "Conocimientos que dependen solo del pensamiento, como las matemáticas: necesarios pero no informan del mundo." },
        { t: "Cuestiones de hecho", d: "Conocimientos sobre la realidad que dependen de la experiencia y solo son probables." },
        { t: "Crítica de la causalidad", d: "No percibimos conexión necesaria entre causa y efecto, solo sucesión habitual; la necesidad la pone la costumbre." },
        { t: "Costumbre o hábito", d: "Tendencia de la mente a esperar que lo que ha ocurrido repetidamente vuelva a ocurrir." },
        { t: "Haz de percepciones", d: "El yo no es una sustancia, sino una sucesión de percepciones que se suceden con rapidez." },
        { t: "Emotivismo moral", d: "La moral se basa en sentimientos de aprobación o rechazo, no en la razón." },
        { t: "Falacia naturalista", d: "Error de deducir lo que debe ser a partir de lo que es." },
        { t: "Escepticismo moderado", d: "Postura que limita el conocimiento a la experiencia y desconfía de la metafísica, sin negar la vida práctica." }
    ],
    frase: "La razón es, y solo debe ser, esclava de las pasiones. (Tratado de la naturaleza humana)",
    influencia: "Kant dijo que Hume lo despertó de su sueño dogmático. Influye en el positivismo, la filosofía analítica y la ciencia empírica."
},
{
    id: "rousseau", nombre: "Jean-Jacques Rousseau", corto: "Rousseau", epoca: "moderna",
    fechas: "1712 - 1778", lugar: "Ginebra, París",
    biografia: "Nació en Ginebra; su madre murió al darle a luz. Tuvo una formación desordenada y vivió como vagabundo, criado, músico y preceptor. En París trató a los ilustrados y escribió en la Enciclopedia, aunque luego rompió con ellos. Se hizo famoso con su Discurso sobre las ciencias y las artes. Sus libros fueron condenados y tuvo que huir varias veces.",
    contexto: "Ilustración francesa y Antiguo Régimen: monarquía absoluta y sociedad estamental con grandes desigualdades. Sus ideas inspiraron la Revolución francesa (1789).",
    obras: ["Discurso sobre las ciencias y las artes", "Discurso sobre el origen de la desigualdad", "El contrato social", "Emilio o De la educación", "Confesiones"],
    problemas: {
        serHumano: "En el estado de naturaleza el ser humano es bueno, libre, feliz e independiente (mito del buen salvaje); se mueve por el amor de sí y la piedad. La sociedad lo corrompe: la propiedad privada genera desigualdad, amor propio, egoísmo y esclavitud.",
        politica: "Propone un contrato social en el que cada uno se entrega a la comunidad y se somete a la voluntad general, que busca el bien común. Así cada uno obedece a la ley que él mismo se da y sigue siendo libre. La soberanía reside en el pueblo y es inalienable e indivisible: democracia directa.",
        moral: "La conciencia y los sentimientos naturales guían el bien. La educación (Emilio) debe ser natural, respetando el desarrollo del niño y protegiéndolo de la corrupción social."
    },
    conceptos: [
        { t: "Estado de naturaleza", d: "Situación hipotética anterior a la sociedad en la que el ser humano vivía libre, igual, feliz y bueno." },
        { t: "Buen salvaje", d: "Imagen del ser humano natural como bueno e inocente, corrompido después por la sociedad." },
        { t: "Contrato social", d: "Pacto por el que los individuos forman una comunidad política sometiéndose a la voluntad general." },
        { t: "Voluntad general", d: "Voluntad del pueblo como cuerpo, orientada al bien común; distinta de la suma de voluntades particulares." },
        { t: "Soberanía popular", d: "El poder pertenece al pueblo, es inalienable e indivisible, y se expresa en las leyes." },
        { t: "Amor de sí y amor propio", d: "El amor de sí es natural y sano (cuidar de la propia vida); el amor propio es social y nace de compararse con los demás." },
        { t: "Educación natural", d: "Educación que sigue el desarrollo natural del niño y lo aleja de los vicios sociales (Emilio)." }
    ],
    frase: "El hombre ha nacido libre y por todas partes se encuentra encadenado. (El contrato social)",
    influencia: "Inspiró la Revolución francesa, la democracia moderna, la pedagogía activa y el romanticismo. Kant tenía su retrato en el despacho."
},
{
    id: "kant", nombre: "Immanuel Kant", corto: "Kant", epoca: "contemporanea",
    fechas: "1724 - 1804", lugar: "Königsberg (Prusia)",
    biografia: "Nació en Königsberg en una familia humilde y muy religiosa (pietista). Nunca salió de su región y llevó una vida tan regular que, según la anécdota, los vecinos ponían en hora sus relojes con su paseo diario. Fue profesor de la Universidad de Königsberg. A los 57 años publicó la Crítica de la razón pura, que inauguró su etapa crítica.",
    contexto: "Ilustración alemana bajo el despotismo ilustrado de Federico II de Prusia. Kant vive la Revolución francesa con entusiasmo. Quiere superar la oposición entre racionalismo (dogmatismo) y empirismo (escepticismo de Hume). Se le sitúa entre la modernidad y la contemporaneidad.",
    obras: ["Crítica de la razón pura", "Crítica de la razón práctica", "Crítica del juicio", "Fundamentación de la metafísica de las costumbres", "¿Qué es la Ilustración?", "Sobre la paz perpetua"],
    problemas: {
        conocimiento: "Idealismo trascendental: el conocimiento comienza con la experiencia, pero no todo procede de ella. Los juicios científicos son sintéticos a priori. Conocer es unir la materia (datos sensibles) con formas a priori del sujeto: espacio y tiempo (sensibilidad) y categorías (entendimiento). Es un giro copernicano: el objeto se adapta al sujeto. Solo conocemos fenómenos, no la cosa en sí (noúmeno).",
        realidad: "La metafísica (alma, mundo, Dios) no puede ser ciencia porque sus ideas no tienen intuición sensible: la razón cae en contradicciones. Esas ideas sirven solo como ideales reguladores.",
        dios: "Dios, la libertad y la inmortalidad del alma no se demuestran teóricamente, pero son postulados de la razón práctica: la moral exige suponerlos.",
        moral: "Ética formal y autónoma: lo bueno es la buena voluntad, que actúa por deber. Los imperativos pueden ser hipotéticos (condicionados a un fin) o categóricos (incondicionados). El imperativo categórico manda: obra solo según aquella máxima que puedas querer que se convierta en ley universal; y trata a la humanidad siempre como fin y nunca solo como medio.",
        politica: "La Ilustración es la salida del ser humano de su minoría de edad: atrévete a pensar por ti mismo (sapere aude). Defiende el uso público de la razón, la república y una federación de Estados para la paz perpetua."
    },
    conceptos: [
        { t: "Juicios sintéticos a priori", d: "Juicios que amplían el conocimiento y a la vez son universales y necesarios; son los propios de la ciencia." },
        { t: "Giro copernicano", d: "Cambio por el que no es el sujeto quien se adapta al objeto, sino el objeto el que se adapta a las formas del sujeto." },
        { t: "Formas a priori de la sensibilidad", d: "Espacio y tiempo: condiciones que pone el sujeto para recibir cualquier dato sensible." },
        { t: "Categorías", d: "Conceptos puros del entendimiento, como causalidad o unidad, que ordenan los fenómenos." },
        { t: "Fenómeno", d: "La realidad tal como se nos aparece, ordenada por las formas del sujeto; lo único que podemos conocer." },
        { t: "Noúmeno", d: "La cosa en sí, la realidad independiente del sujeto, que se puede pensar pero no conocer." },
        { t: "Idealismo trascendental", d: "Teoría que estudia las condiciones a priori que pone el sujeto para que el conocimiento sea posible." },
        { t: "Imperativo categórico", d: "Mandato moral incondicionado: obra de modo que tu máxima pueda ser ley universal." },
        { t: "Imperativo hipotético", d: "Mandato condicionado a un fin: si quieres esto, haz aquello." },
        { t: "Ética formal", d: "Ética que no dice qué hacer en concreto, sino la forma que debe tener toda acción moral: actuar por deber." },
        { t: "Autonomía moral", d: "La voluntad se da a sí misma la ley moral, sin depender de autoridades externas ni de deseos." },
        { t: "Postulados de la razón práctica", d: "Libertad, inmortalidad del alma y existencia de Dios: no se demuestran, pero la moral exige admitirlos." },
        { t: "Sapere aude", d: "Atrévete a servirte de tu propio entendimiento: lema de la Ilustración según Kant." }
    ],
    frase: "Dos cosas llenan el ánimo de admiración: el cielo estrellado sobre mí y la ley moral en mí. (Crítica de la razón práctica)",
    influencia: "Es una cumbre de la filosofía moderna. De él parte el idealismo alemán (Fichte, Schelling, Hegel). Su ética del deber y su idea de paz perpetua inspiran los derechos humanos y la ONU. Habermas lo reformula."
},
{
    id: "marx", nombre: "Karl Marx", corto: "Marx", epoca: "contemporanea",
    fechas: "1818 - 1883", lugar: "Tréveris (Alemania), París, Bruselas, Londres",
    biografia: "Nació en Tréveris en una familia de origen judío. Estudió Derecho y Filosofía y formó parte de los jóvenes hegelianos. Como periodista crítico fue expulsado de Alemania, Francia y Bélgica. Con su amigo Friedrich Engels escribió el Manifiesto comunista (1848). Vivió en Londres en la pobreza, ayudado por Engels, investigando la economía para escribir El capital. Participó en la Primera Internacional obrera.",
    contexto: "Revolución industrial y triunfo del capitalismo: aparece el proletariado, que trabaja en condiciones durísimas. Revoluciones de 1848 y Comuna de París (1871). Recibe la influencia de Hegel, Feuerbach, la economía inglesa y el socialismo francés.",
    obras: ["Manuscritos económico-filosóficos", "Tesis sobre Feuerbach", "La ideología alemana (con Engels)", "Manifiesto del Partido Comunista (con Engels)", "Contribución a la crítica de la economía política", "El capital"],
    problemas: {
        serHumano: "El ser humano es un ser natural, social e histórico que se realiza transformando la naturaleza mediante el trabajo. En el capitalismo el trabajo está alienado: el obrero no es dueño de lo que produce ni de su actividad, y se deshumaniza. También hay alienación religiosa, política y filosófica.",
        realidad: "Materialismo histórico: las condiciones materiales (economía) determinan la vida social. La infraestructura (fuerzas productivas y relaciones de producción) determina la superestructura (derecho, política, religión, filosofía: la ideología). La historia avanza dialécticamente por la lucha de clases.",
        politica: "La historia de toda sociedad es la historia de la lucha de clases. El capitalismo se basa en la plusvalía. El proletariado hará la revolución, instaurará una dictadura del proletariado transitoria y llegará a la sociedad comunista, sin clases, sin propiedad privada de los medios de producción y sin Estado.",
        conocimiento: "No es la conciencia la que determina la vida, sino la vida la que determina la conciencia. Los filósofos solo han interpretado el mundo; de lo que se trata es de transformarlo (praxis)."
    },
    conceptos: [
        { t: "Alienación", d: "Situación en la que el ser humano pierde su esencia y se vuelve extraño a sí mismo; sobre todo, el obrero en el trabajo asalariado." },
        { t: "Materialismo histórico", d: "Teoría según la cual la base económica de cada sociedad explica su organización y su evolución histórica." },
        { t: "Infraestructura", d: "Base económica de la sociedad: fuerzas productivas y relaciones de producción." },
        { t: "Superestructura", d: "Instituciones jurídicas y políticas y formas de conciencia (ideología) que dependen de la infraestructura." },
        { t: "Ideología", d: "Conjunto de ideas que presentan como naturales los intereses de la clase dominante y ocultan la explotación." },
        { t: "Lucha de clases", d: "Conflicto entre opresores y oprimidos (esclavos y amos, siervos y señores, proletarios y burgueses) que mueve la historia." },
        { t: "Plusvalía", d: "Valor que produce el obrero por encima de lo que se le paga en el salario y del que se apropia el capitalista." },
        { t: "Modo de producción", d: "Forma en que una sociedad produce: unión de fuerzas productivas y relaciones de producción (esclavista, feudal, capitalista)." },
        { t: "Dictadura del proletariado", d: "Fase de transición tras la revolución en la que la clase obrera toma el poder del Estado." },
        { t: "Sociedad comunista", d: "Sociedad sin clases, sin propiedad privada de los medios de producción y sin Estado: de cada cual según su capacidad, a cada cual según sus necesidades." },
        { t: "Praxis", d: "Unión de teoría y acción transformadora de la realidad." }
    ],
    frase: "Los filósofos no han hecho más que interpretar el mundo; de lo que se trata es de transformarlo. (Tesis sobre Feuerbach)",
    influencia: "Su pensamiento inspiró los movimientos obreros, los partidos socialistas y comunistas y las revoluciones del siglo XX, y también la sociología y la Escuela de Fráncfort."
},
{
    id: "nietzsche", nombre: "Friedrich Nietzsche", corto: "Nietzsche", epoca: "contemporanea",
    fechas: "1844 - 1900", lugar: "Röcken (Alemania), Basilea, Turín",
    biografia: "Nació en Röcken, hijo de un pastor protestante que murió cuando él era niño. Estudió filología clásica y con solo 24 años fue profesor en la Universidad de Basilea. Admiró a Schopenhauer y a Wagner, con quien luego rompió. Su mala salud lo obligó a dejar la cátedra y vivió errante por Suiza e Italia. En 1889 sufrió un colapso mental en Turín y pasó sus últimos años al cuidado de su madre y su hermana.",
    contexto: "Segunda mitad del siglo XIX: unificación de Alemania, auge de la ciencia, del positivismo y de la burguesía, nacionalismos. Nietzsche ve una crisis de valores en la cultura europea. Es uno de los filósofos de la sospecha, junto a Marx y Freud.",
    obras: ["El nacimiento de la tragedia", "Humano, demasiado humano", "La gaya ciencia", "Así habló Zaratustra", "Más allá del bien y del mal", "La genealogía de la moral", "El crepúsculo de los ídolos", "El Anticristo"],
    problemas: {
        realidad: "Critica la metafísica occidental desde Sócrates y Platón, que inventó un mundo verdadero (las Ideas, el cielo) y despreció este mundo, el de la vida y el devenir. La realidad es devenir, caos y voluntad de poder. Lo dionisíaco (vida, instinto) frente a lo apolíneo (orden, razón).",
        conocimiento: "Perspectivismo: no hay hechos, solo interpretaciones. Los conceptos son metáforas que olvidamos que lo son; la verdad es una ficción útil para la vida.",
        dios: "Dios ha muerto: la cultura europea ya no cree realmente en los valores cristianos que la sostenían. Esto produce nihilismo, que debe superarse creando nuevos valores.",
        moral: "Genealogía de la moral: la moral de señores afirma la vida; la moral de esclavos nace del resentimiento de los débiles y triunfa con el cristianismo, que es antinatural. Propone la transmutación de todos los valores.",
        serHumano: "El ser humano es un puente hacia el superhombre (Übermensch), que crea sus propios valores, acepta la vida con todo su dolor y quiere el eterno retorno. Las tres transformaciones del espíritu: camello, león y niño."
    },
    conceptos: [
        { t: "Muerte de Dios", d: "Constatación de que la fe en Dios y en los valores absolutos ha perdido su fuerza en la cultura occidental." },
        { t: "Nihilismo", d: "Pérdida de sentido y de valores; puede ser pasivo (desesperación) o activo (destruir para crear nuevos valores)." },
        { t: "Superhombre", d: "Nuevo tipo humano que supera el nihilismo, crea sus propios valores y afirma la vida con alegría." },
        { t: "Voluntad de poder", d: "Fuerza esencial de la vida, impulso a crecer, superarse y crear." },
        { t: "Eterno retorno", d: "Idea de querer vivir la propia vida infinitas veces, tal como es: la máxima afirmación de la vida." },
        { t: "Perspectivismo", d: "No hay una verdad absoluta: todo conocimiento es una interpretación desde una perspectiva." },
        { t: "Transmutación de los valores", d: "Invertir los valores tradicionales para poner en el centro la vida, el cuerpo y la tierra." },
        { t: "Moral de esclavos", d: "Moral del rebaño, basada en el resentimiento, la humildad y la compasión, que niega la vida." },
        { t: "Moral de señores", d: "Moral aristocrática de los fuertes, que llaman bueno a lo que afirma la vida." },
        { t: "Dionisíaco y apolíneo", d: "Lo dionisíaco es la vida, el instinto y la embriaguez; lo apolíneo es el orden, la forma y la medida." },
        { t: "Genealogía", d: "Método que estudia el origen histórico y psicológico de los valores morales para desenmascararlos." },
        { t: "Las tres transformaciones", d: "El espíritu se hace camello (carga con los deberes), león (se libera: yo quiero) y niño (crea valores nuevos)." }
    ],
    frase: "Dios ha muerto, y nosotros lo hemos matado. (La gaya ciencia)",
    influencia: "Influye en el existencialismo, el psicoanálisis, la posmodernidad (Foucault, Deleuze) y en Ortega. Su obra fue manipulada por el nazismo, en parte por su hermana."
},
{
    id: "ortega", nombre: "José Ortega y Gasset", corto: "Ortega", epoca: "contemporanea",
    fechas: "1883 - 1955", lugar: "Madrid",
    biografia: "Nació en Madrid en una familia de periodistas y políticos. Estudió con los jesuitas y en la Universidad de Madrid, y amplió estudios en Alemania (Marburgo), con los neokantianos. Fue catedrático de Metafísica en Madrid, fundó la Revista de Occidente y participó en política durante la Segunda República. Durante la Guerra Civil se exilió (Francia, Argentina, Portugal) y volvió a España en 1945.",
    contexto: "Crisis de España tras el desastre del 98, Restauración, dictadura de Primo de Rivera, Segunda República, Guerra Civil y franquismo. En Europa: guerras mundiales y sociedad de masas. Quiere europeizar España y superar tanto el racionalismo como el vitalismo.",
    obras: ["Meditaciones del Quijote", "El tema de nuestro tiempo", "España invertebrada", "La rebelión de las masas", "En torno a Galileo", "Historia como sistema", "¿Qué es filosofía?"],
    problemas: {
        realidad: "La realidad radical es la vida de cada uno: yo y mi circunstancia, en relación inseparable. Vivir es encontrarse en el mundo y tener que hacer algo con él. Supera el realismo (todo es cosa) y el idealismo (todo es pensamiento).",
        conocimiento: "Raciovitalismo: la razón no se opone a la vida, sino que es una función de la vida (razón vital). Perspectivismo: cada sujeto ve la realidad desde su punto de vista y todas las perspectivas son verdaderas y complementarias. La razón histórica comprende al ser humano por su historia.",
        serHumano: "El hombre no tiene naturaleza, sino historia. La vida es quehacer: tenemos que decidir qué hacer y elegir entre posibilidades, y así nos hacemos. Vivimos según creencias (en las que estamos) e ideas (que tenemos).",
        politica: "En La rebelión de las masas critica al hombre-masa, que no se exige nada y quiere imponer su vulgaridad. Defiende minorías ejemplares y una Europa unida."
    },
    conceptos: [
        { t: "Raciovitalismo", d: "Filosofía que une razón y vida: la razón está al servicio de la vida y es una forma de vivir." },
        { t: "Razón vital", d: "La razón entendida como función de la vida, que nos orienta en las circunstancias concretas." },
        { t: "Razón histórica", d: "Razón que comprende al ser humano a través de su historia, porque somos lo que hemos sido." },
        { t: "Yo y mi circunstancia", d: "La vida es la unión inseparable del sujeto y su mundo: si no salvo mi circunstancia, no me salvo yo." },
        { t: "Vida como realidad radical", d: "La vida de cada uno es la realidad en la que aparecen todas las demás." },
        { t: "Perspectivismo (Ortega)", d: "La realidad solo puede verse desde una perspectiva; cada punto de vista es verdadero y la suma se acerca a la verdad total." },
        { t: "Creencias e ideas", d: "Las creencias son convicciones en las que vivimos sin pensarlas; las ideas son pensamientos que construimos cuando las creencias fallan." },
        { t: "Hombre-masa", d: "Persona que no se exige nada, se siente igual a todos y quiere imponer su opinión sin fundamento." }
    ],
    frase: "Yo soy yo y mi circunstancia. (Meditaciones del Quijote)",
    influencia: "El filósofo español más influyente del siglo XX: con él se forma la Escuela de Madrid (Zubiri, Marías, María Zambrano)."
},
{
    id: "habermas", nombre: "Jürgen Habermas", corto: "Habermas", epoca: "contemporanea",
    fechas: "Nacido en 1929", lugar: "Düsseldorf, Fráncfort (Alemania)",
    biografia: "Nació en Düsseldorf y vivió de joven el final del nazismo, lo que marcó su compromiso con la democracia. Fue ayudante de Adorno en el Instituto de Investigación Social de Fráncfort y es el principal representante de la segunda generación de la Escuela de Fráncfort. Fue profesor en Heidelberg y Fráncfort y ha participado en numerosos debates públicos sobre Alemania y Europa.",
    contexto: "Alemania tras la Segunda Guerra Mundial, sociedad industrial avanzada, Estado del bienestar y crisis de legitimación. Parte de la teoría crítica y del giro lingüístico de la filosofía del siglo XX.",
    obras: ["Historia y crítica de la opinión pública", "Conocimiento e interés", "Teoría de la acción comunicativa", "Conciencia moral y acción comunicativa", "Facticidad y validez"],
    problemas: {
        conocimiento: "Hay tres intereses del conocimiento: técnico (ciencias naturales), práctico o comunicativo (ciencias humanas) y emancipatorio (teoría crítica). Critica que la razón instrumental y técnica domine toda la vida social.",
        moral: "Ética discursiva o dialógica: una norma es válida si todos los afectados pudieran aceptarla en un diálogo libre y racional (situación ideal de habla). Es una reformulación del imperativo categórico de Kant en clave de diálogo.",
        politica: "Distingue acción instrumental y acción comunicativa (orientada al entendimiento). El sistema (economía y poder) coloniza el mundo de la vida. Defiende una democracia deliberativa, con una opinión pública crítica y el patriotismo constitucional."
    },
    conceptos: [
        { t: "Acción comunicativa", d: "Acción orientada al entendimiento mutuo mediante el diálogo, no al éxito o al dominio." },
        { t: "Razón comunicativa", d: "Razón que se ejerce en el diálogo, buscando acuerdos con argumentos." },
        { t: "Ética discursiva", d: "Ética según la cual las normas válidas son las que aceptarían todos los afectados en un diálogo racional." },
        { t: "Situación ideal de habla", d: "Diálogo en el que todos pueden participar en igualdad, sin coacción y donde solo vale la fuerza del mejor argumento." },
        { t: "Pretensiones de validez", d: "Al hablar pretendemos que lo dicho es inteligible, verdadero, correcto y veraz." },
        { t: "Mundo de la vida", d: "Trasfondo de creencias, tradiciones y relaciones cotidianas compartidas en el que nos comunicamos." },
        { t: "Colonización del mundo de la vida", d: "Invasión de la vida cotidiana por la lógica del dinero y del poder." },
        { t: "Democracia deliberativa", d: "Democracia en la que las decisiones se legitiman mediante la deliberación pública y racional de los ciudadanos." },
        { t: "Patriotismo constitucional", d: "Identificación del ciudadano con los valores democráticos de la constitución, en lugar del nacionalismo." }
    ],
    frase: "En el diálogo solo debe valer la coacción sin coacciones del mejor argumento. (idea de Habermas)",
    influencia: "Uno de los grandes filósofos de la segunda mitad del siglo XX; su ética del diálogo es clave en la bioética, la política y la teoría de la democracia."
}
]

var nombresProblemas = {
    realidad: "La realidad",
    conocimiento: "El conocimiento",
    dios: "Dios",
    serHumano: "El ser humano",
    moral: "La moral",
    politica: "La sociedad y la política"
}
var ordenProblemas = ["realidad", "conocimiento", "dios", "serHumano", "moral", "politica"]

function nombreEpoca(id) {
    for (var i = 0; i < epocas.length; i++) if (epocas[i].id === id) return epocas[i].nombre
    return id
}

function porId(id) {
    for (var i = 0; i < filosofos.length; i++) if (filosofos[i].id === id) return filosofos[i]
    return null
}

// Lista de todos los conceptos con su filósofo
function todosLosConceptos() {
    var r = []
    for (var i = 0; i < filosofos.length; i++) {
        var f = filosofos[i]
        for (var j = 0; j < f.conceptos.length; j++) {
            r.push({ t: f.conceptos[j].t, d: f.conceptos[j].d, fid: f.id, fnombre: f.nombre, idx: j })
        }
    }
    r.sort(function(a, b) { return normalizar(a.t) < normalizar(b.t) ? -1 : 1 })
    return r
}

// Sin tildes ni mayúsculas, para buscar
function normalizar(s) {
    s = ("" + s).toLowerCase()
    var de = "áàäâéèëêíìïîóòöôúùüûñç"
    var a  = "aaaaeeeeiiiioooouuuunc"
    var r = ""
    for (var i = 0; i < s.length; i++) {
        var k = de.indexOf(s[i])
        r += k >= 0 ? a[k] : s[i]
    }
    return r
}

function recorte(texto, pos, largo) {
    var ini = Math.max(0, pos - 40)
    var t = texto.substring(ini, ini + largo)
    return (ini > 0 ? "…" : "") + t + (ini + largo < texto.length ? "…" : "")
}

// Busca en nombres, conceptos, biografías, contexto, obras, ideas y épocas.
function buscar(consulta) {
    var q = normalizar(consulta).trim()
    if (q.length < 2) return []
    var palabras = q.split(/\s+/)
    var res = []
    function coincide(texto) {
        var n = normalizar(texto)
        for (var k = 0; k < palabras.length; k++) if (n.indexOf(palabras[k]) < 0) return -1
        return n.indexOf(palabras[0])
    }
    for (var i = 0; i < filosofos.length; i++) {
        var f = filosofos[i]
        if (coincide(f.nombre) >= 0)
            res.push({ tipo: "Filósofo", titulo: f.nombre, texto: f.fechas + " · " + nombreEpoca(f.epoca), fid: f.id, seccion: "", peso: 0 })
        for (var j = 0; j < f.conceptos.length; j++) {
            var c = f.conceptos[j]
            if (coincide(c.t) >= 0)
                res.push({ tipo: "Concepto", titulo: c.t, texto: c.d + " (" + f.nombre + ")", fid: f.id, seccion: "concepto", peso: 1 })
            else if (coincide(c.d) >= 0)
                res.push({ tipo: "Concepto", titulo: c.t, texto: c.d + " (" + f.nombre + ")", fid: f.id, seccion: "concepto", peso: 3 })
        }
        var p = coincide(f.biografia)
        if (p >= 0) res.push({ tipo: "Biografía", titulo: f.nombre, texto: recorte(f.biografia, p, 140), fid: f.id, seccion: "biografia", peso: 2 })
        p = coincide(f.contexto)
        if (p >= 0) res.push({ tipo: "Historia y contexto", titulo: f.nombre, texto: recorte(f.contexto, p, 140), fid: f.id, seccion: "contexto", peso: 2 })
        for (var o = 0; o < f.obras.length; o++) {
            if (coincide(f.obras[o]) >= 0)
                res.push({ tipo: "Obra", titulo: f.obras[o], texto: "Obra de " + f.nombre, fid: f.id, seccion: "obras", peso: 1 })
        }
        for (var k in f.problemas) {
            p = coincide(f.problemas[k])
            if (p >= 0) res.push({ tipo: "Pensamiento", titulo: f.nombre + ": " + nombresProblemas[k], texto: recorte(f.problemas[k], p, 140), fid: f.id, seccion: k, peso: 2 })
        }
    }
    for (var e = 0; e < epocas.length; e++) {
        if (coincide(epocas[e].nombre) >= 0 || coincide(epocas[e].texto) >= 0)
            res.push({ tipo: "Época", titulo: epocas[e].nombre, texto: epocas[e].periodo, fid: "", seccion: "epoca:" + epocas[e].id, peso: 2 })
    }
    res.sort(function(a, b) { return a.peso - b.peso })
    return res
}

// ---------- Preguntas para practicar y repasar ----------

function mezclar(a) {
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1))
        var t = a[i]; a[i] = a[j]; a[j] = t
    }
    return a
}

function ocultarNombre(texto, f) {
    var t = texto
    var nombres = [f.nombre, f.corto]
    for (var i = 0; i < nombres.length; i++) t = t.split(nombres[i]).join("este autor")
    return t
}

function otrosFilosofos(f, n, mismaEpocaPrimero) {
    var otros = []
    for (var i = 0; i < filosofos.length; i++) if (filosofos[i].id !== f.id) otros.push(filosofos[i])
    mezclar(otros)
    return otros.slice(0, n)
}

// Todas las preguntas posibles. Cada una tiene una clave fija para el repaso.
function todasLasPreguntas(fid) {
    var r = []
    for (var i = 0; i < filosofos.length; i++) {
        var f = filosofos[i]
        if (fid && fid !== "" && f.id !== fid) continue
        for (var j = 0; j < f.conceptos.length; j++) {
            r.push({ clave: "cq:" + f.id + ":" + j, tipo: "concepto-autor", fid: f.id, idx: j })
            r.push({ clave: "cd:" + f.id + ":" + j, tipo: "definicion", fid: f.id, idx: j })
        }
        r.push({ clave: "ep:" + f.id, tipo: "epoca", fid: f.id })
        r.push({ clave: "fe:" + f.id, tipo: "fechas", fid: f.id })
        r.push({ clave: "fr:" + f.id, tipo: "frase", fid: f.id })
        for (var o = 0; o < Math.min(3, f.obras.length); o++)
            if (f.id !== "socrates" && f.id !== "presocraticos")
                r.push({ clave: "ob:" + f.id + ":" + o, tipo: "obra", fid: f.id, idx: o })
        for (var k in f.problemas) r.push({ clave: "pr:" + f.id + ":" + k, tipo: "problema", fid: f.id, k: k })
    }
    return r
}

function preguntaDesdeClave(clave) {
    var p = clave.split(":")
    var base = { clave: clave, fid: p[1] }
    if (p[0] === "cq") { base.tipo = "concepto-autor"; base.idx = parseInt(p[2]) }
    else if (p[0] === "cd") { base.tipo = "definicion"; base.idx = parseInt(p[2]) }
    else if (p[0] === "ep") base.tipo = "epoca"
    else if (p[0] === "fe") base.tipo = "fechas"
    else if (p[0] === "fr") base.tipo = "frase"
    else if (p[0] === "ob") { base.tipo = "obra"; base.idx = parseInt(p[2]) }
    else if (p[0] === "pr") { base.tipo = "problema"; base.k = p[2] }
    if (!porId(base.fid)) return null
    return construir(base)
}

// Arma el enunciado, las opciones y la explicación.
function construir(b) {
    var f = porId(b.fid)
    var q = { clave: b.clave, fid: f.id, enunciado: "", opciones: [], correcta: "", explicacion: "" }
    var otros = otrosFilosofos(f, 3)
    if (b.tipo === "concepto-autor") {
        var c = f.conceptos[b.idx]
        q.enunciado = "¿A qué filósofo corresponde el concepto «" + c.t + "»?"
        q.correcta = f.nombre
        q.opciones = [f.nombre, otros[0].nombre, otros[1].nombre, otros[2].nombre]
        q.explicacion = c.t + ": " + c.d
    } else if (b.tipo === "definicion") {
        var c2 = f.conceptos[b.idx]
        q.enunciado = "¿Qué concepto se define así?\n«" + ocultarNombre(c2.d, f) + "»"
        q.correcta = c2.t
        var ops = [c2.t]
        // distractores: conceptos de otros autores y, si hay, del mismo autor
        var pool = []
        for (var j = 0; j < f.conceptos.length; j++) if (j !== b.idx) pool.push(f.conceptos[j].t)
        for (var i = 0; i < otros.length; i++) pool.push(otros[i].conceptos[Math.floor(Math.random() * otros[i].conceptos.length)].t)
        mezclar(pool)
        for (var m = 0; m < pool.length && ops.length < 4; m++) if (ops.indexOf(pool[m]) < 0) ops.push(pool[m])
        q.opciones = ops
        q.explicacion = c2.t + " (" + f.nombre + "): " + c2.d
    } else if (b.tipo === "epoca") {
        q.enunciado = "¿A qué época de la filosofía pertenece " + f.nombre + "?"
        q.correcta = nombreEpoca(f.epoca)
        q.opciones = [nombreEpoca("antigua"), nombreEpoca("medieval"), nombreEpoca("moderna"), nombreEpoca("contemporanea")]
        q.explicacion = f.nombre + " (" + f.fechas + ") pertenece a la " + nombreEpoca(f.epoca).toLowerCase() + "."
    } else if (b.tipo === "fechas") {
        q.enunciado = "¿Cuándo vivió " + f.nombre + "?"
        q.correcta = f.fechas
        q.opciones = [f.fechas, otros[0].fechas, otros[1].fechas, otros[2].fechas]
        q.explicacion = f.nombre + ": " + f.fechas + ". " + f.lugar + "."
    } else if (b.tipo === "frase") {
        var fr = f.frase.replace(/\s*\([^)]*\)\s*$/, "")
        q.enunciado = "¿A quién se atribuye esta frase o idea?\n«" + fr + "»"
        q.correcta = f.nombre
        q.opciones = [f.nombre, otros[0].nombre, otros[1].nombre, otros[2].nombre]
        q.explicacion = f.frase
    } else if (b.tipo === "obra") {
        var ob = f.obras[b.idx]
        q.enunciado = "¿Quién escribió «" + ob + "»?"
        q.correcta = f.nombre
        q.opciones = [f.nombre, otros[0].nombre, otros[1].nombre, otros[2].nombre]
        q.explicacion = "Obras de " + f.nombre + ": " + f.obras.join(", ") + "."
    } else if (b.tipo === "problema") {
        var texto = f.problemas[b.k]
        var corte = texto.indexOf(". ")
        var idea = corte > 0 && corte < 230 ? texto.substring(0, corte + 1) : texto.substring(0, 230) + "…"
        q.enunciado = "Sobre " + nombresProblemas[b.k].toLowerCase() + ", ¿qué filósofo sostiene lo siguiente?\n«" + ocultarNombre(idea, f) + "»"
        q.correcta = f.nombre
        q.opciones = [f.nombre, otros[0].nombre, otros[1].nombre, otros[2].nombre]
        q.explicacion = f.nombre + ", " + nombresProblemas[b.k].toLowerCase() + ": " + texto
    }
    // quitar repetidas y mezclar
    var unicas = []
    for (var u = 0; u < q.opciones.length; u++) if (unicas.indexOf(q.opciones[u]) < 0) unicas.push(q.opciones[u])
    q.opciones = mezclar(unicas)
    return q
}

function generarTest(fid, cantidad) {
    var todas = mezclar(todasLasPreguntas(fid))
    var r = []
    for (var i = 0; i < todas.length && r.length < cantidad; i++) r.push(construir(todas[i]))
    return r
}

// Tarjetas para aprender: frente y dorso
function generarTarjetas(fid) {
    var r = []
    for (var i = 0; i < filosofos.length; i++) {
        var f = filosofos[i]
        if (fid && fid !== "" && f.id !== fid) continue
        r.push({ clave: "tf:" + f.id, frente: f.nombre, pista: "¿Quién fue? ¿Cuándo vivió?", dorso: f.fechas + " · " + nombreEpoca(f.epoca) + "\n\n" + f.biografia })
        for (var j = 0; j < f.conceptos.length; j++)
            r.push({ clave: "tc:" + f.id + ":" + j, frente: f.conceptos[j].t, pista: f.nombre, dorso: f.conceptos[j].d })
        for (var k in f.problemas)
            r.push({ clave: "tp:" + f.id + ":" + k, frente: f.nombre + "\n" + nombresProblemas[k], pista: "¿Qué piensa sobre esto?", dorso: f.problemas[k] })
    }
    return r
}

function tarjetaDesdeClave(clave) {
    var p = clave.split(":")
    var f = porId(p[1])
    if (!f) return null
    if (p[0] === "tf") return { clave: clave, frente: f.nombre, pista: "¿Quién fue? ¿Cuándo vivió?", dorso: f.fechas + " · " + nombreEpoca(f.epoca) + "\n\n" + f.biografia }
    if (p[0] === "tc") { var j = parseInt(p[2]); if (!f.conceptos[j]) return null; return { clave: clave, frente: f.conceptos[j].t, pista: f.nombre, dorso: f.conceptos[j].d } }
    if (p[0] === "tp") { if (!f.problemas[p[2]]) return null; return { clave: clave, frente: f.nombre + "\n" + nombresProblemas[p[2]], pista: "¿Qué piensa sobre esto?", dorso: f.problemas[p[2]] } }
    return null
}
