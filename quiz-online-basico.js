const URL_API = "https://script.google.com/macros/s/AKfycbww5cM4urmF6NJfqYsS85Z4offPkVrDgPZ22ZixoDV3YC0cINZ-xsb3hl8eyPnKWFemPg/exec";

async function guardarDatos() {
    const id = document.getElementById("inputId").value;

    const paquete = {
    id: id,
    json: {
        producto: "Teclado Mecánico",
        precio: 85,
        stock: true
    }
    };

    document.getElementById("resultado").innerText = "Guardando...";

    const respuesta = await fetch(URL_API, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(paquete)
    });

    const datos = await respuesta.json();
    document.getElementById("resultado").innerText = JSON.stringify(datos, null, 2);
}

async function leerDatos() {
    const id = document.getElementById("buscarId").value;
    document.getElementById("resultado").innerText = "Buscando...";

    const respuesta = await fetch(`${URL_API}?id=${id}`);
    const datos = await respuesta.json();

    document.getElementById("resultado").innerText = JSON.stringify(datos, null, 2);
}