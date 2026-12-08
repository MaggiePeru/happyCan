// Verifica que todos los archivos locales referenciados desde los HTML y CSS existan.
const fs = require("fs");
const path = require("path");

const raiz = path.join(__dirname, "..");
const archivos = fs.readdirSync(raiz).filter((f) => /\.(html|css)$/.test(f));
let errores = 0;

for (const archivo of archivos) {
    const texto = fs.readFileSync(path.join(raiz, archivo), "utf8");
    const patrones = archivo.endsWith(".html")
        ? [/(?:src|href)="([^"#?]+)"/g]
        : [/url\(["']?([^"')#?]+)["']?\)/g];
    for (const patron of patrones) {
        for (const [, ref] of texto.matchAll(patron)) {
            if (/^(https?:|\/\/|data:|mailto:|tel:)/.test(ref)) continue;
            const destino = path.join(raiz, decodeURI(ref));
            if (!fs.existsSync(destino)) {
                console.error(`${archivo}: no existe "${ref}"`);
                errores++;
            }
        }
    }
}

if (errores) process.exit(1);
console.log(`OK: ${archivos.length} archivos revisados, sin enlaces rotos.`);
