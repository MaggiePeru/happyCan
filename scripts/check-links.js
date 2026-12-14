// Verifica que todos los archivos locales referenciados desde HTML y CSS existan.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const ignorar = new Set(["node_modules", ".git", "_site", "scripts", "tests"]);

function listar(carpeta) {
  return readdirSync(carpeta).flatMap((nombre) => {
    if (ignorar.has(nombre)) return [];
    const ruta = join(carpeta, nombre);
    return statSync(ruta).isDirectory() ? listar(ruta) : [ruta];
  });
}

const archivos = listar(raiz).filter((f) => /\.(html|css)$/.test(f));
let errores = 0;

for (const archivo of archivos) {
  const texto = readFileSync(archivo, "utf8");
  const patron = archivo.endsWith(".html")
    ? /(?:src|href)="([^"#?]+)"/g
    : /url\(["']?([^"')#?]+)["']?\)/g;
  for (const [, ref] of texto.matchAll(patron)) {
    if (/^(https?:|\/\/|data:|mailto:|tel:)/.test(ref) || ref === "./") continue;
    if (!existsSync(join(dirname(archivo), decodeURI(ref)))) {
      console.error(`${relative(raiz, archivo)}: no existe "${ref}"`);
      errores++;
    }
  }
}

if (errores) process.exit(1);
console.log(`OK: ${archivos.length} archivos revisados, sin enlaces rotos.`);
