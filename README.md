# Jonathan Phung — Portfolio

My portfolio site: **[portfolio-snowy-two-32.vercel.app](https://portfolio-snowy-two-32.vercel.app)**

It is a single page built for quick reading. The first screen shows the role I'm looking for, my graduation date, my core stack, and links to my resume and email. Below that are three project case studies, a short list of other projects, my experience, and my skills.

## Featured projects

| Project | What it is | Stack |
| --- | --- | --- |
| [FulfillFlow](https://github.com/jonathanphuung/fulfillflow) | Warehouse order fulfillment API with safe inventory reservation and async processing | Java 21, Spring Boot, PostgreSQL, RabbitMQ, Redis |
| [Dementia Aide](https://github.com/jonathanphuung/DementiaAide) | Caregiver support platform with sourced, safety-checked guidance | Next.js, TypeScript, Shopify, Stripe |
| [Application Tracker](https://github.com/jonathanphuung/InternshipTracker) | Application tracker with resume-to-job fit scoring | Next.js, TypeScript, Supabase |
| [Internship Radar](https://github.com/jonathanphuung/internship-radar) | Daily internship finder with Discord alerts | Node.js, GitHub Actions |

## How it's built

- Next.js App Router and React, written in TypeScript
- All content lives in one file, `src/data/portfolio.ts`, so updating a project or job doesn't touch layout code
- Plain CSS with light and dark themes, and Archivo and IBM Plex Mono through `next/font`
- Fully static pages, deployed on Vercel from `main`

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Contact

jonathanphuung@gmail.com · [LinkedIn](https://www.linkedin.com/in/jonathanphuung) · [Resume](https://portfolio-snowy-two-32.vercel.app/Resume.pdf)
