import type {
  AwardItem,
  MilestoneItem,
  ScholarshipItem,
} from '../types/content';

export const awards: AwardItem[] = [
  {
    id: 'kofst-2026',
    year: 2026,
    date: '2026.09',
    scope: 'National',
    title: '36th Science and Technology Outstanding Paper Award',
    organization:
      'Korean Federation of Science and Technology Societies (KOFST) & Korean Society for Agricultural Machinery (KSAM)',
    recipients: 'Prof. Hyun Kwon Suh',
    description:
      'Awarded to Prof. Hyun Kwon Suh by KOFST (recommended by KSAM) on September 30, 2026 for the Journal of Biosystems Engineering paper co-authored with Hyeonji Park, Nala Shin, Yoel Kim, and collaborators on multi-stage strawberry growth monitoring.',
    relatedPaperTitle:
      'Development and Evaluation of Automated Monitoring Systems for Multi-stage Strawberry Growth Detection Using Advanced Deep Learning Models',
    relatedDoi: 'https://doi.org/10.1007/s42853-025-00282-z',
    featured: true,
  },
  {
    id: 'ksam-2026-best-presentation',
    year: 2026,
    date: '2026.05',
    scope: 'National',
    title: 'Best Presentation Award — 2026 KSAM Spring Conference',
    organization: 'Korean Society for Agricultural Machinery (KSAM)',
    recipients:
      'DongSeok Shin, Hyeonji Park, SeungUn Ha, DoHyeon Lee, Yoel Kim, Hyeongjin Park, Chang Hyeon Baek, Prof. Hyun Kwon Suh',
    description:
      'Best Presentation Award for "An Empirical Study on Class-Wise Effects of Pseudo-Depth Fusion in Greenhouse Navigation Segmentation."',
    relatedPaperTitle:
      'An Empirical Study on Class-Wise Effects of Pseudo-Depth Fusion in Greenhouse Navigation Segmentation',
    featured: true,
  },
];

export const scholarships: ScholarshipItem[] = [
  {
    id: 'seoul-aitech-2026',
    year: 2026,
    date: '2026.10',
    program: '2026 AI Seoul Tech Research Scholarship',
    sponsor: 'Seoul Metropolitan Government & Seoul Future Foundation',
    grantSummary: 'KRW 40M/yr (Ph.D.) · KRW 20M/yr (M.S.)',
    recipients: [
      {
        name: 'Hyeonji Park',
        degree: 'Ph.D. Candidate',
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
      'Three graduate researchers in the lab were selected for the 2026 AI Seoul Tech Research Scholarship supporting graduate research in agricultural robotics, computer vision, and greenhouse modeling.',
    linkUrl:
      'https://pr.sejong.ac.kr/news/people/student.do?mode=view&articleNo=895330&article.offset=20&articleLimit=10',
    linkLabel: 'Sejong News',
  },
  {
    id: 'seoul-aitech-2025',
    year: 2025,
    date: '2025.09',
    program: '2025 AI Seoul Tech Graduate Scholarship',
    sponsor: 'Seoul Metropolitan Government & Seoul Scholarship Foundation',
    grantSummary: 'Graduate Research Scholarship (Ph.D. & M.S.)',
    recipients: [
      {
        name: 'Hyeonji Park',
        degree: 'Ph.D. Student',
      },
      {
        name: 'Yoel Kim',
        degree: 'M.S. Student',
      },
      {
        name: 'SeungUn Ha',
        degree: 'Ph.D. Student',
      },
      {
        name: 'DongSeok Shin',
        degree: 'M.S. Student',
        note: 'Representative Scholar Speaker',
      },
      {
        name: 'DoHyeon Lee',
        degree: 'M.S. Student',
      },
    ],
    description:
      'Five graduate researchers in the lab (Hyeonji Park, Yoel Kim, SeungUn Ha, DongSeok Shin, and DoHyeon Lee) were selected for the 2025 AI Seoul Tech Graduate Scholarship supporting graduate research in agricultural robotics and greenhouse vision, with DongSeok Shin serving as the representative scholar speaker.',
  },
];

export const milestones: MilestoneItem[] = [
  // ============================================================================
  // 2026
  // ============================================================================
  {
    id: 'milestone-ksbec-2026',
    year: 2026,
    date: '2026.11',
    category: 'Domestic Conference',
    location: 'Muan, Korea',
    title: '2026 KSBEC Autumn Conference',
    legacyIds: [
      'milestone-ksbec-2026-group',
      'milestone-ksbec-2026-sprout-ai',
      'milestone-ksbec-2026-peduncle',
      'milestone-ksbec-2026-pest-trap',
      'milestone-ksbec-2026-gazebo',
    ],
    images: [
      {
        src: '/images/gallery/ksbec-2026-muan-group.jpg',
        caption: 'Lab researchers at KSBEC 2026',
      },
      {
        src: '/images/gallery/ksbec-2026-muan-poster-park-hyeonji.jpg',
        caption: 'Poster P-054 (Sprout-AI) — Hyeonji Park',
      },
      {
        src: '/images/gallery/ksbec-2026-muan-poster-quadruped-park-hyeonji.jpg',
        caption: 'Poster P-055 (Quadruped harvesting motion) — Hyeonji Park',
      },
      {
        src: '/images/gallery/ksbec-2026-muan-poster-park-hyeongjin.jpg',
        caption: 'Poster P-056 (Peduncle cutting workspace) — Hyeongjin Park',
      },
      {
        src: '/images/gallery/ksbec-2026-muan-poster-kim-yoel.jpg',
        caption: 'Poster P-027 (Off-grid pest monitoring) — Yoel Kim',
      },
      {
        src: '/images/gallery/ksbec-2026-muan-poster-shin-dongseok.jpg',
        caption: 'Poster P-027 (Off-grid pest monitoring) — DongSeok Shin',
      },
      {
        src: '/images/gallery/ksbec-2026-muan-poster-ha-seungun.jpg',
        caption: 'Poster P-160 (Gazebo quadruped simulator) — SeungUn Ha',
      },
    ],
  },
  {
    id: 'milestone-seoul-aitech-2026',
    year: 2026,
    date: '2026.10',
    category: 'Scholarship',
    title: 'Three Researchers Selected for 2026 AI Seoul Tech Research Scholarship',
    organization: 'Seoul Metropolitan Government & Seoul Future Foundation',
    people: ['Hyeonji Park (Ph.D.)', 'Yoel Kim (Ph.D.)', 'DoHyeon Lee (M.S.)'],
    description:
      'Selected for the 2026 AI Seoul Tech Research Scholarship (KRW 40M/yr Ph.D., KRW 20M/yr M.S.).',
    linkUrl:
      'https://pr.sejong.ac.kr/news/people/student.do?mode=view&articleNo=895330&article.offset=20&articleLimit=10',
    linkLabel: 'Sejong News',
    featured: true,
  },
  {
    id: 'milestone-kofst-award-2026',
    year: 2026,
    date: '2026.09',
    category: 'Award & Honor',
    title: '36th Science and Technology Outstanding Paper Award',
    organization: 'KOFST & Korean Society for Agricultural Machinery (KSAM)',
    people: ['Prof. Hyun Kwon Suh'],
    description:
      'Awarded by KOFST (recommended by KSAM) for the Journal of Biosystems Engineering paper on multi-stage strawberry growth monitoring.',
    linkUrl: 'https://doi.org/10.1007/s42853-025-00282-z',
    linkLabel: 'Awarded Paper (DOI)',
    featured: true,
  },
  {
    id: 'milestone-cigr-2026',
    year: 2026,
    date: '2026.06',
    category: 'International Conference',
    location: 'Turin, Italy',
    title: 'CIGR–EurAgEng World Congress 2026',
    legacyIds: [
      'milestone-cigr-2026-oral',
      'milestone-cigr-2026-posters',
      'milestone-cigr-2026-energyplus',
      'milestone-cigr-2026-uav-apriltag',
    ],
    images: [
      {
        src: '/images/gallery/cigr-2026-turin-oral.jpg',
        caption: 'Oral presentation (Edge DLA perception) — DoHyeon Lee',
      },
      {
        src: '/images/gallery/cigr-2026-turin-poster.jpg',
        caption:
          'Poster ID 740 (Behavior Tree harvesting) — DoHyeon Lee & SeungUn Ha',
      },
      {
        src: '/images/gallery/cigr-2026-turin-poster-kim-yoel.jpg',
        caption: 'Poster ID 721 (Crop–EnergyPlus co-simulation) — Yoel Kim',
      },
      {
        src: '/images/gallery/cigr-2026-turin-poster-jeon-hyeongseo.jpg',
        caption: 'Poster ID 774 (AprilTag UAV alignment) — Hyeongseo Jeon',
      },
    ],
  },
  {
    id: 'milestone-icra-2026-chamdog',
    year: 2026,
    date: '2026.06',
    category: 'International Conference',
    location: 'Vienna, Austria',
    title: 'IEEE ICRA 2026 Workshop on Agricultural Robotics',
    linkUrl: 'https://agrifoodroboticsworkshop.wordpress.com/icra2026/',
    linkLabel: 'Workshop',
    images: [
      {
        src: '/images/gallery/icra-2026-vienna.jpg',
        caption: 'ChamDog quadruped harvesting robot workshop poster',
      },
    ],
  },
  {
    id: 'milestone-agtech-expo-2026-cheongju',
    year: 2026,
    date: '2026.06',
    category: 'Field & Robotics',
    location: 'Cheongju, Korea',
    title: '2026 Agricultural Technology Expo',
    images: [
      {
        src: '/images/gallery/agtech-expo-2026-cheongju-chamdog-suh.jpg',
        caption: 'ChamDog quadruped harvesting robot demonstration',
      },
    ],
  },
  {
    id: 'milestone-nexton-uav-2026',
    year: 2026,
    date: '2026.05',
    category: 'Field & Robotics',
    location: 'Korea',
    title: 'Indoor Vertical Farm Autonomous UAV Trials',
    images: [
      {
        src: '/images/home/nexton-smartfarm-uav.jpg',
        caption: 'Autonomous quadrotor UAV in multi-tier strawberry aisles',
      },
    ],
  },
  {
    id: 'milestone-ksam-2026-best-presentation',
    year: 2026,
    date: '2026.05',
    category: 'Award & Honor',
    title: 'Best Presentation Award — 2026 KSAM Spring Conference',
    organization: 'Korean Society for Agricultural Machinery (KSAM)',
    people: [
      'DongSeok Shin',
      'Hyeonji Park',
      'SeungUn Ha',
      'DoHyeon Lee',
      'Yoel Kim',
      'Hyeongjin Park',
      'Prof. Hyun Kwon Suh',
    ],
    description:
      'Awarded for "An Empirical Study on Class-Wise Effects of Pseudo-Depth Fusion in Greenhouse Navigation Segmentation" (Poster P4-1).',
    featured: true,
  },
  {
    id: 'milestone-kisp-2026-byeonsan',
    year: 2026,
    date: '2026.03',
    category: 'Domestic Conference',
    location: 'Byeonsan, Korea',
    title: '2026 Korean Society for Plant Image Science (KSPIS) Conference',
    images: [
      {
        src: '/images/gallery/kisp-2026-byeonsan-group.jpg',
        caption: 'Lab researchers at KSPIS 2026 plenary hall',
      },
    ],
  },
  {
    id: 'milestone-kroc-2026',
    year: 2026,
    date: '2026.02',
    category: 'Domestic Conference',
    location: 'Pyeongchang, Korea',
    title: '21st Korea Robotics Society Annual Conference (KRoC 2026)',
    legacyIds: [
      'milestone-kroc-2026-multitask',
      'milestone-kroc-2026-multicam',
      'milestone-kroc-2026-uav',
    ],
    images: [
      {
        src: '/images/gallery/kroc-2026-robotics.jpg',
        caption: 'Poster WP4-8 (RL quadruped balance control) — Hyeonji Park',
      },
      {
        src: '/images/gallery/kroc-2026-pyeongchang-poster-shin-dongseok.jpg',
        caption:
          'Poster FP1-5 (Multi-task depth & segmentation) — DongSeok Shin',
      },
      {
        src: '/images/gallery/kroc-2026-pyeongchang-poster-lee-dohyeon.jpg',
        caption:
          'Poster WP2-14 (Multi-camera melon perception) — DoHyeon Lee',
      },
      {
        src: '/images/gallery/kroc-2026-pyeongchang-poster-ha-seungun.jpg',
        caption:
          'Poster FP1-7 (Indoor UAV & strawberry detection) — SeungUn Ha',
      },
    ],
  },
  {
    id: 'milestone-roscon-kr-2026',
    year: 2026,
    date: '2026.01',
    category: 'Domestic Conference',
    location: 'Pangyo, Korea',
    title: 'ROSCon KR 2026',
    images: [
      {
        src: '/images/gallery/roscon-kr-2026-pangyo-workshop.jpg',
        caption:
          'Leader–follower arm teleoperation workshop — DongSeok Shin & SeungUn Ha',
      },
    ],
  },

  // ============================================================================
  // 2025
  // ============================================================================
  {
    id: 'milestone-tech-transfer-tl-2025-052',
    year: 2025,
    date: '2025.12',
    category: 'Patent & Tech Transfer',
    title:
      'Industry Technology Transfer — Edge BEV Mapping & Object Detection for Quadruped Harvesting',
    subtitle: 'Contract No. TL-2025-052 (Royalty Licensing Agreement)',
    organization:
      'Sejong University Industry-Academic Cooperation Foundation (IACF) & TTLT Co., Ltd.',
    people: ['Prof. Hyun Kwon Suh', 'AgTech Research Lab'],
    description:
      'Licensed edge BEV mapping and object detection technology for quadruped Korean melon harvesting to TTLT Co., Ltd. (Contract No. TL-2025-052).',
  },
  {
    id: 'milestone-patent-10-2025-0195955',
    year: 2025,
    date: '2025.12',
    category: 'Patent & Tech Transfer',
    title:
      'Korean Patent Application — Posture Stabilization Control System and Method for Quadruped Robot',
    subtitle: 'Application No. 10-2025-0195955 (Filed Dec 11, 2025)',
    organization: 'Sejong University IACF & Gyeongsangbuk-do (GBARES)',
    people: [
      'Prof. Hyun Kwon Suh',
      'Hyeonji Park',
      'SeungUn Ha',
      'Yoel Kim',
      'DongSeok Shin',
      'DoHyeon Lee',
      'GBARES Co-Inventors',
    ],
    description:
      'Posture stabilization control system and method for quadruped harvesting robots under manipulator payload disturbances.',
  },
  {
    id: 'milestone-patent-10-2025-0189974',
    year: 2025,
    date: '2025.12',
    category: 'Patent & Tech Transfer',
    title:
      'Korean Patent Application — AI-Based Multi-Objective Integrated Control System for Controlled-Environment Agriculture',
    subtitle: 'Application No. 10-2025-0189974 (Filed Dec 4, 2025)',
    organization: 'Sejong University IACF',
    people: ['Prof. Hyun Kwon Suh', 'Hyeonji Park', 'Yoel Kim', 'SoonDuk Kwon'],
    description:
      'AI-based multi-objective integrated environmental control system for controlled-environment agriculture.',
  },
  {
    id: 'milestone-ksbec-2025-jeju',
    year: 2025,
    date: '2025.11',
    category: 'Domestic Conference',
    location: 'Jeju, Korea',
    title: '2025 KSBEC Autumn Conference',
    images: [
      {
        src: '/images/gallery/ksbec-2025-jeju-1.jpg',
        caption: 'Agricultural AI special lecture session',
      },
      {
        src: '/images/gallery/ksbec-2025-jeju-2.jpg',
        caption: 'Vertical farm technical tour in Jeju',
      },
      {
        src: '/images/gallery/ksbec-2025-jeju-3.jpg',
        caption: 'Automated plant tray handling facility on tour',
      },
    ],
  },
  {
    id: 'milestone-quadruped-lab-testbed',
    year: 2025,
    date: '2025.11',
    category: 'Field & Robotics',
    location: 'Seoul, Korea',
    title: 'Indoor Quadruped Manipulation & Calibration Testbed',
    images: [
      {
        src: '/images/gallery/indoor-harvesting-testbed.jpg',
        caption: 'Mock-vine harvesting rig & multi-camera calibration bench',
      },
    ],
  },
  {
    id: 'milestone-naju-agri-expo-2025',
    year: 2025,
    date: '2025.10',
    category: 'Field & Robotics',
    location: 'Naju, Korea',
    title: '2025 International Agricultural Exhibition',
    images: [
      {
        src: '/images/gallery/pest-monitoring.jpg',
        caption: 'Off-grid solar sticky-trap pest monitoring unit',
      },
    ],
  },
  {
    id: 'milestone-jpfa-2025-kashiwa',
    year: 2025,
    date: '2025.09',
    category: 'International Conference',
    location: 'Kashiwa, Japan',
    title: '2025 JPFA International Symposium on Plant Factory',
    images: [
      {
        src: '/images/gallery/jpfa-2025-kashiwa-1.jpg',
        caption: 'Hydroponic greenhouse technical visit',
      },
      {
        src: '/images/gallery/jpfa-2025-kashiwa-2.jpg',
        caption: 'Multi-tier LED plant factory tour',
      },
    ],
  },
  {
    id: 'milestone-seoul-aitech-2025',
    year: 2025,
    date: '2025.09',
    category: 'Scholarship',
    title: 'Five Researchers Selected for 2025 AI Seoul Tech Graduate Scholarship',
    organization: 'Seoul Metropolitan Government & Seoul Scholarship Foundation',
    people: [
      'Hyeonji Park',
      'Yoel Kim',
      'SeungUn Ha',
      'DongSeok Shin',
      'DoHyeon Lee',
    ],
    description:
      'Five graduate researchers selected for the 2025 AI Seoul Tech Graduate Scholarship (DongSeok Shin, representative scholar speaker).',
  },
  {
    id: 'milestone-smart-agri-ai-2025',
    year: 2025,
    date: '2025.08',
    category: 'Field & Robotics',
    location: 'Hwaseong, Korea',
    title: '2025 Smart Agriculture AI Competition Hackathon',
    images: [
      {
        src: '/images/gallery/smart-agri-ai-2025-hackathon.jpg',
        caption:
          '1st place on preliminary hackathon leaderboard (Team Mixberry, DoHyeon Lee)',
      },
    ],
  },
  {
    id: 'milestone-patent-10-2025-0121816',
    year: 2025,
    date: '2025.08',
    category: 'Patent & Tech Transfer',
    title:
      'Korean Patent Application — Crop Harvesting Quadruped Walking Robot Control System and Method',
    subtitle: 'Application No. 10-2025-0121816 (Filed Aug 29, 2025)',
    organization: 'Sejong University IACF & Gyeongsangbuk-do (GBARES)',
    people: [
      'Prof. Hyun Kwon Suh',
      'SoonDuk Kwon',
      'Hyeonji Park',
      'SeungUn Ha',
      'Yoel Kim',
      'DongSeok Shin',
      'DoHyeon Lee',
      'EunGyu Lee',
      'GBARES Co-Inventors',
    ],
    description:
      'Integrated locomotion and harvesting control architecture for quadruped crop-harvesting robots.',
  },
  {
    id: 'milestone-asabe-2025',
    year: 2025,
    date: '2025.07',
    category: 'International Conference',
    location: 'Toronto, Canada',
    title: '2025 ASABE Annual International Meeting',
    legacyIds: ['milestone-asabe-2025-oral', 'milestone-asabe-2025-toronto'],
    images: [
      {
        src: '/images/gallery/asabe-2025-toronto-oral-shin-dongseok.jpg',
        caption: 'Oral presentation (Paper No. 2501218) — DongSeok Shin',
      },
      {
        src: '/images/gallery/asabe-2025-toronto-poster-lee-dohyeon.jpg',
        caption: 'Poster No. 12 (Paper No. 2500882) — DoHyeon Lee',
      },
    ],
  },
  {
    id: 'milestone-patent-10-2025-0092921',
    year: 2025,
    date: '2025.07',
    category: 'Patent & Tech Transfer',
    title: 'Korean Patent Application — Intelligent Greenhouse Control System',
    subtitle: 'Application No. 10-2025-0092921 (Filed Jul 10, 2025)',
    organization: 'Sejong University IACF & Gyeongsangbuk-do (GBARES)',
    people: [
      'Prof. Hyun Kwon Suh',
      'SoonDuk Kwon',
      'Hyeonji Park',
      'SeungUn Ha',
      'Yoel Kim',
      'DongSeok Shin',
      'DoHyeon Lee',
      'EunGyu Lee',
      'GBARES Co-Inventors',
    ],
    description: 'Intelligent closed-loop greenhouse climate control system.',
  },
  {
    id: 'milestone-icros-2025-jeonju',
    year: 2025,
    date: '2025.06',
    category: 'Domestic Conference',
    location: 'Jeonju, Korea',
    title: '40th ICROS Annual Conference (ICROS 2025)',
    images: [
      {
        src: '/images/gallery/icros-2025-jeonju-poster.jpg',
        caption: 'Poster TP1-54 (Quadruped walking stability simulation)',
      },
    ],
  },
  {
    id: 'milestone-sejong-festival-2024',
    year: 2025,
    date: '2025.06',
    category: 'Field & Robotics',
    location: 'Gyeongju, Korea',
    title: 'Gyeongju Agricultural Exhibition (GBARES Booth)',
    images: [
      {
        src: '/images/gallery/sejong-festival.jpg',
        caption: 'ChamDog quadruped harvesting robot & live detection booth',
      },
    ],
  },
  {
    id: 'milestone-seongju-field-trial-2025',
    year: 2025,
    date: '2025.05',
    category: 'Field & Robotics',
    location: 'Seongju, Korea',
    title: 'Seongju Korean Melon Greenhouse Field Trials',
    legacyIds: ['milestone-seongju-field-group-2025'],
    images: [
      {
        src: '/images/home/seongju-greenhouse-group.jpg',
        caption:
          'Joint field trial team at GBARES Seongju Korean Melon Research Institute',
      },
      {
        src: '/images/gallery/chamoe-greenhouse-field.jpg',
        caption: 'On-site RGB-D acquisition & quadruped locomotion trial',
      },
    ],
  },

  // ============================================================================
  // 2024
  // ============================================================================
  {
    id: 'milestone-kros-icros-2024-daejeon',
    year: 2024,
    date: '2024.12',
    category: 'Domestic Conference',
    location: 'Daejeon, Korea',
    title: '11th KRoS AI & Robotics Winter School & ICROS Chapter Conference',
    images: [
      {
        src: '/images/gallery/kros-2024-winter-school.jpg',
        caption: '11th KRoS AI & Robotics Winter School at KAIST',
      },
      {
        src: '/images/gallery/icros-2024-daejeon.jpg',
        caption: '2024 ICROS Daejeon–Chungcheong Chapter Conference',
      },
    ],
  },
  {
    id: 'milestone-agc-2024-wageningen',
    year: 2024,
    date: '2024.06',
    category: 'International Conference',
    location: 'Wageningen & Amsterdam, Netherlands',
    title:
      '4th Autonomous Greenhouse Challenge Hackathon & GreenTech Amsterdam 2024',
    images: [
      {
        src: '/images/gallery/agic-2024-wageningen-hackathon-park-hyeonji.jpg',
        caption:
          '4th Autonomous Greenhouse Challenge Hackathon at WUR — Hyeonji Park',
      },
      {
        src: '/images/gallery/greentech-2024-amsterdam-1.jpg',
        caption: 'Harvesting robotics exhibition at GreenTech Amsterdam',
      },
      {
        src: '/images/gallery/greentech-2024-amsterdam-2.jpg',
        caption: 'Exhibition hall at GreenTech Amsterdam 2024',
      },
    ],
  },
  {
    id: 'milestone-saemangeum-2024-nl',
    year: 2024,
    date: '2024.05',
    category: 'International Conference',
    location: 'Gunsan, Korea',
    title: 'Korea–Netherlands Saemangeum Smart Horticulture Seminar',
    images: [
      {
        src: '/images/gallery/saemangeum-2024-nl-symposium-1.jpg',
        caption: 'Korea–Netherlands smart horticulture joint seminar',
      },
      {
        src: '/images/gallery/saemangeum-2024-nl-symposium-2.jpg',
        caption: 'Technical roundtable with Wageningen researchers',
      },
    ],
  },
  {
    id: 'milestone-alarad-2024-madrid',
    year: 2024,
    date: '2024.05',
    category: 'International Conference',
    location: 'Madrid, Spain',
    title: 'ALARAD Korea–Spain Joint Plenary Meeting & Field Trial',
    images: [
      {
        src: '/images/gallery/alarad-2024-madrid-2.jpg',
        caption: 'ALARAD consortium plenary meeting in Madrid',
      },
      {
        src: '/images/gallery/alarad-2024-madrid-1.jpg',
        caption: 'Korea–Spain research team at Bodegas Bohórquez vineyard',
      },
    ],
  },
  {
    id: 'milestone-cigr-2024-jeju',
    year: 2024,
    date: '2024.05',
    category: 'International Conference',
    location: 'Jeju, Korea',
    title: '6th CIGR International Conference 2024',
    images: [
      {
        src: '/images/gallery/cigr-2024-jeju-poster-park-hyeonji.jpg',
        caption:
          'Poster S4-P7 (Greenhouse EnergyPlus simulation) — Hyeonji Park',
      },
      {
        src: '/images/gallery/cigr-2024-jeju-keynote.jpg',
        caption: 'Keynote lecture on autonomous greenhouse robotics',
      },
      {
        src: '/images/gallery/cigr-2024-jeju-closing-hall.jpg',
        caption: 'Main plenary hall at ICC Jeju',
      },
    ],
  },
  {
    id: 'milestone-icra-2024-yokohama',
    year: 2024,
    date: '2024.05',
    category: 'International Conference',
    location: 'Yokohama, Japan',
    title: 'IEEE ICRA 2024',
    images: [
      {
        src: '/images/gallery/icra-2024-yokohama-1.jpg',
        caption: 'Semantic segmentation poster session at IEEE ICRA 2024',
      },
      {
        src: '/images/gallery/icra-2024-yokohama-2.jpg',
        caption: 'Aerial robotics poster & hardware demonstration',
      },
    ],
  },
  {
    id: 'milestone-utokyo-2024-symposium',
    year: 2024,
    date: '2024.01',
    category: 'International Conference',
    location: 'Tokyo, Japan',
    title: 'UTokyo 2024 International Mini-Symposium',
    images: [
      {
        src: '/images/gallery/utokyo-2024-symposium-oral-suh-hyunkwon.jpg',
        caption:
          'Invited talk on greenhouse & crop forecasting — Prof. Hyun Kwon Suh',
      },
      {
        src: '/images/gallery/utokyo-2024-symposium-seminar.jpg',
        caption: 'Mini-symposium seminar session at The University of Tokyo',
      },
    ],
  },

  // ============================================================================
  // 2023
  // ============================================================================
  {
    id: 'milestone-ksbec-2023-siheung',
    year: 2023,
    date: '2023.09',
    category: 'Domestic Conference',
    location: 'Siheung, Korea',
    title: '2023 KSBEC Autumn Conference',
    images: [
      {
        src: '/images/gallery/ksbec-2023-siheung-poster-group.jpg',
        caption: 'Poster P-18 — Junhee Cho, Yoel Kim, Hyeonji Park & Ju Yeon Ahn',
      },
    ],
  },
  {
    id: 'milestone-alarad-2023-italy',
    year: 2023,
    date: '2023.07',
    category: 'International Conference',
    location: 'Italy',
    title: 'ALARAD Korea–Italy Joint Workshop',
    images: [
      {
        src: '/images/gallery/alarad-2023-italy-1.jpg',
        caption: 'Strawberry growth monitoring presentation — Hyeonji Park',
      },
      {
        src: '/images/gallery/alarad-2023-italy-2.jpg',
        caption: 'Joint technical discussion with Korea–Italy partners',
      },
    ],
  },
  {
    id: 'milestone-kshs-2023-daejeon',
    year: 2023,
    date: '2023.05',
    category: 'Domestic Conference',
    location: 'Daejeon, Korea',
    title: '2023 KSHS Spring Conference',
    images: [
      {
        src: '/images/gallery/kshs-2023-daejeon-posters.jpg',
        caption:
          'Posters P-298 & P-299 on strawberry detection and climate forecasting',
      },
    ],
  },
  {
    id: 'milestone-ksbec-2023-buyeo',
    year: 2023,
    date: '2023.04',
    category: 'Domestic Conference',
    location: 'Buyeo, Korea',
    title: '2023 KSBEC Spring Conference',
    images: [
      {
        src: '/images/gallery/ksbec-2023-buyeo-2.jpg',
        caption: 'Main conference hall at 2023 KSBEC Spring Conference',
      },
      {
        src: '/images/gallery/ksbec-2023-buyeo-1.jpg',
        caption: 'Smart greenhouse technical tour in Buyeo',
      },
    ],
  },
  {
    id: 'milestone-kspis-2023-jeonju',
    year: 2023,
    date: '2023.03',
    category: 'Domestic Conference',
    location: 'Jeonju, Korea',
    title: '2023 KSPIS Spring Workshop',
    images: [
      {
        src: '/images/gallery/kspis-2023-jeonju.jpg',
        caption: 'Plenary session at NIHHS auditorium in Jeonju',
      },
    ],
  },
];
