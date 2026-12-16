/** Name, headline, links and the About copy. Edit here, nowhere else. */

export const profile = {
  name: 'Thakarshi Anand A',
  /** rendered as two lines in the hero */
  nameLines: ['Thakarshi', 'Anand A'],
  headline: 'Final year ECE at Ramaiah Institute of Technology, Bengaluru',
  focus: 'Computer Vision · Deep Learning · Backend · Embedded Systems',

  about: [
    "Hi, I'm Thakarshi. I'm a final year ECE student at Ramaiah Institute of Technology in Bengaluru. Most of my work sits between computer vision and the backend that serves it.",
    'A lot of that has been image processing and model training, including work on image restoration and object detection, and I co-authored a research paper alongside it.',
    "The other half of my time goes to backend engineering. I completed an AI/ML internship at Spotnxt building FastAPI services, I built and still maintain ARTINU, and I put together Dayflow, an HR system that works out what a leave request will cost a team before anyone approves it. Along the way I've placed first at three ideathons.",
  ],

  photo: {
    src: 'images/profile/thakarshi-profile.jpg',
    alt: 'Portrait of Thakarshi Anand A',
  },

  links: {
    github: 'https://github.com/Zeta-black',
    linkedin: 'https://linkedin.com/in/thakarshianand',
    email: 'mailto:thakarshianand@gmail.com',
    emailLabel: 'thakarshianand@gmail.com',
  },

  /** Replace public/resume/resume.pdf and this keeps working. */
  resume: {
    path: 'resume/resume.pdf',
    filename: 'Thakarshi_Anand_A_Resume.pdf',
  },
} as const
