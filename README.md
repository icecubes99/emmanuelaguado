# Emmanuel Aguado's Portfolio

👋 Welcome to my portfolio website repository! This is the codebase for my personal website showcasing my projects, skills, and experience as a Full Stack Developer.

## 🌐 Live Website

**[Visit My Portfolio](https://emmanuelaguado.vercel.app/)**

## 🖥️ About this version

Visitors land on a simple two-way choice (`/`) and pick one of two sites:

- `/modern`: the clean version, one screen of tiles. Lives in `app/(modern)` and `board`. Edit `board/content.js` to change what it says. The old addresses (`/about`, `/projects`, `/contact`, `/socials`) open the matching tile.
- `/retro`: the old-internet version. Lives in `app/(retro)` and `homepage`. Edit `homepage/content.js` to change what it says.

The choice page is plain HTML and CSS in `chooser/html.ts`. The weather comes from Open-Meteo, and the GitHub activity in `/modern` from github-contributions-api.jogruber.de. The contact form and the guestbook send e-mail, and need `GMAIL_USER` and `GMAIL_PASS` (see `env.example`).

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
