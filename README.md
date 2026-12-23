# jamesjudge-portfolio

Portfolio site for James Judge (www.jamesjudge.info) — a standard Create React App
project (JavaScript). Development-first: PHP/Python backend, Linux systems,
WordPress/Drupal/Magento, React/TypeScript, with a Formspree contact form
(no published email address) and placeholder cards for planned sample apps.

## Project structure

```
public/index.html          HTML shell, fonts, meta
src/index.js               React entry point
src/index.css              Theme variables + base styles (light/dark)
src/App.js                 Page composition
src/App.css                Component/section styles
src/data/                  Content, one file per section:
  skills.js  work.js  experience.js  apps.js  certifications.js
src/components/            One folder per section, with sub-components:
  Nav/            Nav, NavLinks, AvailabilityBadge
  Hero/           Hero, HeroActions, HeroCard, Stats
  Skills/         Skills, SkillTabs, SkillCard
  SelectedWork/   SelectedWork, WorkCard, TagList
  Experience/     Experience, TimelineItem
  SampleApps/     SampleApps, AppCard
  Certifications/ Certifications, CertCard
  Contact/        Contact, ContactForm, FormField, FormStatus, ContactSide
  Footer/         Footer
```

To edit content (skills, roles, certifications), change the matching file in `src/data/` —
no component changes needed.

## Run locally

```bash
npm install
npm start        # http://localhost:3000
```

## Build

```bash
npm run build    # outputs static site to build/
```

## Deploy to AWS (S3 + CloudFront)

DNS is managed outside AWS, so no Route 53 cost.

1. **S3 bucket** `www.jamesjudge.info` in **us-east-1**. Keep Block Public Access
   ON; CloudFront reads it via Origin Access Control (OAC).
2. **Upload the build output** (contents of `build/`, not the folder itself):
   ```bash
   npm run build
   aws s3 sync build/ s3://www.jamesjudge.info --delete
   ```
3. **ACM certificate** in **us-east-1** (required for CloudFront) for
   `jamesjudge.info` + `www.jamesjudge.info`; validate with the CNAME records
   ACM gives you at your DNS provider.
4. **CloudFront distribution**: origin = the S3 bucket with OAC (let CloudFront
   update the bucket policy), default root object `index.html`, viewer protocol
   "Redirect HTTP to HTTPS", alternate domain names both hostnames, custom SSL
   certificate = the ACM cert. Optional custom error response: 403 → `/index.html`
   with 200 (SPA-style fallback).
5. **DNS at your provider**: `www` CNAME → `dxxxx.cloudfront.net`; apex via
   ALIAS/ANAME/CNAME-flattening if supported, otherwise redirect apex → www.
   Lower TTL to 300 before cutover.
6. **After each deploy**, invalidate the cache so visitors get the new build:
   ```bash
   aws cloudfront create-invalidation --distribution-id <ID> --paths "/*"
   ```
   (First 1,000 invalidation paths/month are free.)

Cost at portfolio traffic: effectively $0 — S3 pennies, CloudFront 1 TB/month
always-free tier, ACM free.

## Contact form

Posts to Formspree (`https://formspree.io/f/xeakpvld`, see
`src/components/Contact/ContactForm.js`). Free plan: 50 submissions/month. Messages are
emailed to James; his address is not published on the page.

## Later: sample apps

Planned demos are structured for AWS free-tier services: Lambda (Python
natively; PHP via Bref) behind API Gateway + DynamoDB, linked from the
Sample Apps section (`src/data/apps.js`).
