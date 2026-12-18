import type { Alumnus, Member, PIProfile } from '../types/content';

export const piProfile: PIProfile = {
  name: 'Hyun Kwon Suh, Ph.D.',
  koreanName: '서현권',
  title: 'Associate Professor',
  department: 'Department of Integrative Biological Sciences and Industry',
  university: 'Sejong University',
  secondaryRole: 'Founder & CEO, Digilog Inc.',
  photo: '/images/members/suh-hyunkwon.jpg',
  email: 'davidsuh79@sejong.ac.kr',
  phone: '+82-2-3408-3879',
  office: 'Chungmugwan Room 502B, Sejong University',
  bio: 'Dr. Hyun Kwon Suh is an Associate Professor in the Department of Integrative Biological Sciences and Industry at Sejong University (2022–Present), where he directs the AgTech Research Lab, and is the Founder & CEO of Digilog Inc. Prior to joining Sejong University, he served as an Assistant Professor in the Department of Applied Bioscience at Dong-A University (2020–2022), a Research Professor in the Department of Biosystems Machinery Engineering at Chungnam National University, and a Postdoctoral Researcher in AgroFood Robotics & Greenhouse Horticulture at Wageningen University & Research, where he earned his Ph.D. in Biosystems Engineering. His research focuses on agricultural robotics, crop computer vision, and greenhouse energy and microclimate simulation.',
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
      field: 'Agricultural Systems Technology',
      institution: 'Iowa State University',
      country: 'USA',
    },
  ],
  experience: [
    {
      period: '2022.03 – Present',
      role: 'Associate Professor',
      organization: 'Department of Integrative Biological Sciences and Industry, Sejong University',
    },
    {
      period: '2020.05 – Present',
      role: 'Founder & CEO',
      organization: 'Digilog Inc.',
    },
    {
      period: '2020.03 – 2022.02',
      role: 'Assistant Professor',
      organization: 'Department of Applied Bioscience, Dong-A University',
    },
    {
      period: '2018.08 – 2019.09',
      role: 'Research Professor',
      organization: 'Department of Biosystems Machinery Engineering, Chungnam National University',
    },
    {
      period: '2017.03 – 2018.07',
      role: 'Postdoctoral Researcher',
      organization: 'AgroFood Robotics & Greenhouse Horticulture, Wageningen University & Research',
    },
  ],
  links: {
    googleScholar: 'https://scholar.google.com/citations?user=k74yTt8AAAAJ&hl=en',
    orcid: 'https://orcid.org/0000-0003-4771-9365',
    github: 'https://github.com/agtechresearch',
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
    period: '2026.03 – Present',
    photo: '/images/members/kim-yoel.jpg',
    initials: 'YK',
    researchTopics: [
      'Greenhouse Energy Simulation',
      'Crop Growth Modeling',
      'Pest & Disease Detection',
    ],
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
    period: '2024.03 – Present',
    photo: '/images/members/park-hyeonji.jpg',
    initials: 'HP',
    researchTopics: [
      'Agricultural Robotics',
      'Mobile Manipulation & Grasping',
      'Crop Perception',
    ],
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
    photo: '/images/members/ha-seungun.jpg',
    initials: 'SH',
    researchTopics: [
      'Quadruped Robot Navigation',
      'Reinforcement Learning & Sim-to-Real',
      'Autonomous Indoor UAVs',
    ],
    links: {
      github: 'https://github.com/HAYATTO97',
    },
  },
  {
    id: 'soonduk-kwon',
    name: 'SoonDuk Kwon',
    koreanName: '권순덕',
    group: 'phd',
    role: 'Ph.D. Candidate',
    period: '2024.03 – Present',
    photo: '/images/members/kwon-soonduk.jpg',
    initials: 'SK',
    researchTopics: [
      'Agricultural Robotics',
      'Computer Vision',
      'Reinforcement Learning',
      'Computational Fluid Dynamics',
    ],
    links: {
      github: 'https://github.com/juliuskwon',
    },
  },
  {
    id: 'hangyeol-lee',
    name: 'Hangyeol Lee',
    koreanName: '이한결',
    group: 'phd',
    role: 'Ph.D. Student',
    period: 'Starting 2027.03',
    photo: '/images/members/lee-hangyeol.jpg',
    initials: 'HL',
    researchTopics: [
      'Robotic Manipulation',
      'Motion Planning & Reachability',
    ],
    links: {
      github: 'https://github.com/tivorhee',
    },
  },

  // Master's Students (3)
  {
    id: 'dongseok-shin',
    name: 'DongSeok Shin',
    koreanName: '신동석',
    group: 'masters',
    role: 'M.S. Student',
    period: '2025.03 – Present',
    photo: '/images/members/shin-dongseok.jpg',
    initials: 'DS',
    researchTopics: [
      'Computer Vision',
      'Robot Vision in Agriculture',
      'On-Device Optimization',
    ],
    links: {
      website: 'https://elasmobranches.github.io/',
      github: 'https://github.com/elasmobranches',
      orcid: 'https://orcid.org/0009-0008-2413-8537',
    },
  },
  {
    id: 'dohyeon-lee',
    name: 'DoHyeon Lee',
    koreanName: '이도현',
    group: 'masters',
    role: 'M.S. Student',
    period: '2025.03 – Present',
    photo: '/images/members/lee-dohyeon.jpg',
    initials: 'DL',
    researchTopics: [
      'Agricultural Robotics',
      'BEV & 3D Scene Perception',
      'Data Engine',
      'On-Device Deployment',
    ],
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
    period: '2026.09 – Present',
    photo: '/images/members/park-hyeongjin.jpg',
    initials: 'HP',
    researchTopics: [
      'Robotic Manipulation & Simulation',
      'Crop & Peduncle Perception',
      'Agricultural AI Systems',
    ],
    links: {
      github: 'https://github.com/Hyeongjiin',
    },
  },

  // Undergraduate Students (4)
  {
    id: 'hyungseo-jun',
    name: 'Hyungseo Jun',
    koreanName: '전형서',
    group: 'undergrad',
    role: 'Undergraduate Student',
    period: '2024.08 – Present',
    photo: '/images/members/jeon-hyeongseo.jpg',
    initials: 'HJ',
    researchTopics: [
      'Autonomous Indoor UAVs',
      'Visual Servoing',
    ],
    links: {
      website: 'https://muruk.kr/research/',
      github: 'https://github.com/erichyengseojun',
    },
  },
  {
    id: 'yejin-kim',
    name: 'Yejin Kim',
    koreanName: '김예진',
    group: 'undergrad',
    role: 'Undergraduate Student',
    period: '2026.07 – Present',
    initials: 'YK',
    researchTopics: [
      'Crop Image Analysis',
      'Deep Learning',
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
    role: 'Undergraduate Student',
    period: '2026.09 – Present',
    initials: 'MK',
    researchTopics: [
      'Plant Growth Data Analysis',
      'Machine Learning',
    ],
    links: {
      github: 'https://github.com/meamseo',
    },
  },
  {
    id: 'wonho-lee',
    name: 'Wonho Lee',
    koreanName: '이원호',
    group: 'undergrad',
    role: 'Undergraduate Student',
    period: '2026.07 – Present',
    initials: 'WL',
    researchTopics: [
      'Robotic Hardware & CAD Design',
      'Mobile Robot Navigation',
    ],
  },

  // Staff (1)
  {
    id: 'dahyun-park',
    name: 'Dahyun Park',
    koreanName: '박다현',
    group: 'staff',
    role: 'Research Administrative Assistant',
    period: '2022.08 – Present',
    photo: '/images/members/park-dahyun.jpg',
    initials: 'DP',
    researchTopics: [],
  },
];

export const alumni: Alumnus[] = [
  {
    id: 'juyeon-ahn',
    name: 'Ju Yeon Ahn',
    koreanName: '안주연',
    degree: 'M.S.',
    cohort: 'Class of 2023',
    period: '2021.09 – 2023.08',
    photo: '/images/members/ahn-juyeon.jpg',
    initials: 'JA',
    researchTopic: 'Time-Series Forecasting of Greenhouse Environments and Crop Growth',
    currentPosition:
      'Gyeonggi-do Agricultural Research & Extension Services (GARES)',
    links: {
      linkedin: 'https://www.linkedin.com/in/%EC%A3%BC%EC%97%B0-%EC%95%88-841b91214/',
    },
  },
];
