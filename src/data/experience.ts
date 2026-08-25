import type { Experience } from './types'

/** Most recent first. Add a new object at the top and it appears on the page. */
export const experience: Experience[] = [
  {
    id: 'spotnxt',
    company: 'Spotnxt',
    role: 'AI/ML Intern',
    period: 'July 2026 to Present',
    summary:
      'FastAPI services against the Meta Ads Library API, feeding the ad performance side of the product.',
    detail: [
      'I write FastAPI services that talk to the Meta Ads Library API: pulling ad data, structuring it, and handing it downstream to the analytics that sit on top.',
      'The useful part has been working with production data rather than notebooks. Real volumes, real inconsistencies in what an API hands back, and the parts of backend architecture that only show themselves once something is actually running.',
    ],
    tech: ['Python', 'FastAPI', 'REST APIs', 'Meta Ads Library API', 'Data Pipelines'],
    github: 'https://github.com/Zeta-black/spotnxt-meta-ads-api',
  },
  {
    id: 'artinu',
    company: 'ARTINU',
    role: 'Technology and Development Lead',
    period: 'June 2026 to Present',
    summary:
      'Built and maintain the whole ARTINU platform: public site, venue and artist dashboards, internal console, and the API under all of it.',
    detail: [
      'ARTINU puts framed photography into cafés, restaurants and hotels on a rotation, and pays the photographers whose work goes up. I built the product that runs it. That means the public site, the dashboard a venue uses to choose and track its collection, the studio a photographer uploads and gets paid through, and the internal console the team runs operations from.',
      'The frontend is React and TypeScript on Vite with Tailwind, talking to an Express API I wrote in TypeScript. Data sits in Supabase Postgres with migrations checked into the repo, image files go to Firebase Storage, and every request is validated with Zod before it reaches anything. Auth is JWT with bcrypt hashing and role based access, so the sidebar, the pages and the API all narrow to the same permissions for each internal role.',
      'Checkout runs on a UPI QR code generated per order. A verified payment then fans out on its own: the artists whose work was picked get notified, their payouts are created, and the order drops into the production queue. Transactional email goes out over SMTP through Nodemailer.',
      'Alongside that I built a separate image screening service in Python and FastAPI that checks uploads before they reach the catalogue. It does perceptual hash matching to catch re-uploads, image forensics for signs of AI generation or editing, and runs an offline model for explicit content.',
    ],
    tech: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Supabase',
      'PostgreSQL',
      'Firebase Storage',
      'JWT Auth',
      'Zod',
      'FastAPI',
      'Python',
    ],
    website: 'https://www.artinu.in/',
    image: {
      src: 'images/work/artinu-studio-dashboard.jpg',
      alt: 'Screens from the ARTINU artist studio: home, portfolio, installations, earnings, insights and profile',
    },
  },
]
