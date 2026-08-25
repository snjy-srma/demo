# Digital Citizen Services — Training Portal

An educational website teaching students and citizens about **DigiLocker, Aadhaar, PAN**, digital document
management, online government services, and digital safety.

> **This is an educational project only.** It is not an official Government of India website and does not collect
> or process real Aadhaar, PAN, OTP, biometric or other sensitive personal information.

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS (custom navy / saffron / green design tokens)
- Framer Motion (animations, scroll reveals, quiz transitions)
- Lucide React (icons)
- React Router (multi-page routing)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   Reusable UI building blocks (Navbar, Footer, Hero, cards, timeline, FAQ accordion, etc.)
  data/         content.ts — all copy, quiz questions, FAQ, comparison table, module data
  pages/        One file per route (Home, Services, DigiLocker, Aadhaar, PAN, Comparison,
                Training, Quiz, Safety, FAQ, Resources, About, Legal, NotFound)
  App.tsx       Routes + shared layout (disclaimer banner, navbar, footer)
  main.tsx      App entry point
```

## Pages

| Route | Description |
|---|---|
| `/` | Hero, project stats, "About the training" cards, services preview, final CTA |
| `/services` | Full services overview |
| `/digilocker` | What DigiLocker is, 4-step process, common documents |
| `/aadhaar` | What Aadhaar is, UIDAI's role, authentication flow diagram |
| `/pan` | What PAN is, application process, e-PAN |
| `/comparison` | Side-by-side comparison table + complementary-services diagram |
| `/training` | 5 interactive learning modules with progress tracking |
| `/quiz` | 11-question interactive quiz with scoring and restart |
| `/safety` | Digital safety cards + phishing "red flags" examples |
| `/faq` | Filterable FAQ accordion |
| `/resources` | Links to official external government portals |
| `/about`, `/privacy`, `/disclaimer` | Project transparency pages |

## Notes on this build

- All identity/document examples throughout the site are fictional or conceptual — no real-looking Aadhaar/PAN
  numbers are ever generated or displayed, and no form on the site asks for real sensitive data.
- No browser storage (`localStorage`/`sessionStorage`) is used; quiz and training progress reset on page reload by
  design, since this is a stateless demo.
- This project was built in a sandboxed environment without outbound network access, so `npm install` has not been
  run here — run it locally (as shown above) to install dependencies, then verify the build with `npm run build`.
- For anything that can change (fees, procedures, eligibility), the site points to the official portals
  (DigiLocker, UIDAI, Income Tax Department, India.gov.in) rather than asserting details itself.
