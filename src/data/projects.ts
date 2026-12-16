import type { Project } from './types'

/**
 * Order matters: anything with a screenshot comes first, newest first, then
 * everything else, newest first. `github` is only filled in where a repository
 * actually exists.
 */
export const projects: Project[] = [
  {
    id: 'dayflow-hrms',
    title: 'Dayflow',
    summary:
      'An HR system where attendance, leave and payroll sit on one record, so approving time off shows you what it costs the team.',
    detail:
      'Most small companies run attendance on a spreadsheet, leave over email and payroll somewhere else, and the three never agree. Dayflow keeps them on one set of rows. The part I care about is the coverage check: before HR approves a leave request, the server works out how thin that person’s team gets on each day of the window, who is already signed off, whether the balance covers it and how much notice was given, weighs those into a 0-100 impact score with a plain explanation, and suggests a nearby window that leaves better cover. Payroll then takes loss of pay straight from the attendance table instead of someone reconciling it by hand. Every figure comes from rows already in the database, so the same request always scores the same.',
    tech: ['React', 'Node.js', 'Express', 'SQLite', 'JWT Auth', 'Zod', 'Vite'],
    context: 'Full stack, built solo',
    image: {
      src: 'images/projects/dayflow-coverage-check.png',
      alt: 'The Dayflow coverage check: a pending leave request scored 35 out of 100 with the team availability and the factors behind the score',
    },
    github: 'https://github.com/Zeta-black/Dayflow_HRMS',
  },
  {
    id: 'semicon-restoration',
    title: 'Semiconductor Image Restoration',
    // the repository's own heading, kept intact for the modal
    fullTitle: 'SEMICON 2026 — AI-Driven Semiconductor Image Restoration',
    summary:
      'Cleans up noisy, half-resolution inspection scans and puts the structure back, fast enough to run over a whole batch.',
    detail:
      'The input arrays arrive with speckle noise, Gaussian noise and half the resolution thrown away. The model is a NAFNet, about 25.7K parameters, with PixelShuffle upsampling taking 128x128 back up to 256x256. I trained it with a composite loss rather than plain L1: Charbonnier for pixel fidelity, a Sobel term so edges survive, and an FFT magnitude term to hold on to high frequency detail. On the held out split it reaches 0.747 SSIM and 27.72 dB PSNR, and it clears 400 .npy files in about 2.6 seconds on a T4. Keeping the model small was a deliberate call, since the evaluation runs on an H100 where throughput counts as much as the score.',
    tech: ['Python', 'PyTorch', 'CUDA', 'NVIDIA', 'NumPy', 'OpenCV', 'Google Colab'],
    context: 'Developed for Semicon India 2026.',
    image: {
      src: 'images/projects/semiconductor-image-restoration.jpg',
      alt: 'Three panels: a noisy low resolution input, the restored output from the model, and the ground truth reference',
    },
    github: 'https://github.com/Zeta-black/SEMICON-2026-PS01-Zeta-Black_',
  },
  {
    id: 'fish-biomass',
    title: 'Ornamental Fish Biomass Estimation and Live Monitoring',
    summary:
      'Counts fish from a live camera feed and estimates their biomass without anyone putting a hand in the tank.',
    detail:
      'The pipeline takes a camera feed, runs detection through a YOLO model served over the Roboflow inference API, and turns the boxes into a fish count and a biomass figure. Flask serves it, OpenCV does the preprocessing, and the dashboard fits on one screen with no scrolling, with a drag and drop batch manager for footage captured earlier. We tested it in water clouded up to 142 NTU and with plants partly covering the fish, where the estimate held at 96.3% accuracy.',
    tech: ['Python', 'Flask', 'YOLO', 'Roboflow', 'OpenCV', 'NumPy'],
    context: 'Mini project under Dr. C.G. Raghavendra',
    image: {
      src: 'images/projects/fish-biomass-detection.jpg',
      alt: 'Detection output showing a fish in turbid water with a bounding box, fish count and estimated weight',
    },
    github: 'https://github.com/Zeta-black/Fish-biomass-prediction',
  },
  {
    id: 'sentinel-vision',
    title: 'Sentinel-Vision Pro',
    summary:
      'Finds CCTV cameras that have quietly gone bad, with no labelled dataset to learn from.',
    detail:
      'A camera can keep streaming long after the picture stops being worth anything: lens fogged over, focus drifted, someone knocked it sideways. Sentinel splits every frame into a 5x5 grid and tracks Laplacian variance per cell over time, so one blurred corner reads differently from a scene that simply got dark. That feeds an AI Trust Index, and when the score falls the system sends a Telegram alert with the offending frame attached. It runs on edge hardware and never needs training data.',
    tech: ['Python', 'OpenCV', 'Digital Signal Processing', 'Telegram Bot API', 'SMTP'],
    award: '1st Place',
    context: 'Think AI Ideathon, April 2026',
    image: {
      src: 'images/projects/sentinel-vision-audit.jpg',
      alt: 'Sentinel-Vision Pro audit output: a CCTV frame divided into a 5 by 5 grid with a trust score overlay',
    },
    gallery: [
      {
        src: 'images/hackathons/think-ai-ideathon-award.jpg',
        alt: 'Receiving the first place award at the Think AI Ideathon',
        caption: 'Award ceremony',
      },
      {
        src: 'images/hackathons/think-ai-ideathon-certificate.jpg',
        alt: 'Think AI Ideathon first place certificate',
        caption: 'Certificate',
        document: true,
      },
    ],
    github: 'https://github.com/Zeta-black/zeta-black-alert-system',
  },
  {
    id: 'qbind',
    title: 'Q-BIND Select',
    summary:
      'Searches short peptide designs for computational predictions that favour PET over PE and PP.',
    detail:
      'Q-BIND Select enumerates 1,679,616 short peptide designs against a published Potts-model score, using exhaustive classical search as the proven reference. It also implements an XY-mixer QAOA in exact statevector simulation over the same objective. The project is explicit that its outputs are computational predictions only: no peptide has been synthesised, no quantum hardware is used, and it claims no quantum speedup.',
    tech: ['Python', 'TypeScript', 'React', 'QAOA', 'QUBO'],
    context: 'Q-Hack India 2026 · Grand Finale participant (Top 45 teams)',
    github: 'https://github.com/Zeta-black/qbind',
    document: {
      src: 'documents/q-hack-india-2026-certificate.pdf',
      preview: 'images/documents/q-hack-india-2026-certificate.png',
      alt: 'Quantum Hack India 2026 certificate for Q-BIND Select',
      label: 'View Q-Hack India 2026 certificate',
    },
  },
  {
    id: 'task-planner-api',
    title: 'Student Task and Study Planner API',
    summary:
      'A REST API for coursework deadlines, built the way a production service would be rather than the way a college project usually is.',
    detail:
      'Registration and login on JWT, passwords hashed with bcrypt, and every route scoped so a user can only reach their own rows. Tasks carry a category, priority, status and deadline, with overdue worked out on read. Search, filtering and sorting combine, results paginate, and a dashboard endpoint returns completion rate and overdue counts. The structure is the point: routers stay thin, business logic lives in services, and models sit under both, with Alembic handling migrations and pytest covering the auth and task endpoints against a throwaway database per run.',
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'Pydantic', 'JWT Auth', 'pytest'],
    context: 'Backend practice, built solo',
    github: 'https://github.com/Zeta-black/smart-student-task-planner-api',
  },
  {
    id: 'transport-optimization',
    title: 'AI-Based Smart Public Transport Optimization',
    summary:
      'An allocation model for city buses that reads demand as it happens instead of following a fixed timetable.',
    detail:
      'The point was to stop guessing where buses are needed. Demand signals come from three places: the ticketing app, a request button at the stop itself, and occupancy counts from buses already running. We modelled how allocation would shift across the day from those inputs, and kept the design to things that can sit on top of infrastructure a city already owns. This was a modelling and systems exercise rather than a deployed service.',
    tech: ['AI Systems Design', 'Data Analytics', 'Demand Modelling'],
    award: '1st Place',
    context: 'Strategic Ideathon 2026, BMS College of Engineering',
    gallery: [
      {
        src: 'images/hackathons/strategic-ideathon-bmsce-pitch.jpg',
        alt: 'Presenting the transport optimization idea at BMS College of Engineering',
        caption: 'Pitch',
      },
      {
        src: 'images/hackathons/strategic-ideathon-bmsce-award.jpg',
        alt: 'Receiving the first place award at the Strategic Ideathon, BMSCE',
        caption: 'Award ceremony',
      },
      {
        src: 'images/hackathons/strategic-ideathon-bmsce-certificate.jpg',
        alt: 'Strategic Ideathon 2026 first place certificate',
        caption: 'Certificate',
        document: true,
      },
    ],
  },
  {
    id: 'digit-recognition',
    title: 'Digit Recognition for Digital Interface Analytics',
    summary:
      'Reads handwritten digits off tablet screenshots and scores an entire batch without anyone opening the files.',
    detail:
      'Two halves. OpenCV finds each digit by contour and crops it out, then a CNN trained in TensorFlow and Keras classifies what it finds. The batch side runs preprocessing, inference and a bounding box visualisation across a whole folder of screenshots in one go, which is the part that removed the manual review this was built to replace.',
    tech: ['TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'CNN'],
  },
  {
    id: 'ev-charging',
    title: 'Smart Wireless EV Charging System',
    summary:
      'A wireless charging concept for electric vehicles that also lets cars pass energy between themselves.',
    detail:
      'The concept came together around four pieces: wireless charging pads, vehicle to vehicle energy sharing so a car with charge to spare can help one that is low, solar assistance at the pad, and IoT metering to decide where the energy should go. It was presented as a system concept at IDEA RISE rather than built as hardware.',
    tech: ['IoT', 'Wireless Power Transfer', 'Solar Assistance', 'Energy Management'],
    award: '1st Place',
    context: 'IDEA RISE 2025, MSRIT',
    gallery: [
      {
        src: 'images/hackathons/idea-rise-2025-stage.jpg',
        alt: 'On stage at IDEA RISE 2025 at MSRIT',
        caption: 'On stage',
      },
      {
        src: 'images/hackathons/idea-rise-2025-certificate.jpg',
        alt: 'IDEA RISE 2025 first place certificate',
        caption: 'Certificate',
        document: true,
      },
    ],
  },
  {
    id: 'glare-guard',
    title: 'Glare Guard',
    summary:
      'A windshield that darkens only the patch where oncoming glare is actually coming from.',
    detail:
      'Rather than dimming the whole screen, the windshield is split into sections that can be switched opaque on their own. When strong light comes in from one direction, only the sections in its path go dark and the driver keeps the rest of their view. We built a working prototype over the course of the hackathon and demonstrated it there.',
    tech: ['Embedded Electronics', 'Prototyping', 'Optics'],
    award: 'Best Freshers Team',
    context: 'Hackventure 1.0, MSRIT ACM Student Chapter, December 2024',
    gallery: [
      {
        src: 'images/hackathons/hackventure-2024-team.jpg',
        alt: 'The Glare Guard team at Hackventure 1.0',
        caption: 'Team',
      },
      {
        src: 'images/hackathons/hackventure-2024-certificate.jpg',
        alt: 'Hackventure 1.0 best freshers team certificate',
        caption: 'Certificate',
        document: true,
      },
    ],
  },
]
