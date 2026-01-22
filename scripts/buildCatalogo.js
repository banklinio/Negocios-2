// Crea el archivo catalogo.ts    
const tsContent = `export const catalogo = ${JSON.stringify(catalogo, null, 2)};\n`;    
fs.writeFileSync(output, tsContent);    

console.log("✅ Catálogo generado con", catalogo.length, "productos en", output);    

// 👇 Agrega esta línea de prueba    
console.log("🚀 Script iniciado...");

