import type { Experience } from './types'

/** Most recent first. Add a new object at the top and it appears on the page. */
export const experience: Experience[] = [
  {
    id: 'spotnxt',
    company: 'Spotnxt',
    role: 'AI/ML Intern',
    period: 'July 2026 – September 2026',
    summary:
      'FastAPI services against the Meta Ads Library API, feeding the ad performance side of the product.',
    detail: [
      'I write FastAPI services that talk to the Meta Ads Library API: pulling ad data, structuring it, and handing it downstream to the analytics that sit on top.',
      'The useful part has been working with production data rather than notebooks. Real volumes, real inconsistencies in what an API hands back, and the parts of backend architecture that only show themselves once something is actually running.',
    ],
    tech: ['Python', 'FastAPI', 'REST APIs', 'Meta Ads Library API', 'Data Pipelines'],
    github: 'https://github.com/Zeta-black/spotnxt-meta-ads-api',
  },
]
