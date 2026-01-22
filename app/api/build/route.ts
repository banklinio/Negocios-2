import fs from "fs";
import path from "path";

export async function GET() {
  const appDir = path.join(process.cwd(), "app");
  const output = path.join(appDir, "data/catalogo.ts");

  let catalogo: any[] = [];

  function scanDir(dir: string) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        scanDir(fullPath);
      } else if (file.endsWith("page.tsx")) {
        const content = fs.readFileSync(fullPath, "utf8");

        const match = content.match(/const productos\s*=\s*(\[[\s\S]*?\]);/);
        if (match) {
          try {
            // ⚠️ Hack: eval no es lo más seguro, pero para este caso funciona
            const productos = eval(match[1]);
            catalogo = catalogo.concat(productos);
          } catch (err) {
            console.error("❌ Error leyendo", fullPath, err);
          }
        }
      }
    }
  }

  scanDir(appDir);

  fs.writeFileSync(
    output,
    `export const catalogo = ${JSON.stringify(catalogo, null, 2)};\n`
  );

  return new Response(
    JSON.stringify({
      message: "✅ Catálogo generado",
      productos: catalogo.length,
    }),
    { status: 200 }
  );
}
