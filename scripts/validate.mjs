import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const required = [
  'id="files"', 'id="format"', 'id="convertAll"', 'id="code"',
  'function vectorize(image)', 'function zipStore(files)',
  'id="saveProject"', 'id="exportProject"', 'id="importProject"',
  'id="downloadFile"', 'id="downloadAll"'
];
const missing = required.filter(token => !html.includes(token));
if (missing.length) {
  console.error("Missing expected application features:", missing.join(", "));
  process.exit(1);
}
const match = html.match(/<script>([\s\S]*?)<\/script>/i);
if (!match) {
  console.error("Could not find the application's inline JavaScript.");
  process.exit(1);
}
try {
  new vm.Script(match[1], { filename: "index.html:inline-script" });
} catch (error) {
  console.error("Inline JavaScript syntax error:", error.message);
  process.exit(1);
}
if (!html.includes('<html lang="he" dir="rtl">')) {
  console.error("Expected Hebrew RTL document root.");
  process.exit(1);
}
console.log("Image2Code Studio static validation passed.");
