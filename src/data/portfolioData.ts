const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export type SectionId =
  | 'home'
  | 'projects'
  | 'events'
  | 'certificates'
  | 'hackathons';

export type PatternVariant =
  | 'architectural-grid'
  | 'blueprint-dots'
  | 'radial-meridian'
  | 'topographic-contours'
  | 'constellation-mesh';

export interface SectionMeta {
  id: SectionId;
  index: string;
  label: string;
  shortTitle: string;
  sceneryTitle: string;
  sceneryImage: string;
  pattern: PatternVariant;
  tintOverlay: string;
  surfaceBg: string;
  accentHex: string;
  accentSoftBg: string;
  patternStroke: string;
  vistaScrim: string;
}

export interface BuildStage {
  step: string;
  phase: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  year: string;
  title: string;
  purpose: string;
  category: 'DevOps & Cloud' | 'Full-Stack' | 'Frontend';
  collaboration: string;
  summary: string;
  personalContribution: string;
  learning: string;
  technologies: string[];
  highlights: string[];
  buildStages: BuildStage[];
  image?: string;
  images?: string[];
  previewVideo?: string;
  fullVideoUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface EventItem {
  id: string;
  date: string;
  title: string;
  role: string;
  location: string;
  summary: string;
  reflection: string;
  takeaways: string[];
  images: string[];
  imageFit?: 'cover' | 'contain';
}

export interface ClubExperience {
  id: string;
  organization: string;
  role: string;
  description: string;
}

export interface CertificateItem {
  id: string;
  date: string;
  title: string;
  issuer: string;
  group: 'Academic Awards' | 'Technical Certifications';
  track: 'Academic Awards' | 'Cloud & Linux' | 'Networking & Dev';
  focus: string;
  summary: string;
  image: string;
  documentUrl: string;
}

export interface HackathonItem {
  id: string;
  date: string;
  event: string;
  projectName: string;
  tagline: string;
  institution: string;
  teamContext: string;
  summary: string;
  contribution: string;
  learning: string;
  technologies: string[];
  highlights: string[];
  buildStages: BuildStage[];
  images: string[];
}

export interface TechCraftItem {
  id: string;
  name: string;
  category: 'Software & Web' | 'Cloud & DevOps' | 'Infrastructure';
  appliedIn: string;
  context: string;
  targetSection: SectionId;
}

export interface JourneyMilestone {
  month: string;
  title: string;
  detail: string;
  targetSection: SectionId;
}

export interface JourneyYear {
  year: string;
  theme: string;
  summary: string;
  milestones: JourneyMilestone[];
}

export const SECTIONS: SectionMeta[] = [
  {
    id: 'home',
    index: '01',
    label: 'Home',
    shortTitle: 'Overview & Profile',
    sceneryTitle: 'Morning Coastal Terrace',
    sceneryImage: assetUrl('/src/assets/images/scenery_home_terrace_1796621884295.jpg'),
    pattern: 'architectural-grid',
    tintOverlay: 'from-[#EFF5FF]/25 via-[#F3F7FE]/72 to-[#F3F7FE]',
    surfaceBg: '#F3F7FE',
    accentHex: '#2563EB',
    accentSoftBg: '#E4EEFF',
    patternStroke: '#BFD3F6',
    vistaScrim: 'from-[#0E1E40]/65 via-[#1D4ED8]/18 to-transparent',
  },
  {
    id: 'projects',
    index: '02',
    label: 'Projects',
    shortTitle: 'Selected Works',
    sceneryTitle: 'Harbor Glass Conservatory',
    sceneryImage: assetUrl(
      '/src/assets/images/scenery_projects_conservatory_1796621885165.jpg'
    ),
    pattern: 'blueprint-dots',
    tintOverlay: 'from-[#ECF8F6]/25 via-[#F1F9F8]/74 to-[#F1F9F8]',
    surfaceBg: '#F1F9F8',
    accentHex: '#0D9488',
    accentSoftBg: '#DCF5F1',
    patternStroke: '#AEDAD4',
    vistaScrim: 'from-[#0B2E33]/68 via-[#0D9488]/18 to-transparent',
  },
  {
    id: 'events',
    index: '03',
    label: 'Events',
    shortTitle: 'Leadership & Community',
    sceneryTitle: 'Sunlit Civic Courtyard',
    sceneryImage: assetUrl(
      '/src/assets/images/scenery_events_courtyard_1796621887485.jpg'
    ),
    pattern: 'radial-meridian',
    tintOverlay: 'from-[#FFF6EE]/25 via-[#FDF7F2]/75 to-[#FDF7F2]',
    surfaceBg: '#FDF7F2',
    accentHex: '#C2592B',
    accentSoftBg: '#FCE8DC',
    patternStroke: '#E8CBB8',
    vistaScrim: 'from-[#361E14]/65 via-[#C2592B]/18 to-transparent',
  },
  {
    id: 'certificates',
    index: '04',
    label: 'Certificates',
    shortTitle: 'Awards & Credentials',
    sceneryTitle: 'Hilltop Archive Observatory',
    sceneryImage: assetUrl(
      '/src/assets/images/scenery_certificates_observatory_1796621886970.jpg'
    ),
    pattern: 'topographic-contours',
    tintOverlay: 'from-[#F3F0FF]/25 via-[#F6F4FD]/76 to-[#F6F4FD]',
    surfaceBg: '#F6F4FD',
    accentHex: '#4F46E5',
    accentSoftBg: '#E9E6FD',
    patternStroke: '#C9C2F0',
    vistaScrim: 'from-[#1B1745]/68 via-[#4F46E5]/20 to-transparent',
  },
  {
    id: 'hackathons',
    index: '05',
    label: 'Hackathons',
    shortTitle: 'Applied Innovation',
    sceneryTitle: 'Twilight Bridge & Lighthouse',
    sceneryImage: assetUrl(
      '/src/assets/images/scenery_hackathons_lighthouse_1796621895501.jpg'
    ),
    pattern: 'constellation-mesh',
    tintOverlay: 'from-[#FFF0F6]/28 via-[#FDF2F7]/76 to-[#FDF2F7]',
    surfaceBg: '#FDF2F7',
    accentHex: '#BE185D',
    accentSoftBg: '#FCE4EF',
    patternStroke: '#F0BDD4',
    vistaScrim: 'from-[#3F1028]/68 via-[#BE185D]/20 to-transparent',
  },
];

export const PROFILE = {
  fullName: 'Alicia Low Hew Yin',
  displayName: 'Alicia Low',
  role: 'Information Technology Student · Republic Polytechnic',
  headline: 'Building useful things with code, shaped for the people who depend on them.',
  subtext:
    'Diploma in Information Technology student focused on full-stack web development, cloud architecture, and DevOps automation—turning practical problems into clean, dependable software.',
  quote:
    'I enjoy understanding how technology works behind the scenes and finding ways to make it more useful for the people who depend on it.',
  aboutParagraphs: [
    'Through projects, hackathons, certifications, and internship experience, I have developed skills across software development, cloud technologies, networking, and enterprise IT while learning how technology can solve real-world problems.',
    'Beyond code, leadership programmes, peer facilitation, and community workshops have sharpened how I communicate technical concepts clearly and collaborate across diverse teams.',
  ],
  internship: {
    title: 'MIS Intern — Enterprise IT Operations',
    summary:
      'Supported enterprise IT operations across company offices and restaurant outlets, troubleshooting hardware and software issues, preparing user devices, maintaining POS and printer systems, and improving landlord sales reporting processes through testing and automation efforts.',
  },
  currentDirection:
    "Through my internship and project experience, I discovered that I enjoy solving technical problems and building solutions that can improve users' daily experiences. My current focus is strengthening my software engineering skills while continuing to explore cloud technologies, enterprise systems, and AI-powered solutions.",
  email: 'alicialowhy@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/alicia-low-hew-yin/',
  githubUrl: 'https://github.com/allie123413/alicia-portfolio',
  admissionPortfolioPdf: assetUrl(
    '/assets/aistudio/Alicia_Low_Portfolio_Finalist_0bd3b256.pdf'
  ),
  milestones: [
    { value: '04', label: 'Academic Awards', detail: 'Scholarship, Diploma & Module Prizes' },
    { value: '07', label: 'Industry Certs', detail: 'AWS, Cisco, Red Hat & Python' },
    { value: '04', label: 'Featured Projects', detail: 'AXER FYP, Docker DevOps & Full-Stack' },
    { value: '02', label: 'Dell Hackathons', detail: 'Astery 2026 & AuraCare 2025' },
  ],
  skillGroups: [
    {
      title: 'Software & Web',
      items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Python', 'Node.js', 'Express', 'MySQL', 'Expo Go'],
    },
    {
      title: 'Cloud & DevOps',
      items: ['AWS EC2', 'AWS S3', 'AWS VPC', 'Docker', 'GitHub Actions', 'Linux'],
    },
    {
      title: 'Infrastructure',
      items: ['Routing', 'Switching', 'Wireless', 'Network Automation', 'Troubleshooting'],
    },
    {
      title: 'How I Work',
      items: ['User-Focused Problem Solving', 'Team Collaboration', 'Adaptability', 'Clear Communication'],
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'axer-fyp',
    year: '2026',
    title: 'AXER — Cloud-Native Event Lead Platform (FYP)',
    purpose:
      'Built to help event teams capture, route and follow up on leads more efficiently during large-scale events.',
    category: 'Full-Stack',
    collaboration: 'Final Year Project (FYP) · Team of 3',
    summary:
      'An AI-assisted, offline-tolerant mobile lead capture and automated routing platform built for the Dell Technologies Forum. Booth representatives scan lead QR codes, log interaction notes, receive AI-recommended receiving teams and follow-up actions via Groq, and route leads cleanly across cloud-native microservices.',
    personalContribution:
      'Designed and built the Ionic React (TypeScript) mobile UI across role views, containerised frontend and backend services with Docker, configured and deployed 3 services (frontend, backend, Prometheus) on AWS EKS, automated Android APK builds, S3 publishing, and Capgo OTA updates via GitHub Actions CD, and wrote Vitest unit and Cypress end-to-end tests.',
    learning:
      'This project taught me that building the application is only one part of software engineering. Deploying, testing, maintaining and updating the system reliably were just as important as developing the features themselves.',
    technologies: [
      'Ionic React',
      'TypeScript',
      'Capacitor',
      'Docker',
      'AWS EKS & S3',
      'Capgo OTA',
      'GitHub Actions',
      'MongoDB',
      'Vitest & Cypress',
    ],
    highlights: [
      'Built mobile interfaces for QR lead capture, AI routing recommendations, receiving team follow-ups, and admin management',
      'Deployed containerised frontend, backend, and Prometheus observability services onto an AWS EKS Kubernetes cluster',
      'Automated Android APK builds, Amazon S3 publishing, and instant Capgo over-the-air updates through GitHub Actions',
      'Added Vitest frontend unit tests, Cypress end-to-end tests, and supporting delete-lead & password-recovery APIs',
    ],
    buildStages: [
      {
        step: '01',
        phase: 'Analysis & Planning',
        detail:
          'Mapped Dell event lead-capture bottlenecks, authored the project Gantt schedule, and produced Use Case Diagrams and specifications for Lead, Booth Rep, Receiving Team, and Admin roles.',
      },
      {
        step: '02',
        phase: 'Ionic React Mobile UI',
        detail:
          'Designed and implemented responsive TypeScript/Ionic React interfaces with Capacitor for Android BYOD support, offline-ready lead workflows, and AI routing previews.',
      },
      {
        step: '03',
        phase: 'Docker, AWS EKS & Capgo CD',
        detail:
          'Created frontend/backend Dockerfiles, wrote EKS Kubernetes manifests deploying 3 services on AWS, and built GitHub Actions pipelines for APK builds, S3 hosting, and Capgo OTA updates.',
      },
      {
        step: '04',
        phase: 'Automated Testing & Delivery',
        detail:
          'Built Vitest unit tests, Cypress end-to-end test suites, and password-recovery/delete APIs to validate end-to-end reliability before final evaluation.',
      },
    ],
    images: [
      assetUrl('/portfolio-media/projects/axer-architecture.jpg'),
      assetUrl('/portfolio-media/projects/axer-booth-capture.jpg'),
      assetUrl('/portfolio-media/projects/axer-ai-routing.jpg'),
      assetUrl('/portfolio-media/projects/axer-receiving-team.jpg'),
    ],
  },
  {
    id: 'game-deployment-docker',
    year: '2026',
    title: 'Game Deployment with Docker',
    purpose:
      'Built to automate game deployment and create a consistent environment across development and production systems.',
    category: 'DevOps & Cloud',
    collaboration: 'DevOps Project',
    summary:
      'Containerised and deployed a game application using Docker, then paired it with GitHub Actions to establish a repeatable, automated deployment workflow in a Linux environment.',
    personalContribution:
      'Authored the container configuration, automated build-and-deploy workflow steps via GitHub Actions, and diagnosed Linux container runtime and networking issues.',
    learning:
      'I learnt that deployment problems are often caused by configuration and environment differences rather than the application itself. Using Docker helped me understand the importance of consistency across development and production environments.',
    technologies: ['Docker', 'Linux', 'GitHub Actions'],
    highlights: [
      'Containerised a game application using Docker to guarantee environment consistency across hosts',
      'Automated deployment pipelines via GitHub Actions to eliminate repetitive manual steps',
      'Troubleshot container runtime and Linux system-level configuration issues end to end',
    ],
    buildStages: [
      {
        step: '01',
        phase: 'Environment Audit',
        detail:
          'Mapped runtime dependencies and Linux host requirements so the game server could run identically across machines.',
      },
      {
        step: '02',
        phase: 'Docker Containerisation',
        detail:
          'Packaged the application into a reproducible Docker image with clean port exposure and isolated filesystem layers.',
      },
      {
        step: '03',
        phase: 'CI/CD Automation',
        detail:
          'Built GitHub Actions workflows to automatically build, verify, and deploy updates without manual server steps.',
      },
      {
        step: '04',
        phase: 'Linux Debugging & Launch',
        detail:
          'Diagnosed container networking and system permissions in Linux to achieve reliable, repeatable deployments.',
      },
    ],
    image: assetUrl('/portfolio-media/projects/project-devops.png'),
  },
  {
    id: 'food-ordering-web-app',
    year: '2025',
    title: 'Food Ordering Web Application',
    purpose:
      'Built to simplify online food ordering and menu management through a single web platform.',
    category: 'Full-Stack',
    collaboration: 'Group Project',
    summary:
      'A collaborative full-stack online food ordering platform featuring user authentication, dynamic menu browsing, shopping cart management, favourites, order confirmation, and administrative menu controls.',
    personalContribution:
      'Engineered core inventory and ordering workflows—including add-to-cart, order confirmation, the favourites (heart) feature, and the admin interface for adding new menu items.',
    learning:
      'Working in a team taught me the importance of planning database structures and integrating features early. Small changes made by one member could affect other parts of the system, so communication and coordination were just as important as coding.',
    technologies: ['Node.js', 'Express', 'MySQL', 'CSS'],
    highlights: [
      'Built inventory-linked add-to-cart and order confirmation flows backed by MySQL',
      'Implemented the user favourites (heart) feature for quick return ordering',
      'Created the admin menu-item creation interface to manage live catalog entries',
    ],
    buildStages: [
      {
        step: '01',
        phase: 'Scope & Schema Design',
        detail:
          'Aligned team features around user login, relational menu/inventory tables in MySQL, and clear customer vs. admin flows.',
      },
      {
        step: '02',
        phase: 'Cart & Favourites Logic',
        detail:
          'Implemented inventory-aware add-to-cart actions, order confirmation endpoints, and the favourites (heart) feature.',
      },
      {
        step: '03',
        phase: 'Admin Menu Management',
        detail:
          'Built the admin form and Express routes to insert new menu items cleanly into the live MySQL catalog.',
      },
      {
        step: '04',
        phase: 'Integration & Demo',
        detail:
          'Tested end-to-end ordering flows with teammates, refined UI navigation, and recorded the live walkthrough demo.',
      },
    ],
    previewVideo: assetUrl('/portfolio-media/projects/project-food-preview.mov'),
    fullVideoUrl: 'https://allie123413.github.io/Portfolio/NormalProject.mp4',
  },
  {
    id: 'drama-recommendation-website',
    year: '2025',
    title: 'Drama Discovery Website',
    purpose:
      'Built to organise and share drama recommendations through a clean and accessible browsing experience.',
    category: 'Frontend',
    collaboration: 'Individual Project',
    summary:
      'An independently designed and developed content-sharing website created to publish curated drama recommendations and personal reviews in an approachable, structured layout.',
    personalContribution:
      'Handled concept, visual hierarchy, responsive CSS architecture, and iterative layout refinements based on reader clarity.',
    learning:
      'As my first independent web project, I learnt how design decisions affect the user experience. Clear layouts, readable content and responsive design were just as important as making the website function correctly.',
    technologies: ['HTML5', 'CSS3', 'Responsive Design'],
    highlights: [
      'Designed and built an independent content-sharing site from scratch',
      'Curated structured drama reviews and recommendation categories for easy discovery',
      'Iteratively improved typography, spacing, and mobile responsiveness',
    ],
    buildStages: [
      {
        step: '01',
        phase: 'Content Architecture',
        detail:
          'Organised curated drama picks, genres, and personal reviews so visitors could browse recommendations effortlessly.',
      },
      {
        step: '02',
        phase: 'Semantic Layout & Styling',
        detail:
          'Crafted clean HTML5 structure and custom CSS grids/flexbox layouts with clear reading hierarchy.',
      },
      {
        step: '03',
        phase: 'Iterative UX Polish',
        detail:
          'Refined spacing, visual balance, and responsive breakpoints across desktop and mobile screens.',
      },
      {
        step: '04',
        phase: 'Live Hosting',
        detail:
          'Deployed the finished site publicly on Render so readers could explore reviews anytime.',
      },
    ],
    image: assetUrl('/portfolio-media/projects/project-drama.png'),
    liveUrl: 'https://drama-app-3o6j.onrender.com/',
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'capcut-workshop',
    date: '8–9 April 2026',
    title: 'CapCut Enrichment Workshop',
    role: 'Student Facilitator',
    location: 'Woodland Green Primary School',
    summary:
      'Facilitated a two-day enrichment workshop for Primary 4 students, guiding them step by step through video editing fundamentals in CapCut so every student could create their own short video independently.',
    reflection:
      'Teaching younger learners sharpened my ability to break down technical workflows into plain, approachable steps while adapting patiently to different learning speeds. This experience showed me that technical knowledge becomes much more valuable when I can explain it clearly to others.',
    takeaways: [
      'Strengthened clear technical communication and live facilitation',
      'Developed patience and adaptability across varied learning styles',
      'Simplified multi-step editing tools into intuitive hands-on guidance',
    ],
    images: [assetUrl('/portfolio-media/events/capcut.jpg')],
  },
  {
    id: 'sylp-programme',
    date: '2025–2026',
    title: 'Singapore Young Leaders Programme (SYLP)',
    role: 'Selected Polytechnic Participant',
    location: 'NYC Leaders Course & Polytechnic Forum',
    summary:
      'Nominated by lecturers to represent Republic Polytechnic in the Singapore Young Leaders Programme, attending the NYC Leaders Course and Polytechnic Forum alongside student leaders from across Singapore.',
    reflection:
      'Collaborating with peers from different polytechnics broadened how I evaluate real-world challenges and built confidence voicing structured ideas in high-energy discussions. It helped me become more comfortable contributing my ideas in unfamiliar environments.',
    takeaways: [
      'Collaborated across diverse inter-polytechnic teams',
      'Developed critical and creative thinking on national issues',
      'Built confidence contributing thoughtfully in group forums',
    ],
    images: [
      assetUrl('/portfolio-media/events/sylp-1.jpg'),
      assetUrl('/portfolio-media/events/sylp-2.jpg'),
    ],
  },
  {
    id: 'freshstart-orientation',
    date: '2025 & 2026',
    title: 'FreshStart & School Orientation',
    role: 'Student Leader & Guide',
    location: 'Republic Polytechnic',
    summary:
      'Supported FreshStart and Orientation programmes across two consecutive years, welcoming incoming freshmen and helping them navigate campus life and new study routines.',
    reflection:
      'Supporting freshmen during orientation taught me the importance of being approachable and patient. Simple guidance and encouragement can make a big difference when someone is adjusting to a new environment.',
    takeaways: [
      'Strengthened group leadership and on-the-ground coordination',
      'Practised clear, reassuring communication under busy schedules',
      'Helped incoming cohorts settle smoothly into polytechnic life',
    ],
    images: [
      assetUrl('/portfolio-media/events/freshstart.jpg'),
      assetUrl('/portfolio-media/events/orientation.jpg'),
    ],
  },
  {
    id: 'sgnog12-conference',
    date: 'September 2025',
    title: 'SGNOG12 Network Operators Conference',
    role: 'Student Attendee',
    location: 'One Farrer Hotel, Singapore',
    summary:
      'Attended the Singapore Network Operators Group (SGNOG12) conference, exploring real-world infrastructure engineering topics including Ultra Ethernet Transport and modern fibre optics.',
    reflection:
      'Seeing classroom networking concepts applied at national and carrier scale deepened my appreciation for resilient infrastructure engineering. It also strengthened my interest in how large-scale systems are designed and maintained.',
    takeaways: [
      'Gained exposure to industry-scale Ultra Ethernet and optical networking',
      'Connected academic CCNA concepts to production network operations',
      'Sparked stronger motivation to learn beyond the core syllabus',
    ],
    images: [assetUrl('/portfolio-media/events/conference.jpg')],
  },
  {
    id: 'peer-support-level-1',
    date: 'September 2025',
    title: 'Level 1 Peer Support Training',
    role: 'Certified Peer Supporter',
    location: 'Republic Polytechnic',
    summary:
      'Completed formal Level 1 Peer Support training and applied active listening and empathy skills directly while supporting freshmen throughout orientation.',
    reflection:
      'Learning to listen attentively before jumping to solutions made me both a better teammate and a more thoughtful software builder. It taught me that listening and understanding others are important skills in both teamwork and technology roles.',
    takeaways: [
      'Developed structured active listening and empathy habits',
      'Strengthened supportive one-on-one communication',
      'Applied peer care principles directly during freshman onboarding',
    ],
    images: [assetUrl('/portfolio-media/events/peer-support.png')],
    imageFit: 'contain',
  },
  {
    id: 'mendaki-python-workshop',
    date: 'June 2024',
    title: 'Mendaki Python Programming Workshop',
    role: 'Volunteer Facilitator',
    location: 'Community Outreach, Singapore',
    summary:
      'Volunteered as a small-group facilitator during a Mendaki Python workshop, guiding students through foundational coding exercises, answering debugging questions, and keeping learners engaged.',
    reflection:
      'Teaching basic Python concepts to beginners reinforced my own understanding of programming. I also learnt how to explain technical concepts in simpler ways when someone is learning them for the first time. It strengthened my confidence in explaining technical concepts and helping others learn new skills.',
    takeaways: [
      'Reinforced core Python fundamentals through mentoring',
      'Adapted explanations on the fly for first-time coders',
      'Cultivated patience and approachable debugging habits',
    ],
    images: [assetUrl('/portfolio-media/events/mendaki-python.png')],
    imageFit: 'contain',
  },
];

export const CLUB_EXPERIENCES: ClubExperience[] = [
  {
    id: 'soi-club',
    organization: 'School of Infocomm Club',
    role: 'Girls in Tech Committee Member & RP Student Leader',
    description:
      'Supported the club President as part of the Girls in Tech committee while serving as an RP Student Leader—completing peer support training, supporting FreshStart and Orientation programmes, and facilitating CapCut and Python outreach workshops.',
  },
  {
    id: 'service-learning-club',
    organization: 'Service Learning Club',
    role: 'Active Community Volunteer',
    description:
      'Participated in environmental clean-ups and inclusive community activities alongside individuals with intellectual disabilities, and learnt foundational sign language through a dedicated session led by a Deaf speaker.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'lee-foundation-scholarship',
    date: 'October 2026',
    title: 'Lee Foundation Scholarship',
    issuer: 'Republic Polytechnic Academic Awards',
    group: 'Academic Awards',
    track: 'Academic Awards',
    focus: 'Academic Excellence & Merit Scholarship',
    summary:
      'Awarded the prestigious Lee Foundation Scholarship at Republic Polytechnic in recognition of sustained academic distinction, character, and active student contributions.',
    image: assetUrl('/portfolio-media/certs/lee-foundation-scholarship.jpg'),
    documentUrl: assetUrl('/portfolio-media/certs/lee-foundation-scholarship.pdf'),
  },
  {
    id: 'module-prize-ai',
    date: 'March 2026',
    title: 'Module Prize — IT Service Operations with AI',
    issuer: 'Republic Polytechnic Academic Awards',
    group: 'Academic Awards',
    track: 'Academic Awards',
    focus: 'Top Academic Performance (AY2025)',
    summary:
      'Recognised with the Republic Polytechnic Module Prize for outstanding academic performance in Academic Year 2025 for IT Service Operations with AI.',
    image: assetUrl('/portfolio-media/certs/module-prize-ai.jpg'),
    documentUrl: assetUrl('/portfolio-media/certs/module-prize-ai.pdf'),
  },
  {
    id: 'diploma-prize-2025',
    date: 'June 2025',
    title: 'Diploma Prize Award',
    issuer: 'Republic Polytechnic',
    group: 'Academic Awards',
    track: 'Academic Awards',
    focus: 'Overall Cohort Academic Excellence',
    summary:
      'Recognised for consistent academic performance and active participation throughout my diploma studies.',
    image: assetUrl('/portfolio-media/certs/diploma-prize.png'),
    documentUrl: assetUrl('/portfolio-media/certs/diploma-prize.pdf'),
  },
  {
    id: 'directors-roll-2024',
    date: 'Sem 1 & 2, 2024',
    title: "Director's Roll of Honour",
    issuer: 'School of Infocomm (SOI-DIT)',
    group: 'Academic Awards',
    track: 'Academic Awards',
    focus: 'Top 10% Cohort Standing',
    summary:
      "Achieved a place on the Director's Roll of Honour by maintaining top 10% academic performance within the Diploma in Information Technology cohort across Semesters 1 and 2.",
    image: assetUrl('/portfolio-media/certs/directors-roll.png'),
    documentUrl: assetUrl('/portfolio-media/certs/directors-roll.pdf'),
  },
  {
    id: 'devnet-associate',
    date: 'February 2026',
    title: 'DevNet Associate',
    issuer: 'Cisco Networking Academy',
    group: 'Technical Certifications',
    track: 'Networking & Dev',
    focus: 'Networking & Automation',
    summary:
      'Built practical proficiency automating network workflows using REST APIs and Python alongside software-defined networking fundamentals.',
    image: assetUrl('/portfolio-media/certs/devnet.png'),
    documentUrl: assetUrl('/portfolio-media/certs/devnet.pdf'),
  },
  {
    id: 'aws-cloud-architecting',
    date: 'February 2026',
    title: 'AWS Academy Graduate — Cloud Architecting',
    issuer: 'AWS Academy',
    group: 'Technical Certifications',
    track: 'Cloud & Linux',
    focus: 'Cloud Architecture',
    summary:
      'Gained hands-on experience designing secure, resilient, and scalable cloud architectures across core AWS services including EC2, S3, and VPC.',
    image: assetUrl('/portfolio-media/certs/aws-academy.png'),
    documentUrl: assetUrl('/portfolio-media/certs/aws-academy.pdf'),
  },
  {
    id: 'ccna-srwe',
    date: 'January 2026',
    title: 'CCNA: Switching, Routing & Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    group: 'Technical Certifications',
    track: 'Networking & Dev',
    focus: 'Enterprise Networking',
    summary:
      'Developed hands-on command configuring, securing, and troubleshooting switched, routed, and wireless network topologies.',
    image: assetUrl('/portfolio-media/certs/ccna.png'),
    documentUrl: assetUrl('/portfolio-media/certs/ccna.pdf'),
  },
  {
    id: 'redhat-rh134',
    date: 'August 2025',
    title: 'Red Hat System Administration II (RH134)',
    issuer: 'Red Hat Academy',
    group: 'Technical Certifications',
    track: 'Cloud & Linux',
    focus: 'Advanced Linux Administration',
    summary:
      'Strengthened enterprise Linux administration skills with focus on advanced storage, security configuration, and shell automation workflows.',
    image: assetUrl('/portfolio-media/certs/redhat-rh134.png'),
    documentUrl: assetUrl('/portfolio-media/certs/redhat-rh134.pdf'),
  },
  {
    id: 'redhat-rh124',
    date: 'July 2025',
    title: 'Red Hat System Administration I (RH124)',
    issuer: 'Red Hat Academy',
    group: 'Technical Certifications',
    track: 'Cloud & Linux',
    focus: 'Linux Fundamentals',
    summary:
      'Mastered core Linux administration fundamentals including filesystem management, permissions, service configuration, and system troubleshooting.',
    image: assetUrl('/portfolio-media/certs/redhat-rh124.png'),
    documentUrl: assetUrl('/portfolio-media/certs/redhat-rh124.pdf'),
  },
  {
    id: 'aws-fundamentals',
    date: 'July 2025',
    title: 'AWS Fundamentals',
    issuer: 'Amazon Web Services',
    group: 'Technical Certifications',
    track: 'Cloud & Linux',
    focus: 'Cloud Foundations',
    summary:
      'Learned the core AWS services and cloud concepts that form the foundation for scalable and reliable cloud solutions.',
    image: assetUrl('/portfolio-media/certs/aws-fundamentals.png'),
    documentUrl: assetUrl('/portfolio-media/certs/aws-fundamentals.pdf'),
  },
  {
    id: 'pcep-python',
    date: 'January 2025',
    title: 'PCEP — Entry-Level Python Programmer',
    issuer: 'Python Institute',
    group: 'Technical Certifications',
    track: 'Networking & Dev',
    focus: 'Python Programming',
    summary:
      'Demonstrated foundational Python programming skills, including control flow, functions, data structures, and problem-solving using code.',
    image: assetUrl('/portfolio-media/certs/pcep.png'),
    documentUrl: assetUrl('/portfolio-media/certs/pcep.png'),
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'astery-dell-2026',
    date: '2026',
    event: 'Dell InnovateFest 2026',
    projectName: 'Astery',
    tagline: 'Guiding their light, growing their voice.',
    institution: 'Republic Polytechnic Team',
    teamContext: 'Cross-Discipline Mobile & AI Solution',
    summary:
      'A communication-support mobile application built for non-speaking teens (ages 13–18). Its Smart Scan feature uses photos of the surroundings to suggest context-appropriate phrases played aloud, paired with 4-level Practice Scenarios, Buddy Points mascot rewards, English/Chinese/Malay translation, and a live-location Emergency SOS alert to caregivers.',
    contribution:
      'Contributed directly to frontend engineering and accessible UI design using TypeScript and Expo Go, collaborating closely with teammates building the Node.js/Express backend, Red Hat OpenShift deployment, Llama Vision pipeline, and LibreTranslate services.',
    learning:
      'User needs must guide every design choice. Working on Astery taught me that a feature is only valuable if it is usable and accessible to the people it is intended for. It pushed me to think beyond functionality and focus on creating something that could genuinely support users in real-world situations. This experience strengthened my interest in building technology that is both practical and inclusive.',
    technologies: [
      'TypeScript',
      'Expo Go',
      'Node.js / Express',
      'Red Hat OpenShift',
      'Llama Vision AI',
      'LibreTranslate',
    ],
    highlights: [
      'Built low-friction mobile flows for Smart Scan photo-to-phrase speech and one-tap Quick Access tiles',
      'Included 4-level Practice Scenarios, Buddy Points star mascot rewards, and English/Chinese/Malay voice translation',
      'Integrated a hold-to-send Emergency SOS feature sharing medical details and live location with caregivers',
    ],
    buildStages: [
      {
        step: '01',
        phase: 'Empathy & Problem Framing',
        detail:
          'Focused on teens aged 13–18 facing real-life communication breakdowns in fast-paced community settings, guided by SPD mentor feedback.',
      },
      {
        step: '02',
        phase: 'Accessible Mobile UI Design',
        detail:
          'Designed calm, high-clarity screens with large touch targets for Smart Scan, Practice Scenarios, Buddy Points, multi-language phrases, and Emergency SOS.',
      },
      {
        step: '03',
        phase: 'TypeScript & Expo Go Build',
        detail:
          'Implemented interactive frontend components in TypeScript and Expo Go connected to Node.js/Express on Red Hat OpenShift, Llama Vision, and LibreTranslate.',
      },
      {
        step: '04',
        phase: 'Usability Reflection',
        detail:
          'Evaluated every interaction through the lens of accessibility, response speed, and real-world confidence for teen users.',
      },
    ],
    images: [
      assetUrl('/assets/aistudio/Screenshot_2026-12-04_121325_b0ec9a50.png'),
      assetUrl('/portfolio-media/hackathons/astery-smart-scan.jpg'),
      assetUrl('/portfolio-media/hackathons/astery-practice.jpg'),
      assetUrl('/portfolio-media/hackathons/astery-buddy-points.jpg'),
      assetUrl('/portfolio-media/hackathons/astery-translation.jpg'),
      assetUrl('/portfolio-media/hackathons/astery-sos.jpg'),
      assetUrl('/portfolio-media/hackathons/astery-architecture.jpg'),
    ],
  },
  {
    id: 'auracare-dell-2025',
    date: 'August – September 2025',
    event: 'Dell InnovateFest 2025',
    projectName: 'AuraCare',
    tagline: 'Practical digital support designed to lighten caregiver stress.',
    institution: 'Republic Polytechnic Team',
    teamContext: 'Team of 5 · Industry Panel Pitch',
    summary:
      'Represented Republic Polytechnic in this cross-republic innovation challenge. Collaborated in a five-member team to conceive and build AuraCare—an application focused on reducing daily stress faced by caregivers—and pitched our technical solution directly to industry panels.',
    contribution:
      'Co-developed the core problem framing, user workflow prototype, and technical architecture presentation delivered live on stage before Dell industry panelists.',
    learning:
      'A meaningful application starts with understanding the people it is designed for. Through AuraCare, I learnt the importance of listening to users before proposing solutions, while also strengthening my teamwork, problem-solving, and confidence presenting ideas to industry professionals. It showed me how technology can be used to reduce everyday challenges faced by caregivers.',
    technologies: ['Product Prototyping', 'User-Centered Design', 'Technical Pitching'],
    highlights: [
      'Represented Republic Polytechnic in the cross-republic innovation challenge',
      'Designed a caregiver-centered application workflow from discovery to working prototype in a team of 5',
      'Delivered a live technical presentation and Q&A before Dell industry judges',
    ],
    buildStages: [
      {
        step: '01',
        phase: 'Caregiver Discovery',
        detail:
          'Identified daily burnout triggers and coordination hurdles faced by caregivers balancing work and care.',
      },
      {
        step: '02',
        phase: 'Solution Concepting',
        detail:
          'Collaborated across a five-member team to shape AuraCare around practical stress-reduction workflows.',
      },
      {
        step: '03',
        phase: 'Rapid Prototype Sprint',
        detail:
          'Translated user journeys into a cohesive application prototype ready for technical walkthrough.',
      },
      {
        step: '04',
        phase: 'Industry Panel Pitch',
        detail:
          'Represented Republic Polytechnic on stage, presenting technical decisions and handling live Q&A from Dell judges.',
      },
    ],
    images: [
      assetUrl('/portfolio-media/events/dell-stage.jpg'),
      assetUrl('/portfolio-media/events/dell-talk.jpg'),
    ],
  },
];

export const TECH_CRAFT_ITEMS: TechCraftItem[] = [
  {
    id: 'typescript-expo',
    name: 'TypeScript, Ionic React & Expo',
    category: 'Software & Web',
    appliedIn: 'AXER (FYP) & Astery — Dell InnovateFest 2026',
    context:
      'Built cross-platform mobile interfaces for AXER’s Dell event lead workflows and Astery’s Smart Scan & AAC screens.',
    targetSection: 'projects',
  },
  {
    id: 'nodejs-express',
    name: 'Node.js & Express',
    category: 'Software & Web',
    appliedIn: 'Food Ordering App & AXER (FYP)',
    context:
      'Engineered server routes for add-to-cart, order confirmation, favourites, admin catalog controls, and AXER testing APIs.',
    targetSection: 'projects',
  },
  {
    id: 'mysql',
    name: 'MySQL & MongoDB',
    category: 'Software & Web',
    appliedIn: 'Food Ordering App & AXER (FYP)',
    context:
      'Worked with relational MySQL ordering schemas and cloud-hosted MongoDB Atlas collections in full-stack applications.',
    targetSection: 'projects',
  },
  {
    id: 'python',
    name: 'Python (PCEP)',
    category: 'Software & Web',
    appliedIn: 'PCEP Cert, DevNet & Mendaki Workshop',
    context:
      'Certified in Python fundamentals, applied to Cisco DevNet API automation, and taught to youth learners.',
    targetSection: 'certificates',
  },
  {
    id: 'html-css-js',
    name: 'HTML, CSS, Vitest & Cypress',
    category: 'Software & Web',
    appliedIn: 'AXER (FYP), Drama Website & Portfolio',
    context:
      'Crafted responsive web layouts and authored automated Vitest unit tests and Cypress end-to-end tests.',
    targetSection: 'projects',
  },
  {
    id: 'docker-actions',
    name: 'Docker, Kubernetes & GitHub Actions',
    category: 'Cloud & DevOps',
    appliedIn: 'AXER (FYP) & Game Deployment with Docker',
    context:
      'Containerised apps, wrote AWS EKS Kubernetes manifests, and automated APK builds, S3 uploads, Capgo OTA updates, and CI/CD.',
    targetSection: 'projects',
  },
  {
    id: 'aws-cloud',
    name: 'AWS (EKS, EC2, S3, VPC)',
    category: 'Cloud & DevOps',
    appliedIn: 'AXER (FYP) & AWS Cloud Architecting',
    context:
      'Deployed 3 microservices on AWS EKS with S3 distribution alongside cloud architecting across EC2, S3, and VPC.',
    targetSection: 'projects',
  },
  {
    id: 'redhat-linux',
    name: 'Linux (Red Hat RH124 & RH134)',
    category: 'Cloud & DevOps',
    appliedIn: 'Red Hat Certifications & Docker DevOps',
    context:
      'Configured Linux services, storage, permissions, shell automation, and container troubleshooting.',
    targetSection: 'certificates',
  },
  {
    id: 'cisco-networking',
    name: 'Cisco CCNA & DevNet',
    category: 'Infrastructure',
    appliedIn: 'CCNA SRWE, DevNet & SGNOG12',
    context:
      'Configured routing, switching, wireless networks, and REST API-driven network automation.',
    targetSection: 'certificates',
  },
  {
    id: 'enterprise-it',
    name: 'Enterprise IT & Operations',
    category: 'Infrastructure',
    appliedIn: 'MIS Internship & Module Prize (AI Ops)',
    context:
      'Supported multi-site office & outlet hardware/AV/connectivity and monitored daily Sales & GL CSV feeds.',
    targetSection: 'home',
  },
];

export const JOURNEY_YEARS: JourneyYear[] = [
  {
    year: '2024',
    theme: 'Foundations & First Outreach',
    summary:
      'Built strong programming fundamentals at Republic Polytechnic, earned top-10% cohort standing, and began facilitating community coding workshops.',
    milestones: [
      {
        month: 'Jun 2024',
        title: 'Mendaki Python Workshop Facilitator',
        detail: 'Guided youth learners through foundational Python programming concepts.',
        targetSection: 'events',
      },
      {
        month: 'Sem 1 & 2',
        title: "Director's Roll of Honour",
        detail: 'Ranked within the top 10% of the SOI-DIT cohort across both semesters.',
        targetSection: 'certificates',
      },
    ],
  },
  {
    year: '2025',
    theme: 'Full-Stack Builds, Linux & First Hackathon',
    summary:
      'Expanded into full-stack Node.js/MySQL development, Linux & AWS cloud certifications, peer leadership, and pitching AuraCare at Dell InnovateFest.',
    milestones: [
      {
        month: 'Jan – Aug',
        title: 'PCEP, AWS Fundamentals & Red Hat RH124/RH134',
        detail: 'Earned four foundational industry certifications across Python, cloud, and Linux.',
        targetSection: 'certificates',
      },
      {
        month: 'Jun 2025',
        title: 'Diploma Prize Award',
        detail: 'Recognised for consistent academic excellence across semesters.',
        targetSection: 'certificates',
      },
      {
        month: 'Aug – Sep',
        title: 'AuraCare — Dell InnovateFest 2025 & SGNOG12',
        detail: 'Represented Republic Polytechnic on stage and attended SGNOG12 networking conference.',
        targetSection: 'hackathons',
      },
      {
        month: '2025',
        title: 'Food Ordering Web App & Drama Website',
        detail:
          'Developed a full-stack food ordering platform with inventory, cart, and admin management features alongside an independent responsive website.',
        targetSection: 'projects',
      },
    ],
  },
  {
    year: '2026',
    theme: 'DevOps, AI Accessibility & Merit Scholarship',
    summary:
      'Combined cloud/network automation certifications, Docker CI/CD, Astery mobile UI engineering, MIS enterprise internship, and Republic Polytechnic’s Lee Foundation Scholarship.',
    milestones: [
      {
        month: 'Jan – Feb',
        title: 'CCNA, DevNet Associate & AWS Cloud Architecting',
        detail: 'Completed three advanced networking, automation, and cloud architecture credentials.',
        targetSection: 'certificates',
      },
      {
        month: 'Mar 2026',
        title: 'Module Prize — IT Service Operations with AI',
        detail: 'Top academic performance in AY2025 for IT Service Operations with AI.',
        targetSection: 'certificates',
      },
      {
        month: '2026',
        title: 'AXER Cloud-Native FYP & Docker DevOps',
        detail:
          'Built Ionic React mobile UI, AWS EKS microservices, Capgo OTA CI/CD, and automated Vitest/Cypress testing.',
        targetSection: 'projects',
      },
      {
        month: '2026',
        title: 'Astery — Dell InnovateFest 2026',
        detail:
          'Engineered accessible TypeScript/Expo Go UI for Smart Scan, Practice Scenarios, translation, and Emergency SOS.',
        targetSection: 'hackathons',
      },
      {
        month: 'Oct 2026',
        title: 'Lee Foundation Scholarship & SYLP Leadership',
        detail:
          'Awarded the Lee Foundation Scholarship in recognition of academic performance, while contributing to SYLP and CapCut outreach initiatives.',
        targetSection: 'certificates',
      },
    ],
  },
];

export const HACKATHON_CLOSING_QUOTE =
  'AuraCare and Astery showed me that software is not only about writing code. It is also about understanding who the solution is for and whether it can genuinely help.';
