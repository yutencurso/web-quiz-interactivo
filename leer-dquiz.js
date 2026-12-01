var ResultHTML = "";
var InputJSON;
var respuestas = {};
var numeroPreguntas = 0;
var correctas;
var participante;

function obtenerArchivo() {
    const input = document.getElementById('archivo');
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = function (e) {
        const contenido = e.target.result;
        const datosQuiz = JSON.parse(contenido);
        InputJSON = datosQuiz;
        cargarPreguntas()
        document.getElementById("output").innerHTML = ResultHTML
    }
}
function cargarPreguntas() {
    InputJSON.preguntas.forEach((pregunta, orden) => {
        respuestas[orden + 1] = pregunta.opciones[pregunta.correcta];
        numeroPreguntas++;
        ResultHTML += `
        <div class="pregunta">
            <h1>${pregunta.titulo}</h1>
            <select id="pregunta-${orden + 1}">
                <option value=""></option>
                <option value="${pregunta.opciones.A}">${pregunta.opciones.A}</option>
                <option value="${pregunta.opciones.B}">${pregunta.opciones.B}</option>
                <option value="${pregunta.opciones.C}">${pregunta.opciones.C}</option>
                <option value="${pregunta.opciones.D}">${pregunta.opciones.D}</option>
            </select>
            <p id="pregunta-${orden + 1}-retro"></p>
        </div>
        `
    });
    ResultHTML += `<button onclick="comprobar()">Comprobar</button>`
}
function comprobar() {
    respuestas.forEach((respuesta, ordenR) => {
        const orden = ordenR + 1;
        const pregunta = getElementById("pregunta-" + orden).innerHTML
        if (pregunta === respuesta) {
            getElementById("pregunta-" + orden + "-retro").innerHTML = "Bien hecho"
            getElementById("pregunta-" + orden + "-retro").style.color = "green"
            correctas++;
        } else {
            getElementById("pregunta-" + orden + "-retro").innerHTML = "Mal"
            getElementById("pregunta-" + orden + "-retro").style.color = "red"
        }
    });
}