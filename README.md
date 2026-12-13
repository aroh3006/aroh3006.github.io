# Aroh Maurya | Portfolio

Source code for my personal portfolio at [arohmaurya.me](https://arohmaurya.me).

I am a Computer Science (Cyber Security) undergraduate at Manipal Institute of Technology, Bengaluru. The site covers my internships, security projects, certifications, leadership work and CTF writeups.

## What is on the site

- About, experience and education
- Projects: Loosewire, Vigilance, Watchlist, Password Security Auditor, Lockin and Port Scanner
- Certifications, with the certificate files linked
- Leadership and skills
- Writeups and Blogs
- Downloadable resume

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS
- GSAP, Framer Motion and Lenis for animation and smooth scrolling
- Oxlint for linting

## Project structure

```
src/
  components/   layout, sections and UI pieces
  data/
    portfolio.ts   all portfolio content in one place
    writeups.ts    writeup index
public/            resume, certificates and images
writeups/          standalone writeup pages
```

The site has three entry pages: `index.html` (main portfolio), `writeups.html` (writeup list) and `writeups/fam-ctf-2026.html` (the CTF article).

## Run it locally

```
npm install
npm run dev
```

Other scripts:

```
npm run build     # type check and production build
npm run preview   # serve the build locally
npm run lint      # run Oxlint
```

## Updating content

Most text lives in `src/data/portfolio.ts`. To update the resume, replace `public/Aroh Maurya Resume.pdf`.

## Deployment

Every push to `main` runs a GitHub Actions workflow that builds the site and deploys it to GitHub Pages. The custom domain is set in `CNAME`.

## Contact

- Email: aroh3006@gmail.com
- LinkedIn: [linkedin.com/in/arohmaurya](https://www.linkedin.com/in/arohmaurya/)
- GitHub: [aroh3006](https://github.com/aroh3006)
