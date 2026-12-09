var ResultHTML = "";
var InputJSON;
var respuestas = {};
var numeroPreguntas = 0;
var correctas = 0;

document.getElementById('archivo').addEventListener('change', async (event) => {
    const archivo = event.target.files[0];
    if (!archivo) return;
    const texto = await archivo.text();
    const datosQuiz = JSON.parse(texto);
    InputJSON = datosQuiz;
    cargarPreguntas()
    document.getElementById("output").innerHTML = ResultHTML
    document.getElementById("subir-archivo").style.display = "none"
});
function cargarPreguntas() {
    const preguntasArray = Object.values(InputJSON.preguntas || {});
    ResultHTML = `<input type="text" id="nombre" placeholder="Nombre real">`;
    ResultHTML += `<h1>${InputJSON.titulo}</h1>`;
    preguntasArray.forEach((pregunta, orden) => {
        respuestas[orden + 1] = pregunta.opciones[pregunta.correcta];
        numeroPreguntas++;
        ResultHTML += `
        <div class="pregunta">
            <h2>${pregunta.titulo}</h2>
            <select id="pregunta-${orden + 1}">
                <option value="" selected>Selecciona una opción</option>
                <option value="${pregunta.opciones.A}">${pregunta.opciones.A}</option>
                <option value="${pregunta.opciones.B}">${pregunta.opciones.B}</option>
                <option value="${pregunta.opciones.C}">${pregunta.opciones.C}</option>
                <option value="${pregunta.opciones.D}">${pregunta.opciones.D}</option>
            </select>
            <p id="pregunta-${orden + 1}-retro"></p>
        </div>
        `
    });
    ResultHTML += `<button onclick="comprobar()">Comprobar y enviar</button>`
}
function comprobar() {
    const participantest = document.getElementById("nombre").value;
    if (participantest === "") {
        alert("No has puesto tu nombre")
        return
    }
    const respArray = Object.values(respuestas || {});
    respArray.forEach((respuesta, ordenR) => {
        const orden = ordenR + 1;
        const idpre = "pregunta-" + orden
        const pregunta = document.getElementById(idpre).value
        if (pregunta === respuesta) {
            document.getElementById("pregunta-" + orden + "-retro").innerHTML = "¡Bien hecho!"
            document.getElementById("pregunta-" + orden + "-retro").style.color = "green"
            correctas++;
        } else {
            document.getElementById("pregunta-" + orden + "-retro").innerHTML = "Mal"
            document.getElementById("pregunta-" + orden + "-retro").style.color = "red"
        }
    });
    justificante()
}

async function leerDatos(id) {
    const respuesta = await fetch(`https://script.google.com/macros/s/AKfycby0yE7SwHqdLhK-YMjCI_pV_w7tlwzsWI4DJTFLfULRX4ItVRrCmTxNdf4apN3UF-2tRw/exec?id=${id}`);
    const datos = await respuesta.json();
    const resultado = datos.contenido;

    return resultado;
}

async function justificante() {
    const participante = document.getElementById("nombre").value;
    if (participante === "") {
        alert("No has puesto tu nombre")
        return
    }
    document.getElementById("output").style.opacity = "0.8"
    document.getElementById("output").inert = "true"
    
    const note = (correctas / numeroPreguntas) * 10;
    emailjs.init('FzDx5a4_9Q4NsPKj0');

    const datosPersonalizados = {
        user: participante,
        nota: note,
        email: InputJSON.email
    };
    try {
        const respuesta = await emailjs.send(
        'yutencurso@gmail.com',
        'template_0alnn1p',
        datosPersonalizados
        );
        console.log('Correo enviado con éxito:', respuesta.status, respuesta.text);
        alert("Se ha enviado tu nota al creador del quiz")
        document.getElementById("output").style.opacity = "1"
        document.getElementById("output").inert = "false"
    } catch (error) {
        console.error('Error al enviar el correo:', error);
        alert("No se ha enviado la nota al creador del quiz por un error")
        document.getElementById("output").style.opacity = "1"
        document.getElementById("output").inert = "false"
    }
}

async function iniciarQuiz() {
    const params = new URLSearchParams(window.location.search);
    
    if (params.has('quiz')) {
        document.getElementById("output").innerHTML = "<h1>Se ha localizado un quiz online, espera...</h1>";
        const valor = params.get('quiz');
        const datos = await leerDatos(valor);
        if (!datos) {
        document.getElementById("output").innerHTML = "<h1>Error: No se encontró el quiz en la base de datos.</h1>";
        return;
        }
        InputJSON = datos;
        cargarPreguntas();
        document.getElementById("output").innerHTML = ResultHTML;
        document.getElementById("subir-archivo").style.display = "none";
    }
}
iniciarQuiz();