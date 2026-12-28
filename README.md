# Emmanuel Aguado's Portfolio

👋 Welcome to my portfolio website repository! This is the codebase for my personal website showcasing my projects, skills, and experience as a Full Stack Developer.

## 🌐 Live Website

**[Visit My Portfolio](https://emmanuelaguado.vercel.app/)**

## 🖥️ About this version

- `/`: the modern site, one screen of tiles. The old addresses (`/about`, `/projects`, `/contact`, `/socials`) open the matching tile, and `/modern` leads here too.
- `/retro`: the old-internet version. Visitors find it through the tile whose words are in old computer type.

Where things are:

- `app`: a folder for each of the two sites, with its layout and styles, plus the server actions and API routes.
- `components`: the board, and the old-internet loader. `components/cards` has one component for each tile.
- `lib`: what the modern site says, as typed data: `projects.ts`, `skills-experiences.ts`, `school.ts`, `contact-topics.ts`, `links.ts`, `old-internet.ts` and `tiles.ts`. `board-layout.ts` works out where the tiles go.
- `hooks`: the state of the board, live data and the loader.
- `homepage`: the old-internet version, in plain JavaScript. Edit `homepage/content.js` to change what it says. Links and school years come from `lib`.

The weather comes from Open-Meteo, the films on the modern site from the public Letterboxd feed, and the GitHub activity from github-contributions-api.jogruber.de. The contact form and the guestbook send e-mail, and need `GMAIL_USER` and `GMAIL_PASS` (see `env.example`).

Run it with `npm run dev`, then open http://localhost:3000.

The site as it was before this change is kept on the `old-portfolio` branch: `git switch old-portfolio`.

## 📝 Note

This repository contains the source code for my portfolio website. To see the live version and learn more about my work, please visit:

**[emmanuelaguado.vercel.app](https://emmanuelaguado.vercel.app/)**

## 📫 Contact

Feel free to reach out to me through my portfolio website's guestbook or connect with me on:

- [GitHub](https://github.com/icecubes99)
- [LinkedIn](https://www.linkedin.com/in/EmmanuelAguado/)
- [Behance](https://www.behance.net/emmanueaguado)

---

Made with ❤️ by Emmanuel Aguado
**[emmanuelaguado.vercel.app](https://emmanuelaguado.vercel.app/)**
