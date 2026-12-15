# Happy Can — sitio web de paseo de perros

[![CI](https://github.com/MaggiePeru/happyCan/actions/workflows/ci.yml/badge.svg)](https://github.com/MaggiePeru/happyCan/actions/workflows/ci.yml)

Sitio web de **Happy Can – Paseos y Excursiones**, un negocio real de paseo y cuidado de perros con más de 15 años en La Molina (Lima, Perú).

**Sitio en vivo:** https://maggieperu.github.io/happyCan/

| Escritorio | Celular |
|---|---|
| ![Portada en escritorio](docs/captura-escritorio.webp) | ![Portada en celular](docs/captura-celular.webp) |

## El problema

El negocio recibe clientes por Facebook y WhatsApp, pero no tenía una página que respondiera rápido las preguntas de siempre: qué servicios hay, cuánto cuestan, en qué horario y cómo reservar. La primera versión de este repositorio era un ejercicio del curso de Alura: no se adaptaba al celular, no tenía datos de contacto y su formulario no enviaba nada.

## La solución

Una página única, pensada primero para celular, cuyo objetivo es que el dueño de un perro **reserve por WhatsApp en menos de un minuto**:

- **Formulario de reserva → WhatsApp.** Valida los datos, arma un mensaje con el nombre del cliente, el de su perro, el servicio y el horario, y abre WhatsApp listo para enviar. No necesita servidor ni base de datos.
- **Precios y horarios visibles** sin tener que preguntar.
- **Fotos reales de clientes** tomadas de la página de Facebook del negocio, para generar confianza.
- **Botón flotante de WhatsApp** siempre a mano.
- **Mosaico con 11 fotos** de perritos clientes en la portada y la galería.

## Detalles técnicos

| Área | Qué hice |
|---|---|
| HTML | Semántico (`header`, `nav`, `main`, `section`, `footer`), una sola `h1`, tabla con `th scope`, formulario con `label`, `fieldset` y `legend`. |
| CSS | Variables CSS con los colores del logo, enfoque *mobile-first* con `min-width`, `clamp()` para tipografía fluida, Grid y Flexbox, sin frameworks. |
| JavaScript | Módulos ES. La lógica (validar, armar mensaje, crear enlace) está en funciones puras en [`js/whatsapp.js`](js/whatsapp.js), separadas del DOM en [`js/main.js`](js/main.js). |
| Accesibilidad | Enlace "saltar al contenido", foco visible, menú con `aria-expanded` y cierre con Escape, errores con `aria-invalid` y `aria-describedby`, mensajes con `aria-live`, respeta `prefers-reduced-motion`, textos alternativos descriptivos. |
| SEO | Meta descripción, Open Graph (vista previa al compartir por WhatsApp), datos estructurados `LocalBusiness` (JSON-LD), favicon y página 404. |
| Rendimiento | Imágenes en WebP redimensionadas (de 2,8 MB a ~0,8 MB en total), `width`/`height` para evitar saltos, carga diferida (`loading="lazy"`) y `fetchpriority` en la foto principal. |
| Calidad | Pruebas unitarias con `node:test`, validación de HTML con `html-validate` y revisión de enlaces rotos, todo en GitHub Actions. |
| Despliegue | GitHub Pages automático al hacer push a `main`. |

## Estructura

```
├── index.html            # Página principal
├── 404.html              # Página de error
├── css/styles.css        # Estilos (mobile-first)
├── js/
│   ├── main.js           # Menú, formulario y DOM
│   └── whatsapp.js       # Lógica pura: validar y armar el mensaje
├── assets/img/           # Logo, portada y fotos de clientes (WebP)
├── tests/                # Pruebas unitarias
├── scripts/check-links.js
└── .github/workflows/    # CI y despliegue a GitHub Pages
```

## Cómo correrlo

```bash
npm install
npm start      # servidor local en http://localhost:3000
npm test       # pruebas + HTML válido + enlaces
```

## Próximos pasos

- Dominio propio (por ejemplo, `happycan.pe`).
- Sección de opiniones de clientes.
- Perfil de Google Business para aparecer en Google Maps.

## Autora

**Madeleine** — [@MaggiePeru](https://github.com/MaggiePeru)
