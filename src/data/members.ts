import type { Alumnus, Member, PIProfile } from '../types/content';

export const piProfile: PIProfile = {
  name: 'Hyun Kwon Suh, Ph.D.',
  koreanName: '서현권',
  title: 'Associate Professor / Principal Investigator',
  department: 'Department of Integrative Biological Sciences and Industry',
  university: 'Sejong University',
  secondaryRole: 'Founder & CEO, Digilog Inc.',
  photo: '/images/members/suh-hyunkwon.jpg',
  email: 'davidsuh79@sejong.ac.kr',
  phone: '+82-2-3408-3879',
  office: 'Chungmugwan Room 502B, Sejong University',
  bio: 'Dr. Hyun Kwon Suh is an Associate Professor in the Department of Integrative Biological Sciences and Industry at Sejong University, where he directs the AgTech Research Lab, and serves as Founder & CEO of Digilog Inc. He received his Ph.D. in Biosystems Engineering from Wageningen University & Research in the Netherlands and subsequently worked as a Postdoctoral Researcher in Wageningen’s Greenhouse Technology Group. His research bridges physical AI, quadruped harvesting robotics, 3D and deep computer vision, and thermodynamic greenhouse simulation to realize autonomous, resource-efficient horticulture.',
  researchInterests: [
    'Agricultural Robotics & Physical AI',
    '3D & Deep Learning Crop Vision',
    'Greenhouse Energy & Microclimate Simulation',
    'Autonomous Climate Control & Digital Twins',
    'Precision Horticulture & Smart Sensing Systems',
  ],
  education: [
    {
      degree: 'Ph.D.',
      field: 'Biosystems Engineering',
      institution: 'Wageningen University & Research',
      country: 'Netherlands',
    },
    {
      degree: 'M.S.',
      field: 'Biosystems Engineering',
      institution: 'Seoul National University',
      country: 'Republic of Korea',
    },
    {
      degree: 'B.S.',
      field: 'Biosystems & Agricultural Engineering',
      institution: 'Iowa State University / Seoul National University',
      country: 'USA / Republic of Korea',
    },
  ],
  experience: [
    {
      period: '2020 – Present',
      role: 'Associate / Assistant Professor',
      organization: 'Department of Integrative Biological Sciences and Industry, Sejong University',
    },
    {
      period: 'Present',
      role: 'Founder & CEO',
      organization: 'Digilog Inc.',
    },
    {
      period: '2019 – 2020',
      role: 'Director',
      organization: 'A-Net',
    },
    {
      period: '2018',
      role: 'Research Professor',
      organization: 'Chungnam National University',
    },
    {
      period: '2017 – 2018',
      role: 'Postdoctoral Researcher',
      organization: 'Greenhouse Technology Group, Wageningen University & Research',
    },
  ],
  links: {
    googleScholar: 'https://scholar.google.com/citations?user=k74yTt8AAAAJ&hl=en',
    orcid: 'https://orcid.org/0000-0003-4771-9365',
    github: 'https://github.com/agtechlab',
  },
};

export const members: Member[] = [
  // Ph.D. Students (5)
  {
    id: 'yoel-kim',
    name: 'Yoel Kim',
    koreanName: '김요엘',
    group: 'phd',
    role: 'Ph.D. Student',
    period: 'M.S. 2023.02 – 2025.02 · Ph.D. 2025.03 – Present',
    photo: '/images/members/kim-yoel.jpg',
    initials: 'YK',
    researchTopics: [
      'Greenhouse Energy Simulation (EnergyPlus / GreenLight)',
      'Time-Series Forecasting',
    ],
    highlights: ['2026 Seoul AI Tech Fellow'],
    links: {
      github: 'https://github.com/longtailedtit',
    },
  },
  {
    id: 'hyeonji-park',
    name: 'Hyeonji Park',
    koreanName: '박현지',
    group: 'phd',
    role: 'Ph.D. Candidate',
    period: 'M.S. 2022.02 – 2024.02 · Ph.D. 2024.03 – Present',
    photo: '/images/members/park-hyeonji.jpg',
    initials: 'HP',
    researchTopics: [
      'Quadruped Robot Navigation',
      'Robotic Gripper Design',
      'Crop Vision',
      'Reinforcement Learning',
    ],
    highlights: ['2025 & 2026 Seoul AI Tech Fellow (2-yr Consecutive)'],
    links: {
      github: 'https://github.com/HyeonJi-P',
      linkedin: 'https://www.linkedin.com/in/hyeonji-park-498a13252/',
    },
  },
  {
    id: 'seungun-ha',
    name: 'SeungUn Ha',
    koreanName: '하승운',
    group: 'phd',
    role: 'Ph.D. Student',
    period: '2025.03 – Present',
    initials: 'SH',
    researchTopics: [
      'Robotics Simulation',
      'Computer Vision',
      'Machine Learning',
    ],
  },
  {
    id: 'hangyeol-lee-phd',
    name: 'Hangyeol Lee',
    koreanName: '이한결',
    group: 'phd',
    role: 'Ph.D. Student',
    period: 'Present',
    initials: 'HL',
    researchTopics: [
      'Agricultural Robotics',
      'Physical AI & Perception',
    ],
  },
  {
    id: 'soonduk-kwon',
    name: 'SoonDuk Kwon',
    koreanName: '권순덕',
    group: 'phd',
    role: 'Ph.D. Student',
    period: '2024.01 – Present',
    initials: 'SK',
    researchTopics: [
      'Agricultural Robotics',
      'Computer Vision',
      'Reinforcement Learning',
      'Computational Fluid Dynamics (CFD)',
    ],
  },

  // Master's Students (3)
  {
    id: 'dongseok-shin',
    name: 'DongSeok Shin',
    koreanName: '신동석',
    group: 'masters',
    role: 'M.S. Student',
    period: 'Intern 2024.01 · M.S. 2025.02 – Present',
    photo: '/images/members/shin-dongseok.jpg',
    initials: 'DS',
    researchTopics: [
      'Semantic Segmentation',
      'Vision-Based Environment Perception for Quadruped Robots',
    ],
    links: {
      github: 'https://github.com/elasmobranches',
    },
  },
  {
    id: 'dohyeon-lee',
    name: 'DoHyeon Lee',
    koreanName: '이도현',
    group: 'masters',
    role: 'M.S. Student',
    period: 'Intern 2023.11 · M.S. 2025.03 – Present',
    photo: '/images/members/lee-dohyeon.jpg',
    initials: 'DL',
    researchTopics: [
      'Agricultural Computer Vision',
      'Instance Segmentation',
      'Pest & Crop Monitoring',
    ],
    highlights: ['2026 Seoul AI Tech Fellow'],
    links: {
      github: 'https://github.com/editdiary',
    },
  },
  {
    id: 'hyeongjin-park',
    name: 'Hyeongjin Park',
    koreanName: '박형진',
    group: 'masters',
    role: 'M.S. Student',
    period: 'Present',
    initials: 'HP',
    researchTopics: [
      'Robotics Simulation (Isaac Sim)',
      'Agricultural AI & Data Systems',
    ],
    links: {
      github: 'https://github.com/Hyeongjiin',
    },
  },

  // Undergraduate Researchers (4)
  {
    id: 'hyeongseo-jeon',
    name: 'Hyeongseo Jeon',
    koreanName: '전형서',
    group: 'undergrad',
    role: 'Undergraduate Researcher',
    period: '2024.08 – Present',
    photo: '/images/members/jeon-hyeongseo.jpg',
    initials: 'HJ',
    researchTopics: [
      'Autonomous Drone Navigation',
      'Agricultural Vision',
    ],
    links: {
      github: 'https://github.com/erichyengseojun',
    },
  },
  {
    id: 'hangyeol-lee-undergrad',
    name: 'Hangyeol Lee',
    koreanName: '이한결',
    group: 'undergrad',
    role: 'Undergraduate Researcher',
    period: 'Present',
    initials: 'HL',
    researchTopics: [
      'Smart Agriculture',
      'Agricultural Robotics & AI',
    ],
  },
  {
    id: 'yejin-kim',
    name: 'Yejin Kim',
    koreanName: '김예진',
    group: 'undergrad',
    role: 'Undergraduate Researcher',
    period: 'Present',
    initials: 'YK',
    researchTopics: [
      'Deep Learning Crop Vision',
      'Generative Models for Plant Growth & Disease',
    ],
    links: {
      github: 'https://github.com/eain1220-cell',
    },
  },
  {
    id: 'minseo-kang',
    name: 'Minseo Kang',
    koreanName: '강민서',
    group: 'undergrad',
    role: 'Undergraduate Researcher',
    period: 'Present',
    initials: 'MK',
    researchTopics: [
      'Smart Agriculture',
      'Computer Vision & Data Analytics',
    ],
    links: {
      github: 'https://github.com/meamseo',
    },
  },

  // Staff (1)
  {
    id: 'dahyun-park',
    name: 'Dahyun Park',
    koreanName: '박다현',
    group: 'staff',
    role: 'Research Administrative Specialist',
    period: '2022.08 – Present',
    photo: '/images/members/park-dahyun.jpg',
    initials: 'DP',
    researchTopics: [
      'R&D Project Administration',
      'Laboratory Operations',
    ],
  },
];

export const alumni: Alumnus[] = [
  {
    id: 'ju-yeon-ahn',
    name: 'Ju Yeon Ahn',
    koreanName: '안주연',
    degree: 'M.S.',
    cohort: 'Class of 2023',
    period: '2021.08 – 2023.08',
    photo: '/images/members/ahn-juyeon.jpg',
    initials: 'JA',
    researchTopic: 'Time-Series Forecasting in Smart Greenhouses',
    currentPosition: 'Researcher, Gyeonggi-do Agricultural Research & Extension Services (GARES)',
    links: {
      linkedin: 'https://www.linkedin.com/in/주연-안-841b91214/',
    },
  },
];
