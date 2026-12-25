// The first page: one computer, split down the middle, one half per version of the site.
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
@property --x{syntax:"<percentage>";inherits:true;initial-value:50%}
*{box-sizing:border-box}
html{color-scheme:light;-webkit-text-size-adjust:100%}
body{margin:0}
/* --x is where the split sits. --w and --h are the size of the computer. */
main{--x:50%;--h:clamp(240px,min(54vh,36vw),520px);--w:calc(var(--h)/.86);position:relative;height:100vh;height:100dvh;min-height:560px;overflow:hidden;transition:--x .22s ease-out}
a{position:absolute;inset:0;text-decoration:none;color:#0a0a0a;background:#fff;-webkit-tap-highlight-color:transparent}
.m{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
.r{font-family:"Times New Roman",Times,serif;clip-path:inset(0 0 0 var(--x));background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='66'%3E%3Cg font-family='Times New Roman,serif' font-style='italic' font-size='20' fill='%23bfe8cf'%3E%3Ctext x='3' y='24'%3EEmman Aguado%3C/text%3E%3Ctext x='-72' y='57'%3EEmman Aguado%3C/text%3E%3Ctext x='78' y='57'%3EEmman Aguado%3C/text%3E%3C/g%3E%3C/svg%3E")}
.r::before{content:"";position:absolute;inset:0 auto 0 var(--x);border-left:6px ridge #d4d0c8}
.pc{position:absolute;left:50%;top:50%;width:var(--w);height:var(--h);margin:calc(var(--h)/-2 + 26px) 0 0 calc(var(--w)/-2)}
.pc svg{display:block;width:100%;height:100%}
.r image{image-rendering:pixelated}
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
/* Phones and narrow windows: text goes under the computer, one version per thumb. */
@media(max-width:899px){
main{--h:clamp(190px,100vh - 350px,76vw);--h:clamp(190px,100dvh - 350px,76vw);--y:max(88px,(100vh - var(--h) - 240px)/2);--y:max(88px,(100dvh - var(--h) - 240px)/2)}
.pc{top:var(--y);margin-top:0}
.q{top:calc(var(--y) - 60px);font-size:clamp(30px,9vw,44px)}
.t{top:calc(var(--y) + var(--h) + 22px);width:50%;padding:0 10px;transform:none}
.m h2,.r h2{font-size:clamp(25px,7.4vw,40px)}
p{font-size:16px;line-height:1.35;margin:8px auto 16px}
.b{padding:0 14px}
.r .c{padding:8px 6px 10px}
.m .t{padding-top:9px}
}
@media(max-width:350px){.t{padding:0 5px}.m h2,.r h2{font-size:22px}p{font-size:15px}.new{display:none}main{min-height:590px}}
@media(max-height:560px) and (min-width:560px){
main{min-height:320px;--h:min(70vh,300px)}
.pc{top:50%;margin-top:calc(var(--h)/-2 + 22px)}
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
<span class="pc"><svg viewBox="0 0 500 430" aria-hidden="true">
<path d="M212 330h76l8 82h-92z" fill="#d4d4d4"/><rect x="150" y="408" width="200" height="12" rx="6" fill="#a3a3a3"/>
<rect x="10" y="18" width="480" height="318" rx="16" fill="#171717"/><rect x="20" y="28" width="460" height="290" rx="7" fill="#fff"/>
<path d="M20 64h460" stroke="#e5e5e5"/><text x="38" y="51" font-size="11" font-weight="800">emmanuelaguado</text>
<g fill="#737373" font-size="10" font-weight="600"><text x="150" y="51">Projects</text><text x="203" y="51">About</text></g><rect x="398" y="37" width="66" height="19" rx="5" fill="#171717"/>
<g font-size="31" font-weight="700" letter-spacing="-1.6"><text x="38" y="130">Hello, I'm</text><text x="38" y="164">Emman</text></g>
<g fill="#e5e5e5"><rect x="38" y="182" width="176" height="8" rx="4"/><rect x="38" y="198" width="136" height="8" rx="4"/></g>
<rect x="38" y="222" width="104" height="32" rx="7" fill="#171717"/><text x="54" y="242" font-size="11" font-weight="600" fill="#fff">View Projects</text>
<rect x="262" y="88" width="200" height="206" rx="12" fill="#f5f5f5" stroke="#e5e5e5"/><rect x="276" y="102" width="172" height="112" rx="7" fill="#d4d4d4"/><rect x="276" y="230" width="110" height="9" rx="4" fill="#a3a3a3"/><rect x="276" y="250" width="150" height="7" rx="3" fill="#d4d4d4"/>
</svg></span>
<div class="t"><h2>Modern</h2><p>Projects, about me and contact. Quick to read.</p><span class="b">Open modern</span></div>
</a>
<a class="r" href="/retro">
<span class="q" aria-hidden="true">website!</span>
<span class="pc"><svg viewBox="0 0 500 430" shape-rendering="crispEdges" aria-hidden="true">
<path d="M0 8h500v316H0z" fill="#d8d0b8"/><path d="M0 8h500v6H6v310H0z" fill="#f4eedc"/><path d="M494 14h6v310H0v-6h494z" fill="#9c947c"/>
<path d="M26 28h448v260H26z" fill="#6f6955"/><path d="M34 36h432v244H34z" fill="#fff"/><path d="M34 36h432v18H34z" fill="#000080"/><path d="M448 39h14v12h-14z" fill="#d4d0c8"/>
<text x="258" y="49" font-size="11" font-weight="700" fill="#fff">Emman's homepage</text>
<image href="/pixel/welcome.png" x="42" y="56" width="416" height="56"/><image href="/pixel/h_a2.png" x="46" y="118" width="200" height="51"/><image href="/pixel/h_tet.png" x="254" y="118" width="200" height="51"/><image href="/pixel/h_a4.png" x="46" y="173" width="200" height="51"/><image href="/pixel/h_a3.png" x="254" y="173" width="200" height="51"/><image href="/pixel/k_ice.png" x="46" y="229" width="98" height="34.5"/><image href="/pixel/k_pkb.png" x="148" y="229" width="98" height="34.5"/><image href="/pixel/k_gst.png" x="254" y="229" width="98" height="34.5"/><image href="/pixel/k_y2k.png" x="356" y="229" width="98" height="34.5"/>
<path d="M36 266h428v12H36z" fill="#d4d0c8"/><path d="M430 298h12v10h-12z" fill="#3c0"/><path d="M452 298h20v10h-20z" fill="#b8b098"/><text x="266" y="308" font-size="13" font-weight="700" fill="#6f6955">EMMAN 98</text>
<path d="M150 324h200v18H150z" fill="#9c947c"/><path d="M20 342h460v84H20z" fill="#d8d0b8"/><path d="M20 342h460v5H20z" fill="#f4eedc"/><path d="M20 420h460v6H20zM474 342h6v84h-6z" fill="#9c947c"/>
<path d="M272 364h140v10H272z" fill="#3c382c"/><path d="M322 374h40v7h-40z" fill="#b8b098"/><path d="M432 364h26v14h-26z" fill="#b8b098"/><path d="M272 394h186v4H272zM272 403h186v4H272z" fill="#b8b098"/>
</svg></span>
<div class="t"><div class="c"><h2>Old internet</h2><p>Banners, live weather, a TV guide and Tetris. <span class="new">NEW!</span></p><span class="b">Enter here &gt;&gt;</span></div></div>
</a>
</main>
</body>
</html>`
