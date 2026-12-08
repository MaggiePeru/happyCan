// El formulario es una demostración: no hay servidor, así que no se envían datos.
document.getElementById("formulario").addEventListener("submit", (evento) => {
    evento.preventDefault();
    alert("¡Gracias! Este formulario es una demostración y no envía datos. Escríbenos por Whatsapp o teléfono.");
    evento.target.reset();
});
