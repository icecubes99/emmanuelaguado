// The first page: one portrait, split down the middle, one half per version of the site.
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
<meta property="og:image" content="${site}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="image" href="/face-modern.webp">
<link rel="preload" as="image" href="/face-retro.png">
<script type="speculationrules">{"prefetch":[{"urls":["/modern","/retro"],"eagerness":"moderate"}]}</script>
<style>
@property --x{syntax:"<percentage>";inherits:true;initial-value:50%}
*{box-sizing:border-box}
html{color-scheme:light;-webkit-text-size-adjust:100%}
body{margin:0}
/* --x is where the split sits. --w is the width of the portrait. */
main{--x:50%;--h:clamp(300px,64vh,640px);--w:calc(var(--h)*.8);position:relative;height:100vh;height:100dvh;min-height:560px;overflow:hidden;transition:--x .22s ease-out}
a{position:absolute;inset:0;text-decoration:none;color:#0a0a0a;background:#fff;-webkit-tap-highlight-color:transparent}
.m{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
.r{font-family:"Times New Roman",Times,serif;clip-path:inset(0 0 0 var(--x));background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='66'%3E%3Cg font-family='Times New Roman,serif' font-style='italic' font-size='20' fill='%23bfe8cf'%3E%3Ctext x='3' y='24'%3EEmman Aguado%3C/text%3E%3Ctext x='-72' y='57'%3EEmman Aguado%3C/text%3E%3Ctext x='78' y='57'%3EEmman Aguado%3C/text%3E%3C/g%3E%3C/svg%3E")}
.r::before{content:"";position:absolute;inset:0 auto 0 var(--x);border-left:6px ridge #d4d0c8}
.face{position:absolute;left:50%;top:50%;width:var(--w);height:var(--h);margin:calc(var(--h)/-2 + 26px) 0 0 calc(var(--w)/-2)}
.face img{display:block;width:100%;height:100%}
.m .face img{border-radius:28px}
.r .face::before{content:"";position:absolute;inset:-7px;border:7px ridge #d4d0c8}
.r img{image-rendering:pixelated}
.q{position:absolute;top:calc(50% - var(--h)/2 - 52px);font-size:clamp(32px,4.4vw,56px);line-height:1;white-space:nowrap}
.m .q{right:calc(100% - var(--x));padding-right:.16em;font-weight:700;letter-spacing:-.05em}
.r .q{left:var(--x);padding-left:.16em;font-weight:700;color:#e60012}
.t{position:absolute;top:50%;width:calc(50% - var(--w)/2);padding:0 clamp(16px,3vw,56px);transform:translateY(-50%);text-align:center}
.m .t{left:0}.r .t{right:0}
h2{margin:0;line-height:1.05}
.m h2{font-size:clamp(34px,4vw,60px);letter-spacing:-.05em}
.r h2{font-size:clamp(34px,4vw,60px);color:#00c;text-decoration:underline}
.r .c{display:inline-block;background:#fff;border:1px solid #69c;padding:14px 16px 18px}
p{margin:14px auto 22px;max-width:17em;font-size:18px;line-height:1.45}
.m p{color:#737373}
.b{display:inline-block;font-size:16px;line-height:48px;padding:0 24px;white-space:nowrap}
.m .b{background:#171717;color:#fafafa;border-radius:8px;font-weight:500}
.r .b{line-height:42px;border:3px outset #eee;background:#d4d0c8;color:#000}
.r:active .b{border-style:inset}
.new{color:#e60012;font-weight:700;animation:n 1s steps(1) infinite}
@keyframes n{50%{opacity:0}}
a:focus{outline:0}
a:focus-visible .b{outline:3px solid #2563eb;outline-offset:3px}
main:has(.m:focus-visible){--x:58%}
main:has(.r:focus-visible){--x:42%}
@media(hover:hover){main:has(.m:hover){--x:58%}main:has(.r:hover){--x:42%}.m:hover .b{background:#404040}}
/* Phones and narrow windows: text goes under the portrait, one version per thumb. */
@media(max-width:899px){
main{--h:clamp(220px,100vh - 340px,116vw);--h:clamp(220px,100dvh - 340px,116vw)}
.face{top:88px;margin-top:0}
.q{top:32px;font-size:clamp(30px,9vw,44px)}
.t{top:calc(88px + var(--h) + 26px);width:50%;padding:0 10px;transform:none}
.m h2,.r h2{font-size:clamp(25px,7.4vw,40px)}
p{font-size:16px;line-height:1.35;margin:8px auto 16px}
.b{padding:0 14px}
.r .c{padding:8px 6px 10px}
.m .t{padding-top:9px}
}
@media(max-width:350px){.t{padding:0 5px}.m h2,.r h2{font-size:22px}p{font-size:15px}.new{display:none}main{min-height:590px}}
@media(max-height:560px) and (min-width:560px){
main{min-height:320px;--h:min(76vh,340px)}
.face{top:50%;margin-top:calc(var(--h)/-2 + 22px)}
.q{top:8px;font-size:28px}
.t{top:54%;width:calc(50% - var(--w)/2);transform:translateY(-50%)}
.m h2,.r h2{font-size:28px}p{font-size:15px;margin:6px auto 10px}
}
@media(prefers-reduced-motion:reduce){main{transition:none}.new{animation:none}}
</style>
</head>
<body>
<main>
<a class="m" href="/modern">
<span class="q" aria-hidden="true">Pick a</span>
<span class="face"><img src="/face-modern.webp" alt="Emman Aguado" width="880" height="1100"></span>
<div class="t"><h2>Modern</h2><p>Projects, about me and contact. Quick to read.</p><span class="b">Open modern</span></div>
</a>
<a class="r" href="/retro">
<span class="q" aria-hidden="true">website!</span>
<span class="face"><img src="/face-retro.png" alt="" width="176" height="220"></span>
<div class="t"><div class="c"><h2>Old internet</h2><p>Banners, live weather, a TV guide and Tetris. <span class="new">NEW!</span></p><span class="b">Enter here &gt;&gt;</span></div></div>
</a>
</main>
</body>
</html>`
