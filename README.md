# Paseos Happy Can — sitio web de paseo de perros

[![CI](https://github.com/MaggiePeru/happycan/actions/workflows/ci.yml/badge.svg)](https://github.com/MaggiePeru/happycan/actions)

**Demo:** https://maggieperu.github.io/happycan/ *(disponible cuando GitHub Pages esté activado)*

Sitio web de **tres páginas** para una empresa ficticia de paseo y cuidado de perros: inicio, servicios con precios y contacto con formulario y horarios. Primer proyecto de maquetación con **HTML5 y CSS3**, hecho en el bootcamp de Alura.

> **English summary:** Three-page static website for a (fictional) dog-walking business built with semantic HTML5 and CSS3: home, services and a contact page with a form and opening hours. Includes a script that checks for broken links/images in CI and automatic GitHub Pages deployment.

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Misión, presentación, mapa de ubicación y video |
| `servicios.html` | Paseos individuales, grupales y babysitter con precios |
| `contacto.html` | Formulario, preferencias de contacto y tabla de horarios |

## Qué demuestra

- Estructura semántica (`header`, `nav`, `main`, `section`, `footer`) y formularios con `label`, validación `required`, `type="email"` y `type="tel"`.
- Maquetación con CSS (reset, listas, tablas, hover) y texto alternativo en las imágenes.
- Integración de mapa de Google y video de YouTube.
- Verificación automática de enlaces en CI y despliegue en GitHub Pages.

## Cómo verlo

Abre `index.html` en el navegador. Para revisar enlaces rotos:

```bash
npm test
```

## Nota

La empresa es un ejercicio de práctica. El formulario es una **demostración**: no hay servidor y no envía datos.

## Autora

Madeleine — [@MaggiePeru](https://github.com/MaggiePeru)
