// The first page: two halves, one per version of the site.
// Plain HTML and CSS with no JavaScript, so it opens as fast as possible.
const site = process.env.NEXT_PUBLIC_SITE_URL || "https://emmanuelaguado.dev"
const title = "Emmanuel Aguado | Software Developer"
const about =
    "The homepage of Emmanuel Aguado, software developer and one of the lead developers of PickleHub. Pick the modern version or the old internet one."

export const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${about}">
<link rel="canonical" href="${site}/">
<link rel="icon" href="/icon.png">
<meta property="og:type" content="website">
<meta property="og:url" content="${site}/">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:image" content="${site}/og-pick.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="speculationrules">{"prefetch":[{"urls":["/modern","/retro"],"eagerness":"moderate"}]}</script>
<style>
*{box-sizing:border-box}
html{color-scheme:light;-webkit-text-size-adjust:100%}
body{margin:0;height:100vh;height:100dvh;min-height:280px;display:flex;flex-direction:column}
h1{text-wrap:balance;margin:0;padding:20px 16px;text-align:center;font:500 16px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#0a0a0a;border-bottom:1px solid #a3a3a3}
main{flex:1;display:grid;grid-template-columns:1fr 1fr}
a{display:grid;place-items:center;font-size:clamp(44px,6.5vw,96px);line-height:1.05;-webkit-tap-highlight-color:transparent}
.m{background:#fff;color:#0a0a0a;text-decoration:none;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-weight:700;letter-spacing:-.05em}
.r{background:#c0c0c0;color:#00e;font-family:"Times New Roman",Times,serif;text-underline-offset:.08em;text-decoration-thickness:.05em}
a:focus-visible{outline:4px solid #2563eb;outline-offset:-8px}
.m:active{background:#e5e5e5}.r:active{color:#e00}
@media(hover:hover){.m:hover{background:#0a0a0a;color:#fff}.r:hover{color:#e00}}
@media(max-width:699px) and (orientation:portrait){main{grid-template-columns:1fr}}
</style>
</head>
<body>
<h1>Emman Aguado's website. Which version do you want?</h1>
<main>
<a class="m" href="/modern">Modern</a>
<a class="r" href="/retro">Old internet</a>
</main>
</body>
</html>`
