// La Lechuza de Minerva - app de filosofía para Runik
// Datos a partir de los apuntes de "La lechuza de Minerva" (lalechuzademinerva.es),
// de Capilla Ramírez Estébanez y Enrique P. Mesa García (CC BY-NC-SA).
import QtQuick
import QtQuick.Controls
import QtCore
import "datos.js" as D

Window {
    id: app
    width: 640
    height: 960
    visible: true
    visibility: Qt.platform.os === 'android' ? Window.FullScreen : Window.AutomaticVisibility
    title: "La Lechuza de Minerva"
    color: "black"

    // Tema oscuro fijo: fondo negro, texto blanco en negrita, bordes blancos
    readonly property color cFondo: "black"
    readonly property color cTexto: "white"
    readonly property color cSuave: "#c8c8c8"
    readonly property color cAcento: "#ffd54a"   // dorado de la lechuza
    readonly property color cBien: "#4caf50"
    readonly property color cMal: "#e53935"
    property real fs: Math.max(16, Math.min(width, height) * 0.052 * cfg.zoom)

    Settings {
        id: cfg
        category: "la-lechuza-de-minerva"
        property real zoom: 1.0
        // clave -> cantidad de fallos pendientes de repasar
        property string fallos: "{}"
        // id filósofo -> {b: aciertos, m: fallos}
        property string stats: "{}"
        property int testsHechos: 0
    }

    // ---------- Utilidades ----------
    function decir(t) {
        try {
            if (typeof accesibilidad !== "undefined" && accesibilidad.decir) accesibilidad.decir(t)
        } catch (e) { console.log("TTS no disponible: " + e) }
    }
    function callar() {
        try { if (typeof accesibilidad !== "undefined" && accesibilidad.callar) accesibilidad.callar() } catch (e) {}
    }
    function leerJson(s) { try { return JSON.parse(s) } catch (e) { return {} } }
    function registrar(clave, fid, bien) {
        let f = leerJson(cfg.fallos)
        if (bien) {
            if (f[clave]) { f[clave]--; if (f[clave] <= 0) delete f[clave] }
        } else {
            f[clave] = (f[clave] || 0) + 1
        }
        cfg.fallos = JSON.stringify(f)
        if (fid) {
            let s = leerJson(cfg.stats)
            if (!s[fid]) s[fid] = { b: 0, m: 0 }
            if (bien) s[fid].b++; else s[fid].m++
            cfg.stats = JSON.stringify(s)
        }
    }
    function cantidadFallos() { return Object.keys(leerJson(cfg.fallos)).length }
    function abrirFilosofo(fid, seccion) {
        pila.push(compFilosofo, { fid: fid, seccion: seccion || "" })
    }
    function volver() {
        callar()
        if (pila.depth > 1) { pila.pop(); return true }
        return false
    }

    onClosing: function(close) {
        if (pila.depth > 1) { close.accepted = false; volver() }
    }

    // ---------- Componentes reutilizables ----------
    component Texto: Text {
        color: app.cTexto
        font.pixelSize: app.fs
        font.bold: true
        wrapMode: Text.WordWrap
        textFormat: Text.PlainText
    }

    component Boton: Rectangle {
        id: b
        property string text: ""
        property string descripcion: ""
        property color colorTexto: app.cTexto
        property color colorBorde: app.cTexto
        property real tam: app.fs
        signal click()
        width: parent ? parent.width : 100
        height: Math.max(app.fs * 2.6, et.contentHeight + app.fs * 1.2)
        radius: app.fs * 0.35
        color: ma.pressed ? "#333333" : app.cFondo
        border.width: 2
        border.color: colorBorde
        Accessible.role: Accessible.Button
        Accessible.name: text + (descripcion !== "" ? ". " + descripcion : "")
        Accessible.focusable: true
        Accessible.onPressAction: b.click()
        Text {
            id: et
            anchors.centerIn: parent
            width: parent.width - app.fs
            text: b.text
            color: b.colorTexto
            font.pixelSize: b.tam
            font.bold: true
            wrapMode: Text.WordWrap
            horizontalAlignment: Text.AlignHCenter
            Accessible.ignored: true
        }
        MouseArea { id: ma; anchors.fill: parent; onClicked: b.click() }
    }

    component Encabezado: Rectangle {
        id: enc
        property string titulo: ""
        property bool conVolver: true
        width: parent.width
        height: app.fs * 3.2
        color: app.cFondo
        Rectangle { anchors.bottom: parent.bottom; width: parent.width; height: 2; color: app.cTexto }
        Boton {
            id: bv
            visible: enc.conVolver
            text: "‹ Volver"
            width: app.fs * 5.5
            height: app.fs * 2.4
            anchors.left: parent.left
            anchors.leftMargin: app.fs * 0.3
            anchors.verticalCenter: parent.verticalCenter
            onClick: app.volver()
        }
        Text {
            anchors.left: enc.conVolver ? bv.right : parent.left
            anchors.right: parent.right
            anchors.margins: app.fs * 0.5
            anchors.verticalCenter: parent.verticalCenter
            text: enc.titulo
            color: app.cAcento
            font.pixelSize: app.fs * 1.1
            font.bold: true
            elide: Text.ElideRight
            horizontalAlignment: enc.conVolver ? Text.AlignLeft : Text.AlignHCenter
            Accessible.role: Accessible.Heading
            Accessible.name: enc.titulo
        }
    }

    // Página con encabezado y contenido desplazable
    component Pagina: Item {
        id: pag
        property string titulo: ""
        property bool conVolver: true
        default property alias contenido: col.data
        property alias flick: fl
        Encabezado { id: enc; titulo: pag.titulo; conVolver: pag.conVolver }
        Flickable {
            id: fl
            anchors.top: enc.bottom
            anchors.bottom: parent.bottom
            width: parent.width
            contentHeight: col.height + app.fs * 2
            clip: true
            boundsBehavior: Flickable.StopAtBounds
            Column {
                id: col
                x: app.fs * 0.6
                y: app.fs * 0.6
                width: fl.width - app.fs * 1.2
                spacing: app.fs * 0.6
            }
        }
    }

    // ---------- Navegación ----------
    StackView {
        id: pila
        anchors.fill: parent
        initialItem: compInicio
        focus: true
        Keys.onBackPressed: function(e) { e.accepted = app.volver() }
        Keys.onEscapePressed: function(e) { e.accepted = app.volver() }
        background: Rectangle { color: "black" }
    }

    // ---------- Inicio ----------
    Component {
        id: compInicio
        Pagina {
            titulo: "La Lechuza de Minerva"
            conVolver: false
            Texto {
                width: parent.width
                text: "Filosofía para aprender, practicar y repasar."
                color: app.cSuave
                horizontalAlignment: Text.AlignHCenter
            }
            Rectangle {
                width: parent.width
                height: app.fs * 2.8
                color: "black"
                border.width: 2
                border.color: app.cAcento
                radius: app.fs * 0.35
                TextField {
                    id: tfBuscar
                    anchors.fill: parent
                    anchors.margins: 4
                    placeholderText: "Buscar concepto, filósofo, obra…"
                    placeholderTextColor: "#9a9a9a"
                    color: "white"
                    font.pixelSize: app.fs
                    font.bold: true
                    background: Item {}
                    Accessible.name: "Buscar concepto, filósofo u obra"
                    onAccepted: if (text.trim().length > 1) pila.push(compBuscar, { consulta: text })
                }
            }
            Boton {
                text: "Buscar"
                colorBorde: app.cAcento
                onClick: pila.push(compBuscar, { consulta: tfBuscar.text })
            }
            Texto { width: parent.width; text: "CONOCER"; color: app.cAcento; font.pixelSize: app.fs * 0.85 }
            Boton { text: "Filósofos"; descripcion: "Biografía, contexto, obras y pensamiento"; onClick: pila.push(compListaFilosofos) }
            Boton { text: "Épocas e historia"; onClick: pila.push(compEpocas) }
            Boton { text: "Diccionario de conceptos"; onClick: pila.push(compConceptos) }
            Texto { width: parent.width; text: "ESTUDIAR"; color: app.cAcento; font.pixelSize: app.fs * 0.85 }
            Boton { text: "Aprender con tarjetas"; onClick: pila.push(compElegir, { modo: "tarjetas" }) }
            Boton { text: "Practicar (test)"; onClick: pila.push(compElegir, { modo: "test" }) }
            Boton {
                text: "Repasar mis errores (" + app.cantidadFallos() + ")"
                descripcion: "Preguntas y tarjetas que fallaste"
                onClick: pila.push(compRepasar)
            }
            Boton { text: "Mi progreso"; onClick: pila.push(compProgreso) }
            Texto { width: parent.width; text: "AJUSTES"; color: app.cAcento; font.pixelSize: app.fs * 0.85 }
            Row {
                width: parent.width
                spacing: app.fs * 0.5
                Boton { width: (parent.width - app.fs * 0.5) / 2; text: "Letra más chica"; onClick: cfg.zoom = Math.max(0.6, cfg.zoom - 0.1) }
                Boton { width: (parent.width - app.fs * 0.5) / 2; text: "Letra más grande"; onClick: cfg.zoom = Math.min(2.0, cfg.zoom + 0.1) }
            }
            Boton { text: "Fuente y créditos"; onClick: pila.push(compAcerca) }
        }
    }

    // ---------- Búsqueda ----------
    Component {
        id: compBuscar
        Pagina {
            id: pb
            property string consulta: ""
            property var resultados: D.buscar(consulta)
            titulo: "Buscar"
            Rectangle {
                width: parent.width
                height: app.fs * 2.8
                color: "black"
                border.width: 2
                border.color: app.cAcento
                radius: app.fs * 0.35
                TextField {
                    anchors.fill: parent
                    anchors.margins: 4
                    text: pb.consulta
                    color: "white"
                    font.pixelSize: app.fs
                    font.bold: true
                    background: Item {}
                    placeholderText: "Escribí lo que buscás…"
                    placeholderTextColor: "#9a9a9a"
                    Accessible.name: "Texto a buscar"
                    onTextChanged: pb.consulta = text
                }
            }
            Texto {
                width: parent.width
                color: app.cSuave
                text: pb.consulta.trim().length < 2 ? "Escribí al menos 2 letras."
                      : (pb.resultados.length === 0 ? "No se encontraron resultados." : pb.resultados.length + " resultados")
            }
            Repeater {
                model: pb.resultados.slice(0, 80)
                Boton {
                    text: modelData.tipo.toUpperCase() + "\n" + modelData.titulo + "\n" + modelData.texto
                    tam: app.fs * 0.85
                    onClick: {
                        if (modelData.fid !== "") app.abrirFilosofo(modelData.fid, modelData.seccion)
                        else pila.push(compEpocas)
                    }
                }
            }
        }
    }

    // ---------- Lista de filósofos ----------
    Component {
        id: compListaFilosofos
        Pagina {
            titulo: "Filósofos"
            Repeater {
                model: D.epocas
                Column {
                    width: parent.width
                    spacing: app.fs * 0.5
                    property string ep: modelData.id
                    Texto { width: parent.width; text: modelData.nombre.toUpperCase(); color: app.cAcento; topPadding: app.fs * 0.5 }
                    Repeater {
                        model: D.filosofos.filter(function(f) { return f.epoca === ep })
                        Boton {
                            text: modelData.nombre + "\n" + modelData.fechas
                            onClick: app.abrirFilosofo(modelData.id, "")
                        }
                    }
                }
            }
        }
    }

    // ---------- Ficha de un filósofo ----------
    Component {
        id: compFilosofo
        Pagina {
            id: pf
            property string fid: ""
            property string seccion: ""
            property var f: D.porId(fid)
            titulo: f ? f.nombre : ""
            function textoCompleto() {
                let t = f.nombre + ". " + f.fechas + ". " + f.lugar + ". Biografía. " + f.biografia + " Contexto histórico. " + f.contexto + " Pensamiento. "
                for (let k of D.ordenProblemas) if (f.problemas[k]) t += D.nombresProblemas[k] + ". " + f.problemas[k] + " "
                return t
            }
            function irA(item) {
                if (item) pf.flick.contentY = Math.max(0, Math.min(item.y, pf.flick.contentHeight - pf.flick.height))
            }
            Timer {
                interval: 150; running: true
                onTriggered: {
                    if (pf.seccion === "biografia") pf.irA(sBio)
                    else if (pf.seccion === "contexto") pf.irA(sCtx)
                    else if (pf.seccion === "obras") pf.irA(sObras)
                    else if (pf.seccion === "concepto") pf.irA(sConc)
                    else if (pf.seccion !== "") pf.irA(sPens)
                }
            }
            Texto { width: parent.width; text: pf.f.fechas + "\n" + pf.f.lugar + "\n" + D.nombreEpoca(pf.f.epoca); color: app.cSuave }
            Row {
                width: parent.width
                spacing: app.fs * 0.5
                Boton { width: (parent.width - app.fs * 0.5) / 2; text: "🔊 Escuchar"; descripcion: "Lee la ficha en voz alta"; onClick: app.decir(pf.textoCompleto()) }
                Boton { width: (parent.width - app.fs * 0.5) / 2; text: "■ Callar"; onClick: app.callar() }
            }
            Rectangle { width: parent.width; height: fraseT.height + app.fs; color: "#111111"; border.color: app.cAcento; border.width: 2; radius: app.fs * 0.3
                Texto { id: fraseT; x: app.fs * 0.5; y: app.fs * 0.5; width: parent.width - app.fs; text: "«" + pf.f.frase + "»"; font.italic: true; color: app.cAcento }
            }
            Texto { id: sBio; width: parent.width; text: "BIOGRAFÍA"; color: app.cAcento }
            Texto { width: parent.width; text: pf.f.biografia }
            Texto { id: sCtx; width: parent.width; text: "HISTORIA Y CONTEXTO"; color: app.cAcento }
            Texto { width: parent.width; text: pf.f.contexto }
            Texto { id: sObras; width: parent.width; text: "OBRAS PRINCIPALES"; color: app.cAcento }
            Texto { width: parent.width; text: "• " + pf.f.obras.join("\n• ") }
            Texto { id: sPens; width: parent.width; text: "PENSAMIENTO"; color: app.cAcento }
            Repeater {
                model: D.ordenProblemas.filter(function(k) { return pf.f.problemas[k] !== undefined })
                Column {
                    width: parent.width
                    spacing: app.fs * 0.3
                    Texto { width: parent.width; text: "▸ " + D.nombresProblemas[modelData]; color: pf.seccion === modelData ? app.cAcento : app.cTexto; font.underline: true }
                    Texto { width: parent.width; text: pf.f.problemas[modelData] }
                }
            }
            Texto { id: sConc; width: parent.width; text: "CONCEPTOS CLAVE"; color: app.cAcento }
            Repeater {
                model: pf.f.conceptos
                Rectangle {
                    width: parent.width
                    height: cc.height + app.fs
                    color: "black"
                    border.color: "#777777"
                    border.width: 1
                    radius: app.fs * 0.3
                    Texto { id: cc; x: app.fs * 0.5; y: app.fs * 0.5; width: parent.width - app.fs; text: modelData.t + ":\n" + modelData.d }
                }
            }
            Texto { width: parent.width; text: "INFLUENCIA"; color: app.cAcento }
            Texto { width: parent.width; text: pf.f.influencia }
            Boton { text: "Aprender con tarjetas de " + pf.f.corto; colorBorde: app.cAcento; onClick: pila.push(compTarjetas, { fid: pf.fid }) }
            Boton { text: "Test sobre " + pf.f.corto; colorBorde: app.cAcento; onClick: pila.push(compTest, { fid: pf.fid }) }
        }
    }

    // ---------- Épocas ----------
    Component {
        id: compEpocas
        Pagina {
            titulo: "Épocas e historia"
            Repeater {
                model: D.epocas
                Column {
                    width: parent.width
                    spacing: app.fs * 0.4
                    property string ep: modelData.id
                    Texto { width: parent.width; text: modelData.nombre.toUpperCase() + "\n" + modelData.periodo; color: app.cAcento; topPadding: app.fs * 0.4 }
                    Texto { width: parent.width; text: modelData.texto }
                    Repeater {
                        model: D.filosofos.filter(function(f) { return f.epoca === ep })
                        Boton { text: modelData.nombre + " (" + modelData.fechas + ")"; tam: app.fs * 0.9; onClick: app.abrirFilosofo(modelData.id, "contexto") }
                    }
                }
            }
        }
    }

    // ---------- Diccionario de conceptos ----------
    Component {
        id: compConceptos
        Pagina {
            id: pc
            property var todos: D.todosLosConceptos()
            property string filtro: ""
            property var lista: filtro.trim() === "" ? todos : todos.filter(function(c) {
                let q = D.normalizar(filtro)
                return D.normalizar(c.t).indexOf(q) >= 0 || D.normalizar(c.d).indexOf(q) >= 0 || D.normalizar(c.fnombre).indexOf(q) >= 0
            })
            titulo: "Conceptos (" + lista.length + ")"
            Rectangle {
                width: parent.width; height: app.fs * 2.8; color: "black"; border.width: 2; border.color: app.cAcento; radius: app.fs * 0.35
                TextField {
                    anchors.fill: parent; anchors.margins: 4
                    color: "white"; font.pixelSize: app.fs; font.bold: true; background: Item {}
                    placeholderText: "Filtrar conceptos…"; placeholderTextColor: "#9a9a9a"
                    Accessible.name: "Filtrar conceptos"
                    onTextChanged: pc.filtro = text
                }
            }
            Repeater {
                model: pc.lista
                Rectangle {
                    width: parent.width
                    height: tc.height + app.fs
                    color: mac.pressed ? "#222222" : "black"
                    border.color: "#777777"; border.width: 1; radius: app.fs * 0.3
                    Accessible.role: Accessible.Button
                    Accessible.name: modelData.t + ". " + modelData.d + ". " + modelData.fnombre
                    Accessible.onPressAction: app.abrirFilosofo(modelData.fid, "concepto")
                    Column {
                        id: tc; x: app.fs * 0.5; y: app.fs * 0.5; width: parent.width - app.fs; spacing: 2
                        Texto { width: parent.width; text: modelData.t; color: app.cAcento }
                        Texto { width: parent.width; text: modelData.d; font.pixelSize: app.fs * 0.9 }
                        Texto { width: parent.width; text: "— " + modelData.fnombre; color: app.cSuave; font.pixelSize: app.fs * 0.8 }
                    }
                    MouseArea { id: mac; anchors.fill: parent; onClicked: app.abrirFilosofo(modelData.fid, "concepto") }
                }
            }
        }
    }

    // ---------- Elegir tema para tarjetas o test ----------
    Component {
        id: compElegir
        Pagina {
            id: pe
            property string modo: "test"
            titulo: modo === "test" ? "Practicar: elegí el tema" : "Tarjetas: elegí el tema"
            Boton {
                text: "Todos los filósofos"
                colorBorde: app.cAcento
                onClick: pila.push(pe.modo === "test" ? compTest : compTarjetas, { fid: "" })
            }
            Repeater {
                model: D.filosofos
                Boton {
                    text: modelData.nombre
                    onClick: pila.push(pe.modo === "test" ? compTest : compTarjetas, { fid: modelData.id })
                }
            }
        }
    }

    // ---------- Tarjetas (aprender) ----------
    Component {
        id: compTarjetas
        Item {
            id: pt
            property string fid: ""
            property var claves: []      // si viene de Repasar
            property var mazo: []
            property int i: 0
            property bool volteada: false
            property int sabidas: 0
            property var actual: mazo.length > 0 && i < mazo.length ? mazo[i] : null
            Component.onCompleted: {
                if (claves.length > 0) {
                    let m = []
                    for (let c of claves) { let t = D.tarjetaDesdeClave(c); if (t) m.push(t) }
                    mazo = D.mezclar(m)
                } else {
                    mazo = D.mezclar(D.generarTarjetas(fid))
                }
            }
            function responder(sabia) {
                if (!actual) return
                app.registrar(actual.clave, actual.clave.split(":")[1], sabia)
                if (sabia) sabidas++
                volteada = false
                i++
                flc.contentY = 0
            }
            Encabezado { id: et; titulo: "Tarjetas " + Math.min(pt.i + 1, pt.mazo.length) + " / " + pt.mazo.length }
            Rectangle {
                id: carta
                visible: pt.actual !== null
                anchors.top: et.bottom
                anchors.bottom: filaBotones.top
                anchors.left: parent.left
                anchors.right: parent.right
                anchors.margins: app.fs * 0.6
                color: "black"
                border.width: 3
                border.color: pt.volteada ? app.cAcento : app.cTexto
                radius: app.fs * 0.5
                Accessible.role: Accessible.Button
                Accessible.name: pt.actual ? (pt.volteada ? pt.actual.dorso : pt.actual.frente + ". " + pt.actual.pista + ". Doble toque para dar vuelta.") : ""
                Accessible.onPressAction: pt.volteada = !pt.volteada
                Flickable {
                    id: flc
                    anchors.fill: parent
                    anchors.margins: app.fs * 0.6
                    contentHeight: Math.max(height, ct.height)
                    clip: true
                    Column {
                        id: ct
                        width: flc.width
                        spacing: app.fs * 0.6
                        y: height < flc.height ? (flc.height - height) / 2 : 0
                        Texto {
                            width: parent.width
                            horizontalAlignment: Text.AlignHCenter
                            text: pt.actual ? pt.actual.frente : ""
                            font.pixelSize: pt.volteada ? app.fs : app.fs * 1.4
                            color: pt.volteada ? app.cAcento : app.cTexto
                        }
                        Texto {
                            width: parent.width
                            horizontalAlignment: pt.volteada ? Text.AlignLeft : Text.AlignHCenter
                            text: pt.actual ? (pt.volteada ? pt.actual.dorso : pt.actual.pista + "\n\n(Tocá para ver la respuesta)") : ""
                            color: pt.volteada ? app.cTexto : app.cSuave
                        }
                    }
                    MouseArea { width: flc.width; height: flc.contentHeight; onClicked: pt.volteada = !pt.volteada }
                }
            }
            Column {
                visible: pt.actual === null && pt.mazo.length > 0
                anchors.centerIn: parent
                width: parent.width - app.fs * 2
                spacing: app.fs
                Texto { width: parent.width; horizontalAlignment: Text.AlignHCenter; text: "¡Terminaste!\nSabías " + pt.sabidas + " de " + pt.mazo.length + " tarjetas." }
                Boton { text: "Otra vuelta"; onClick: { pt.mazo = D.mezclar(pt.mazo.slice()); pt.i = 0; pt.sabidas = 0 } }
                Boton { text: "Volver"; onClick: app.volver() }
            }
            Texto {
                visible: pt.mazo.length === 0
                anchors.centerIn: parent
                width: parent.width - app.fs * 2
                horizontalAlignment: Text.AlignHCenter
                text: "No hay tarjetas para repasar."
            }
            Row {
                id: filaBotones
                visible: pt.actual !== null
                anchors.bottom: parent.bottom
                anchors.left: parent.left
                anchors.right: parent.right
                anchors.margins: app.fs * 0.6
                height: visible ? app.fs * 3 : 0
                spacing: app.fs * 0.5
                Boton { width: (parent.width - app.fs * 0.5) / 2; height: parent.height; text: "✗ No lo sabía"; colorBorde: app.cMal; onClick: pt.responder(false) }
                Boton { width: (parent.width - app.fs * 0.5) / 2; height: parent.height; text: "✓ Lo sabía"; colorBorde: app.cBien; onClick: pt.responder(true) }
            }
        }
    }

    // ---------- Test (practicar) ----------
    Component {
        id: compTest
        Pagina {
            id: pq
            property string fid: ""
            property var claves: []       // si viene de Repasar
            property var preguntas: []
            property int i: 0
            property string elegida: ""
            property int aciertos: 0
            property var q: i < preguntas.length ? preguntas[i] : null
            titulo: q ? "Pregunta " + (i + 1) + " / " + preguntas.length : "Resultado"
            Component.onCompleted: {
                if (claves.length > 0) {
                    let r = []
                    for (let c of D.mezclar(claves.slice()).slice(0, 15)) { let p = D.preguntaDesdeClave(c); if (p) r.push(p) }
                    preguntas = r
                } else {
                    preguntas = D.generarTest(fid, 10)
                }
                if (q) app.decir(q.enunciado)
            }
            function elegir(op) {
                if (elegida !== "" || !q) return
                elegida = op
                let bien = op === q.correcta
                if (bien) aciertos++
                app.registrar(q.clave, q.fid, bien)
                app.decir((bien ? "Correcto. " : "Incorrecto. La respuesta es " + q.correcta + ". ") + q.explicacion)
            }
            function siguiente() {
                elegida = ""
                i++
                pq.flick.contentY = 0
                if (q) app.decir(q.enunciado)
                else { cfg.testsHechos++; app.decir("Terminaste. Acertaste " + aciertos + " de " + preguntas.length) }
            }
            Texto { visible: pq.q !== null; width: parent.width; text: pq.q ? pq.q.enunciado : ""; font.pixelSize: app.fs * 1.1 }
            Repeater {
                model: pq.q ? pq.q.opciones : []
                Boton {
                    text: modelData
                    colorBorde: pq.elegida === "" ? app.cTexto
                              : (modelData === pq.q.correcta ? app.cBien : (modelData === pq.elegida ? app.cMal : "#555555"))
                    colorTexto: pq.elegida !== "" && modelData === pq.q.correcta ? app.cBien
                              : (pq.elegida === modelData ? app.cMal : app.cTexto)
                    border.width: pq.elegida !== "" && (modelData === pq.q.correcta || modelData === pq.elegida) ? 4 : 2
                    onClick: pq.elegir(modelData)
                }
            }
            Texto {
                visible: pq.q !== null && pq.elegida !== ""
                width: parent.width
                text: pq.q ? ((pq.elegida === pq.q.correcta ? "✓ ¡Correcto!" : "✗ Incorrecto. Era: " + pq.q.correcta) + "\n\n" + pq.q.explicacion) : ""
                color: pq.q && pq.elegida === pq.q.correcta ? app.cBien : app.cTexto
            }
            Boton {
                visible: pq.q !== null && pq.elegida !== ""
                text: "Siguiente ›"
                colorBorde: app.cAcento
                onClick: pq.siguiente()
            }
            Boton {
                visible: pq.q !== null && pq.elegida !== "" && pq.q.fid !== ""
                text: "Ver ficha del filósofo"
                tam: app.fs * 0.85
                onClick: app.abrirFilosofo(pq.q.fid, "")
            }
            Texto {
                visible: pq.q === null
                width: parent.width
                horizontalAlignment: Text.AlignHCenter
                font.pixelSize: app.fs * 1.3
                text: pq.preguntas.length === 0 ? "No hay preguntas para repasar."
                      : "Acertaste " + pq.aciertos + " de " + pq.preguntas.length + "\n"
                        + (pq.aciertos === pq.preguntas.length ? "¡Excelente!" : (pq.aciertos >= pq.preguntas.length * 0.6 ? "¡Bien! Seguí así." : "Repasá los errores y volvé a intentar."))
            }
            Boton {
                visible: pq.q === null && pq.claves.length === 0
                text: "Otro test"
                colorBorde: app.cAcento
                onClick: { pq.preguntas = D.generarTest(pq.fid, 10); pq.i = 0; pq.aciertos = 0; pq.elegida = ""; if (pq.q) app.decir(pq.q.enunciado) }
            }
            Boton { visible: pq.q === null; text: "Volver"; onClick: app.volver() }
        }
    }

    // ---------- Repasar ----------
    Component {
        id: compRepasar
        Pagina {
            id: pr
            property var fallos: app.leerJson(cfg.fallos)
            property var clavesPreguntas: Object.keys(fallos).filter(function(k) { return k.indexOf("t") !== 0 })
            property var clavesTarjetas: Object.keys(fallos).filter(function(k) { return k.indexOf("t") === 0 })
            titulo: "Repasar"
            StackView.onActivated: fallos = app.leerJson(cfg.fallos)
            Texto {
                width: parent.width
                text: "Acá vuelven las preguntas que fallaste y las tarjetas que no sabías. Cuando las respondas bien, salen de la lista."
                color: app.cSuave
            }
            Boton {
                text: "Test de mis errores (" + pr.clavesPreguntas.length + ")"
                colorBorde: app.cAcento
                onClick: pila.push(compTest, { claves: pr.clavesPreguntas })
            }
            Boton {
                text: "Tarjetas que no sabía (" + pr.clavesTarjetas.length + ")"
                colorBorde: app.cAcento
                onClick: pila.push(compTarjetas, { claves: pr.clavesTarjetas })
            }
            Texto { width: parent.width; text: "REPASO RÁPIDO POR AUTOR"; color: app.cAcento }
            Texto { width: parent.width; text: "Elegí un filósofo para releer su ficha y hacer un test corto."; color: app.cSuave; font.pixelSize: app.fs * 0.85 }
            Repeater {
                model: D.filosofos
                Boton { text: modelData.nombre; tam: app.fs * 0.9; onClick: app.abrirFilosofo(modelData.id, "") }
            }
            Boton {
                text: "Borrar lista de errores"
                colorBorde: app.cMal
                onClick: { cfg.fallos = "{}"; pr.fallos = {} }
            }
        }
    }

    // ---------- Progreso ----------
    Component {
        id: compProgreso
        Pagina {
            id: pp
            property var st: app.leerJson(cfg.stats)
            titulo: "Mi progreso"
            Texto { width: parent.width; text: "Tests terminados: " + cfg.testsHechos + "\nPendientes de repaso: " + app.cantidadFallos() }
            Repeater {
                model: D.filosofos
                Column {
                    width: parent.width
                    spacing: 4
                    property var s: pp.st[modelData.id] || { b: 0, m: 0 }
                    property int total: s.b + s.m
                    property real pct: total > 0 ? s.b / total : 0
                    Texto { width: parent.width; text: modelData.nombre + ": " + (total > 0 ? Math.round(pct * 100) + "% (" + s.b + " de " + total + ")" : "sin practicar"); font.pixelSize: app.fs * 0.9 }
                    Rectangle {
                        width: parent.width; height: app.fs * 0.7; color: "black"; border.color: "white"; border.width: 1
                        Rectangle { width: (parent.width - 2) * pct; height: parent.height - 2; x: 1; y: 1; color: pct >= 0.6 ? app.cBien : app.cAcento }
                    }
                }
            }
            Boton { text: "Reiniciar progreso"; colorBorde: app.cMal; onClick: { cfg.stats = "{}"; cfg.testsHechos = 0; pp.st = {} } }
        }
    }

    // ---------- Acerca ----------
    Component {
        id: compAcerca
        Pagina {
            titulo: "Fuente y créditos"
            Texto {
                width: parent.width
                text: "Los contenidos de esta app están redactados a partir de los apuntes de Historia de la Filosofía de la web:\n\n"
                      + D.fuente.nombre + "\n" + D.fuente.autores + "\n\n"
                      + "Licencia de la fuente: " + D.fuente.licencia + ". Esta app es gratuita y sin fines comerciales."
            }
            Boton { text: "Abrir lalechuzademinerva.es"; colorBorde: app.cAcento; onClick: Qt.openUrlExternally(D.fuente.url) }
            Texto { width: parent.width; text: "¿POR QUÉ «LA LECHUZA DE MINERVA»?"; color: app.cAcento }
            Texto {
                width: parent.width
                text: "Minerva (Atenea para los griegos) es la diosa de la sabiduría y su ave es la lechuza, que ve en la oscuridad. Hegel escribió en el prólogo de su Filosofía del derecho (1820) que la lechuza de Minerva levanta el vuelo al caer el crepúsculo: la filosofía llega a comprender una época cuando esa época ya se ha consumado."
            }
            Texto { width: parent.width; text: "Hecha para Runik."; color: app.cSuave }
        }
    }
}
