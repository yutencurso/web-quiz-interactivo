const URL_API = "https://script.google.com/macros/s/AKfycby0yE7SwHqdLhK-YMjCI_pV_w7tlwzsWI4DJTFLfULRX4ItVRrCmTxNdf4apN3UF-2tRw/exec";

document.getElementById('archivoUp').addEventListener('change', async (event) => {
    const archivo = event.target.files[0];
    if (!archivo) return;
    const texto = await archivo.text();
    const datosQuiz = JSON.parse(texto);
    guardarDatos(datosQuiz)
});

async function guardarDatos(quizJson) {
    const id = quizJson.id
    const quizData = quizJson

    const quizOnline = {
    id: id,
    json: quizData
    };

    document.getElementById("process").innerText = "Procesando... Por favor, no cierre la web";

    const respuesta = await fetch(URL_API, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(quizOnline)
    });

    const datos = await respuesta.json();
    document.getElementById("process").innerText = "¡Listo! no olvides eliminar el link una vez usado, para evitar sobrecargar nuestros servidores."
    document.getElementById("resultado").value = `https://yutencurso.github.io/web-quiz-interactivo/basico-play.html?quiz=${id}`
}

async function eliminarDatos(id) {
    const quizOnline = {
    id: id,
    accion: "eliminar",
    };

    document.getElementById("process").innerText = "Procesando... Por favor, no cierre la web";

    const respuesta = await fetch(URL_API, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(quizOnline)
    });

    const datos = await respuesta.json();
    if (datos.error) document.getElementById("process").innerText = "Error: no se ha podido localizar ese quiz, o ya ha sido eliminado"
    document.getElementById("process").innerText = "¡Eliminado! gracias por ayudar a mantener nuestros servidores libres de quizes antiguos"
    document.getElementById("idEliminar").value = ""
}

async function leerDatos(id) {
    const respuesta = await fetch(`${URL_API}?id=${id}`);
    const datos = await respuesta.json();

    return datos;
}