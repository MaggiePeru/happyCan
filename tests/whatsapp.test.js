import { test } from "node:test";
import assert from "node:assert/strict";
import { validarReserva, armarMensaje, enlaceWhatsApp } from "../js/whatsapp.js";

test("validarReserva pide nombre, perro y servicio", () => {
  const errores = validarReserva({ nombre: "", perro: " ", servicio: "" });
  assert.deepEqual(Object.keys(errores), ["nombre", "perro", "servicio"]);
});

test("validarReserva acepta datos completos", () => {
  assert.deepEqual(validarReserva({ nombre: "Ana", perro: "Frida", servicio: "Paseo grupal" }), {});
});

test("armarMensaje incluye los datos y omite lo opcional vacío", () => {
  const texto = armarMensaje({ nombre: " Ana ", perro: "Frida", servicio: "Paseo grupal", horario: "tarde", mensaje: "  " });
  assert.equal(texto, "Hola Happy Can, soy Ana.\nQuiero reservar: Paseo grupal para Frida.\nHorario preferido: tarde.");
});

test("enlaceWhatsApp codifica tildes, saltos de línea y signos", () => {
  const url = enlaceWhatsApp("¿Hola?\nñ & más", "51999999999");
  assert.equal(url, "https://wa.me/51999999999?text=%C2%BFHola%3F%0A%C3%B1%20%26%20m%C3%A1s");
});
