// Gera uma prévia 100% estática e relativa (sem servidor Next) para ser hospedada em qualquer caminho.
import { build } from "esbuild";
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const out = "preview-dist";
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// 1) JS (React + componentes), caminhos de mídia relativos
const relativeMedia = {
  name: "relative-media",
  setup(b) {
    b.onLoad({ filter: /site\.config\.ts$/ }, (args) => ({
      contents: readFileSync(args.path, "utf8").replaceAll('"/media/', '"media/'),
      loader: "ts",
    }));
  },
};
await build({
  entryPoints: ["scripts/preview-entry.tsx"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2020",
  jsx: "automatic",
  outfile: `${out}/app.js`,
  alias: { "next/image": "./scripts/next-image-shim.tsx" },
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [relativeMedia],
  logLevel: "warning",
});

// 2) Fontes (esbuild resolve @fontsource e copia os arquivos)
await build({
  entryPoints: ["scripts/preview-fonts.css"],
  bundle: true,
  minify: true,
  outfile: `${out}/fonts.css`,
  loader: { ".woff": "file", ".woff2": "file" },
  assetNames: "fonts/[name]-[hash]",
  logLevel: "warning",
});

// 3) Tailwind (globals.css sem os @import de fontes, já tratados acima)
const css = readFileSync("app/globals.css", "utf8").replace(/@import "@fontsource[^"]*";\n/g, "");
writeFileSync("scripts/.tmp-app.css", css);
execSync(`npx @tailwindcss/cli -i scripts/.tmp-app.css -o ${out}/app.css --minify`, { stdio: "inherit" });
rmSync("scripts/.tmp-app.css");

// 4) Mídia + página
cpSync("public/images", `${out}/images`, { recursive: true });
cpSync("public/media", `${out}/media`, { recursive: true });
cpSync("app/icon.svg", `${out}/icon.svg`);

writeFileSync(
  `${out}/index.html`,
  `<title>Helena Chagas Nail Design</title>\n<link rel="icon" href="icon.svg">\n<style>:root{color-scheme:light}body{background:#fff;color:#633b29;font-family:"Montserrat Variable","Montserrat",system-ui,sans-serif;font-size:1.0625rem;line-height:1.65;overflow-x:clip}</style>\n<link rel="stylesheet" href="fonts.css">\n<link rel="stylesheet" href="app.css">\n<div id="root"></div>\n<script src="app.js"></script>\n`,
);
console.log("prévia pronta em", out);
