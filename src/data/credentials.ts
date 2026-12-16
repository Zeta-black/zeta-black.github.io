import type { Achievement, Certification, Conference, Paper, Patent } from './types'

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

/** Filed application only; it is not represented as a granted patent. */
export const patents: Patent[] = [
  {
    title: 'A Hydrodynamic Pollutant Removal System',
    applicationNumber: '202641116105',
    filedOn: '28 September 2026',
    applicant: 'M.S. Ramaiah Institute of Technology',
    inventors: 'C.G. Raghavendra and A. Thakarshi Anand',
    status: 'Indian patent application filed',
  },
]

/** Conference facts are limited to the supplied programme, certificate, and photographs. */
export const conferences: Conference[] = [
  {
    id: '14ifaf-2026',
    title: '14th Indian Fisheries & Aquaculture Forum (14IFAF)',
    context: '18–20 November 2026 · ICAR-CIFA, Bhubaneswar, India',
    summary:
      'Oral presentation on real-time fish biomass monitoring in turbid aquaculture environments.',
    detail: [
      'Presented “Deploying Next-Generation AI for Real-Time Fish Biomass Monitoring in Turbid Aquaculture” at the 14th Indian Fisheries & Aquaculture Forum.',
      'The supplied participation and presentation certificate identifies the session theme as Precision Farming, Automation and Digital Innovations in NextGen Aquaculture.',
    ],
    image: {
      src: 'images/conferences/14ifaf-presentation-architecture.jpeg',
      alt: 'Presenting the system architecture at the 14th Indian Fisheries and Aquaculture Forum',
    },
    gallery: [
      {
        src: 'images/conferences/14ifaf-presentation-architecture.jpeg',
        alt: 'Presenting the system architecture at the 14th Indian Fisheries and Aquaculture Forum',
        caption: 'System architecture presentation',
      },
      {
        src: 'images/conferences/14ifaf-presentation-methods.jpeg',
        alt: 'Presenting the experimental setup at the 14th Indian Fisheries and Aquaculture Forum',
        caption: 'Experimental setup presentation',
      },
      {
        src: 'images/conferences/14ifaf-event-portrait.jpeg',
        alt: 'At the 14th Indian Fisheries and Aquaculture Forum in Bhubaneswar',
        caption: '14IFAF, Bhubaneswar',
      },
      {
        src: 'images/conferences/14ifaf-icar-cifa.jpeg',
        alt: 'Outside ICAR-CIFA in Bhubaneswar during the 14th Indian Fisheries and Aquaculture Forum',
        caption: 'ICAR-CIFA, Bhubaneswar',
      },
      {
        src: 'images/documents/14ifaf-participation-presentation-certificate.png',
        alt: '14IFAF certificate of participation and presentation for A. Thakarshi Anand',
        caption: 'Participation certificate',
        document: true,
      },
    ],
    document: {
      src: 'documents/14ifaf-participation-certificate.pdf',
      preview: 'images/documents/14ifaf-participation-presentation-certificate.png',
      alt: '14IFAF certificate of participation and presentation for A. Thakarshi Anand',
      label: 'View participation certificate',
    },
  },
  {
    id: 'icares-2026',
    title: '3rd International Conference on Applied Research in Engineering Sciences (ICARES-2026)',
    context: '10–11 December 2026 · Ramaiah Institute of Technology, Bengaluru',
    summary: 'Two aquaculture research papers listed for the Engineering oral-presentation session.',
    detail: [
      'The ICARES Day 1 programme lists “Machine Learning Techniques for Fish Behaviour Analysis in Aquaculture and Their Research Gaps” (E513), with A. Thakarshi Anand as presenting author.',
      'It also lists “An AI-Driven Telemetry Framework for Non-Destructive Biomass Estimation in Aquaculture Environments” (E514), by C.G. Raghavendra and A. Thakarshi Anand.',
      'Both entries appear in the Engineering oral-presentation programme at AB 507, Level 5. No certificate or event photography has been supplied for this entry.',
    ],
  },
]
