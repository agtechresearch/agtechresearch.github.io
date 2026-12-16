import type { ActivityItem, AwardItem, ScholarshipItem } from '../types/content';

export const awards: AwardItem[] = [
  {
    id: 'kofst-2026',
    year: 2026,
    scope: 'National',
    title: '36th Science and Technology Outstanding Paper Award',
    organization:
      'Korean Federation of Science and Technology Societies (KOFST) & Korean Society for Agricultural Machinery (KSAM)',
    recipients: 'Prof. Hyun Kwon Suh (with Hyeonji Park et al.)',
    description:
      'Recognized for scientific excellence and practical engineering impact in developing automated deep learning monitoring systems for multi-stage strawberry growth detection in protected horticulture.',
    relatedPaperTitle:
      'Development and Evaluation of Automated Monitoring Systems for Multi-stage Strawberry Growth Detection Using Advanced Deep Learning Models',
    relatedDoi: 'https://doi.org/10.1007/s42853-025-00282-z',
    featured: true,
  },
  {
    id: 'autonomous-greenhouse-wur',
    year: 2022,
    scope: 'International',
    title: 'International Autonomous Greenhouse Challenge — Finalist / AI Control Team Track Record',
    organization: 'Wageningen University & Research (Netherlands)',
    recipients: 'Prof. Hyun Kwon Suh & International AI Greenhouse Control Team',
    description:
      'Demonstrated data-driven, AI-based autonomous climate and crop management strategies competing on resource-use efficiency, net profit, and sustainable crop production in high-tech greenhouses.',
    featured: true,
  },
];

export const scholarships: ScholarshipItem[] = [
  {
    id: 'seoul-aitech-2026',
    year: 2026,
    program: '2026 Seoul AI Tech Research Fellowship (AI Seoul Tech Scholarship)',
    sponsor: 'Seoul Metropolitan Government & Seoul Scholarship Foundation',
    grantSummary: 'KRW 40M/yr (Ph.D.) · KRW 20M/yr (M.S.)',
    recipients: [
      {
        name: 'Hyeonji Park',
        degree: 'Ph.D. Candidate',
        note: 'Selected for 2 consecutive years, 2025–2026',
      },
      {
        name: 'Yoel Kim',
        degree: 'Ph.D. Student',
      },
      {
        name: 'DoHyeon Lee',
        degree: 'M.S. Student',
      },
    ],
    description:
      'Three AgTech Research Lab graduate researchers were awarded Seoul’s flagship competitive AI fellowship supporting high-impact doctoral and master’s research in agricultural robotics, computer vision, and digital twin simulation.',
  },
  {
    id: 'seoul-aitech-2025',
    year: 2025,
    program: '2025 Seoul AI Tech Research Fellowship (AI Seoul Tech Scholarship)',
    sponsor: 'Seoul Metropolitan Government & Seoul Scholarship Foundation',
    grantSummary: 'KRW 40M/yr Competitive Doctoral Fellowship',
    recipients: [
      {
        name: 'Hyeonji Park',
        degree: 'Ph.D. Student',
      },
    ],
    description:
      'Awarded to outstanding doctoral talent in artificial intelligence and robotics across Seoul research universities to accelerate autonomous agricultural robotics and vision research.',
  },
];

export const activities: ActivityItem[] = [
  {
    id: 'kroc-2026',
    year: 2026,
    date: '2026.02',
    category: 'Conference',
    title: '21st Korea Robotics Society Annual Conference (KRoC 2026)',
    location: 'Alpensia Resort, Pyeongchang, Korea',
    description:
      'Research presentations on quadruped greenhouse navigation, multi-camera melon harvesting vision, autonomous drone strawberry scouting, and RL balance control.',
  },
  {
    id: 'asabe-2025',
    year: 2025,
    date: '2025.07',
    category: 'Conference',
    title: 'ASABE Annual International Meeting Presentations',
    location: 'North America',
    description:
      'International presentations on YOLOv11 Korean melon instance segmentation and Bullet Physics quadruped harvesting transport stability.',
    image: '/images/gallery/asabe-presentation.jpg',
  },
  {
    id: 'chamoe-field-trial',
    year: 2025,
    date: '2025.05',
    category: 'Field & Robotics',
    title: 'Vertical Korean Melon Greenhouse Robotics Field Trial',
    location: 'Gyeongsangbuk-do Smart Greenhouse Testbed',
    description:
      'Field data acquisition and vertical cultivation harvesting experiments conducted in collaboration with GARES.',
    image: '/images/gallery/chamoe-greenhouse-field.jpg',
  },
  {
    id: 'chamoe-lab-robotics',
    year: 2025,
    date: '2025.03',
    category: 'Field & Robotics',
    title: 'Quadruped Harvesting Robot & Vision Testbed',
    location: 'AgTech Research Lab, Sejong University',
    description:
      'Indoor quadruped perception, three-finger gripper prototyping, and multi-sensor RGB-D calibration experiments.',
    image: '/images/gallery/chamoe-robot-lab.jpg',
  },
  {
    id: 'pest-monitoring-trial',
    year: 2024,
    date: '2024.11',
    category: 'Greenhouse & Vision',
    title: 'Automated Smart Trap & Pest Monitoring Deployment',
    location: 'Protected Horticulture Facility',
    description:
      'Real-time insect detection hardware deployment and edge AI vision validation in commercial greenhouses.',
    image: '/images/gallery/pest-monitoring.jpg',
  },
  {
    id: 'sejong-lab-festival',
    year: 2024,
    date: '2024.10',
    category: 'Lab Culture',
    title: 'Sejong University Academic Festival & Lab Showcase',
    location: 'Sejong University Campus, Seoul',
    description:
      'Demonstrating smart agricultural robotics and AI crop vision systems to students, faculty, and campus visitors.',
    image: '/images/gallery/sejong-festival.jpg',
  },
];
