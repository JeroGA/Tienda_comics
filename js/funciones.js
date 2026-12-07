
const formularioContacto = document.getElementById("formularioContacto");

if (formularioContacto) {

    formularioContacto.addEventListener("submit", function(event) {

        event.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const respuesta = document.getElementById("respuestaContacto");

        respuesta.innerHTML = `
            <div class="alert alert-success">
                ¡Gracias, ${nombre}! Tu mensaje fue recibido correctamente.
            </div>
        `;

        formularioContacto.reset();

    });

}
