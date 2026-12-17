# Prashan Dawadi Portfolio

A production-ready personal portfolio for Prashan Dawadi with an editorial-luxury visual direction, responsive navigation, persistent theme switching, SEO metadata and a reusable project data model.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Your portfolio portrait
Your supplied portrait is already included at `public/images/profile.webp` and connected to the homepage hero section. To replace it later, overwrite that file with another image using the same filename.

## Update projects
Edit the typed `projects` array near the top of `app/page.tsx`. Add a new object with `index`, `name`, `category`, `description`, `href` and `repo`; the reusable `ProjectCard` renders it automatically.

## Contact
The contact form validates the fields locally and opens the visitor's email app using `mailto:`. It does not pretend to submit to a server. To add direct web submissions, configure a trusted email provider and implement a server-side route using environment variables. Never expose private API keys in browser code.

## CV
A starter CV PDF is included in `public/cv/`. Update it with any missing dates, verified details and a final reviewed layout before publishing. Do not add unverified claims.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Deploy using the default Next.js settings.
4. Add your verified domain in Vercel project settings.
5. Follow the exact DNS instructions shown by Vercel and your domain registrar.

## Notes
- The site uses only the supplied facts and avoids invented metrics or testimonials.
- The homepage uses the portrait supplied for this portfolio.
- Verify all content and links before publishing.
