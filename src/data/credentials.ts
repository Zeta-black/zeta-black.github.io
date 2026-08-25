import type { Achievement, Certification, Paper } from './types'

/** Awards, newest first. */
export const achievements: Achievement[] = [
  {
    date: 'May 2026',
    title: '1st Place, Tension to Transformation Strategic Ideathon 2026',
    org: 'BMS College of Engineering',
  },
  {
    date: 'April 2026',
    title: '1st Place, Think AI Ideathon',
    org: 'For Sentinel-Vision Pro',
  },
  {
    date: '2025',
    title: '1st Place, IDEA RISE 2025',
    org: 'MS Ramaiah Institute of Technology',
  },
  {
    date: 'December 2024',
    title: 'Best Freshers Team, Hackventure 1.0',
    org: 'MSRIT ACM Student Chapter',
  },
]

/** Only certifications I actually hold. */
export const certifications: Certification[] = [
  {
    id: 'nptel-microwave',
    title: 'Microwave Engineering (Elite)',
    issuer: 'NPTEL, IIT Online Certification Programme',
    date: 'November 2025',
    note: 'Completed with a proctored examination.',
    image: {
      src: 'images/certifications/nptel-microwave-engineering.jpg',
      alt: 'NPTEL Microwave Engineering Elite certificate',
      document: true,
    },
  },
]

/**
 * Submitted and under review. Not published, and nothing here says otherwise.
 */
export const papers: Paper[] = [
  {
    title:
      'A Low Cost Autonomous Floating IoT Platform for Real Time Water Quality Surveillance in Precision Aquaculture',
    venue: 'International Journal of Computing (IJC)',
    status: 'Under review',
    note: 'Co-authored with Dr. C.G. Raghavendra and others at the ECE department, Ramaiah Institute of Technology.',
  },
]
