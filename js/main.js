import { validarReserva, armarMensaje, enlaceWhatsApp } from "./whatsapp.js";

document.documentElement.classList.remove("no-js");

// ---------- Menú en celular ----------
const botonMenu = document.querySelector(".menu-boton");
const menu = document.getElementById("menu");

function cambiarMenu(abrir) {
  botonMenu.setAttribute("aria-expanded", String(abrir));
  botonMenu.querySelector(".visualmente-oculto").textContent = abrir ? "Cerrar menú" : "Abrir menú";
  menu.dataset.abierto = String(abrir);
}

cambiarMenu(false);
botonMenu.addEventListener("click", () => {
  cambiarMenu(botonMenu.getAttribute("aria-expanded") !== "true");
});
// Cerrar al elegir una opción o con la tecla Escape
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) cambiarMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && botonMenu.getAttribute("aria-expanded") === "true") {
    cambiarMenu(false);
    botonMenu.focus();
  }
});

// ---------- Formulario de reserva → WhatsApp ----------
const formulario = document.getElementById("formulario-reserva");
const estado = formulario.querySelector(".formulario__estado");

function mostrarErrores(errores) {
  for (const campo of ["nombre", "perro", "servicio"]) {
    const input = formulario.elements[campo];
    const mensaje = document.getElementById(`${campo}-error`);
    if (errores[campo]) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", mensaje.id);
      mensaje.textContent = errores[campo];
      mensaje.hidden = false;
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      mensaje.hidden = true;
    }
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const datos = Object.fromEntries(new FormData(formulario));
  const errores = validarReserva(datos);
  mostrarErrores(errores);

  const primerError = Object.keys(errores)[0];
  if (primerError) {
    formulario.elements[primerError].focus();
    estado.textContent = "";
    return;
  }

  window.open(enlaceWhatsApp(armarMensaje(datos)), "_blank", "noopener");
  estado.textContent = "Listo: se abrió WhatsApp con tu mensaje. Solo falta presionar Enviar.";
});

// ---------- Año actual en el pie ----------
document.querySelector("[data-anio]").textContent = new Date().getFullYear();
