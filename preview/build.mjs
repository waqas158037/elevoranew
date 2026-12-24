// Builds the whole site as one static page with hash links, for sharing a clickable preview.
// The real website is the Next.js app. This uses the same page components.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const out = "preview-dist";
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
await build({
  entryPoints: ["preview/main.tsx"],
  outfile: `${out}/site.js`,
  bundle: true, minify: true, format: "esm", target: "es2022", jsx: "automatic",
  alias: { "next/link": "./preview/shims/link.tsx", "next/image": "./preview/shims/image.tsx", "next/navigation": "./preview/shims/navigation.ts" },
  define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_SITE_URL": '""', "process.env.NEXT_PUBLIC_SAMPLE_EBOOK": '""' },
});
execFileSync("npx", ["@tailwindcss/cli", "-i", "src/app/globals.css", "-o", `${out}/site.css`, "--minify"], { stdio: "inherit" });
cpSync("public/images", `${out}/images`, { recursive: true });
writeFileSync(`${out}/index.html`, `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>Elevora Global website</title>
<meta name="claude:search" content="A clickable preview of the full Elevora Global website, an online learning and human development brand. It covers the homepage, five departments, 21 course pages, an e-book library, about, contact and policy pages. The look is editorial, in deep navy, muted teal, soft gold and warm ivory with toned photography.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Manrope:wght@400..800&display=swap">
<link rel="stylesheet" href="site.css">
</head>
<body>
<div id="root"></div>
<script type="module" src="site.js"></script>
</body>
</html>
`);
