import type {
  ActivityItem,
  AwardItem,
  MilestoneItem,
  ScholarshipItem,
} from '../types/content';

export const awards: AwardItem[] = [
  {
    id: 'kofst-2026',
    year: 2026,
    date: '2026',
    scope: 'National',
    title: '36th Science and Technology Outstanding Paper Award',
    organization:
      'Korean Federation of Science and Technology Societies (KOFST) & Korean Society for Agricultural Machinery (KSAM)',
    recipients: 'Prof. Hyun Kwon Suh, Hyeonji Park et al.',
    description:
      'National scientific honor recognizing excellence in deep-learning multi-stage strawberry growth monitoring systems published in the Journal of Biosystems Engineering.',
    relatedPaperTitle:
      'Development and Evaluation of Automated Monitoring Systems for Multi-stage Strawberry Growth Detection Using Advanced Deep Learning Models',
    relatedDoi: 'https://doi.org/10.1007/s42853-025-00282-z',
    featured: true,
  },
  {
    id: 'autonomous-greenhouse-wur',
    year: 2022,
    date: '2022',
    scope: 'International',
    title:
      'International Autonomous Greenhouse Challenge — Finalist Track Record',
    organization: 'Wageningen University & Research (Netherlands)',
    recipients: 'Prof. Hyun Kwon Suh & Digilog AI Control Team',
    description:
      'Demonstrated autonomous AI-based climate and crop management strategies in the flagship global smart greenhouse competition hosted by Wageningen University & Research.',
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
        note: '2nd Consecutive Year (2025–2026)',
      },
      {
        name: 'Yoel Kim',
        degree: 'Ph.D. Student',
        note: '2026 Doctoral Fellow',
      },
      {
        name: 'DoHyeon Lee',
        degree: 'M.S. Student',
        note: '2026 Master’s Fellow',
      },
    ],
    description:
      'Three AgTech Lab graduate researchers were simultaneously selected for Seoul’s premier AI talent fellowship supporting high-impact agricultural robotics, computer vision, and smart greenhouse research.',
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
        note: 'Inaugural Doctoral Fellow',
      },
    ],
    description:
      'Competitive metropolitan doctoral research grant awarded for autonomous quadruped greenhouse harvesting and deep crop monitoring research.',
  },
];

export const activities: ActivityItem[] = [];

export const milestones: MilestoneItem[] = [
  {
    id: 'milestone-kofst-award-2026',
    year: 2026,
    date: '2026.07',
    category: 'Award & Honor',
    title: '36th KOFST Science and Technology Outstanding Paper Award',
    subtitle: 'National Best Research Paper Recognition',
    organization: 'KOFST & Korean Society for Agricultural Machinery (KSAM)',
    people: ['Prof. Hyun Kwon Suh', 'Hyeonji Park', 'Yoel Kim'],
    badge: 'National Award',
    description:
      'Honored by the Korean Federation of Science and Technology Societies (KOFST) for our Springer Journal of Biosystems Engineering paper on multi-stage strawberry growth monitoring with deep learning.',
    linkUrl: 'https://doi.org/10.1007/s42853-025-00282-z',
    linkLabel: 'Awarded Paper (DOI)',
    featured: true,
  },
  {
    id: 'milestone-seoul-aitech-2026',
    year: 2026,
    date: '2026.10',
    category: 'Scholarship & Fellowship',
    title: 'Three Researchers Selected for 2026 Seoul AI Tech Research Fellowship',
    subtitle: 'KRW 100M Total Annual Fellowship Support Across Lab Recipients',
    organization: 'Seoul Metropolitan Government & Seoul Scholarship Foundation',
    people: ['Hyeonji Park (Ph.D., 2nd Yr)', 'Yoel Kim (Ph.D.)', 'DoHyeon Lee (M.S.)'],
    badge: 'KRW 40M / 20M Fellowship',
    description:
      'Three AgTech Lab graduate students—including Hyeonji Park for a second consecutive year—were awarded the prestigious AI Seoul Tech Scholarship (KRW 40M/yr for Ph.D., KRW 20M/yr for M.S.).',
    featured: true,
  },
  {
    id: 'milestone-cigr-2026-oral',
    year: 2026,
    date: '2026.06',
    category: 'Global Conference',
    title: 'CIGR–EurAgEng World Congress 2026 — Oral Presentation in Turin, Italy',
    subtitle: 'Edge DLA Multi-Camera Perception for Quadruped Harvesting Robots',
    organization: 'Politecnico di Torino, Italy',
    people: ['DoHyeon Lee', 'Prof. Hyun Kwon Suh'],
    badge: 'Oral Presentation',
    description:
      'Presented hardware-accelerated multi-camera perception on NVIDIA Jetson AGX Orin DLA for Ghost Robotics Vision 60, demonstrating an 82.7% power reduction for real-time YOLO11x inference.',
    image: '/images/gallery/cigr-2026-turin-oral.jpg',
    featured: true,
  },
  {
    id: 'milestone-cigr-2026-posters',
    year: 2026,
    date: '2026.06',
    category: 'Global Conference',
    title: 'Four Research Papers Presented at CIGR–EurAgEng World Congress 2026',
    subtitle: 'Quadruped Behavior Trees, Indoor UAV Visual Servoing & EnergyPlus Co-Simulation',
    organization: 'Politecnico di Torino, Italy',
    people: ['DoHyeon Lee', 'SeungUn Ha', 'Yoel Kim', 'Hyeongseo Jeon', 'Prof. Hyun Kwon Suh'],
    badge: '4 International Papers',
    description:
      'Our delegation presented four studies in Turin spanning perception-triggered Behavior Tree harvesting transitions, AprilTag-based GPS-denied greenhouse UAV alignment, and dynamic crop–EnergyPlus co-simulation.',
    image: '/images/gallery/cigr-2026-turin-poster.jpg',
  },
  {
    id: 'milestone-icra-2026-chamdog',
    year: 2026,
    date: '2026.06',
    category: 'Field & Robotics',
    title: 'ChamDog Quadruped Harvester Featured at IEEE ICRA 2026 Agri-Food Robotics Workshop',
    subtitle: 'End-to-End Legged Mobile Manipulation in Vertical Hydroponic Greenhouses',
    organization: 'IEEE ICRA 2026 Workshop (Vienna, Austria) & GreenTech Europe',
    people: ['Hyeonji Park', 'SeungUn Ha', 'DoHyeon Lee', 'DongSeok Shin', 'Prof. Hyun Kwon Suh'],
    badge: 'IEEE ICRA 2026 Workshop',
    description:
      'Unveiled ChamDog—our Ghost Robotics Vision 60 quadruped integrated with a 6-DoF manipulator and custom cutter-gripper—validating pipe-following navigation, visual servoing, stem cutting, and fruit placement in real vertical Korean melon greenhouses.',
    image: '/images/gallery/chamdog-vertical-greenhouse.jpg',
    featured: true,
  },
  {
    id: 'milestone-kroc-2026',
    year: 2026,
    date: '2026.02',
    category: 'Global Conference',
    title: 'Four Robotics Papers Presented at 21st Korea Robotics Society Annual Conference (KRoC 2026)',
    subtitle: 'RL Posture Balance Control, Multi-Task Depth/Segmentation, Multi-Camera Vision & Indoor UAVs',
    organization: 'Korea Robotics Society · Alpensia, Pyeongchang',
    people: ['Hyeonji Park', 'DongSeok Shin', 'DoHyeon Lee', 'SeungUn Ha', 'Prof. Hyun Kwon Suh'],
    badge: '4 Robotics Papers',
    description:
      'Presented PPO curriculum balance stabilization for quadruped manipulators, monocular multi-task segmentation & depth estimation, multi-camera melon perception, and autonomous indoor vertical-farm drone pipelines.',
    image: '/images/gallery/kroc-2026-robotics.jpg',
  },
  {
    id: 'milestone-tech-transfer-2026',
    year: 2026,
    date: '2026.01',
    category: 'Patent & Tech Transfer',
    title: 'Industry Technology Transfer: Edge BEV Mapping & Object Detection for Quadruped Harvesting',
    subtitle: 'Commercial Know-How Licensing Agreement with TTLT',
    organization: 'Sejong University Industry-Academy Cooperation Foundation → TTLT',
    people: ['Prof. Hyun Kwon Suh', 'AgTech Robotics Team'],
    badge: 'Technology Transfer',
    description:
      'Transferred integrated edge-based Bird’s-Eye-View (BEV) spatial mapping and real-time crop detection technology for quadruped Korean melon harvesting robots to industry partner TTLT.',
  },
  {
    id: 'milestone-patents-2025',
    year: 2025,
    date: '2025.12',
    category: 'Patent & Tech Transfer',
    title: 'Two Core Patents Filed on Quadruped Manipulator Stabilization & Multi-Objective Greenhouse AI',
    subtitle: 'Korean Patent Applications 10-2025-0189974 & SP25-0147',
    organization: 'Korean Intellectual Property Office (KIPO)',
    people: ['Prof. Hyun Kwon Suh', 'Hyeonji Park'],
    badge: '2 Patent Filings',
    description:
      'Filed domestic patents covering (1) real-time posture stabilization control for a quadruped robot equipped with a Korean melon harvesting manipulator, and (2) AI-based multi-objective integrated climate control for CEA facilities.',
  },
  {
    id: 'milestone-seoul-aitech-2025',
    year: 2025,
    date: '2025.09',
    category: 'Scholarship & Fellowship',
    title: '2025 Seoul AI Tech Doctoral Research Fellowship Awarded',
    subtitle: 'KRW 40M/yr Competitive Metropolitan AI Research Grant',
    organization: 'Seoul Metropolitan Government & Seoul Scholarship Foundation',
    people: ['Hyeonji Park (Ph.D. Student)'],
    badge: 'KRW 40M Fellowship',
    description:
      'Selected for Seoul’s flagship doctoral AI scholarship recognizing pioneering research in autonomous greenhouse robotics and deep crop growth monitoring.',
  },
  {
    id: 'milestone-asabe-2025-toronto',
    year: 2025,
    date: '2025.07',
    category: 'Global Conference',
    title: 'Two Papers Presented at 2025 ASABE Annual International Meeting (Toronto, Canada)',
    subtitle: 'YOLOv11 Korean Melon Instance Segmentation & PyBullet Quadruped Fruit-Bruising Analysis',
    organization: 'American Society of Agricultural and Biological Engineers (ASABE)',
    people: ['DoHyeon Lee', 'DongSeok Shin', 'Hyeonji Park', 'SoonDuk Kwon', 'SeungUn Ha'],
    badge: 'ASABE 2025 Toronto',
    description:
      'Presented full peer-reviewed conference papers in Toronto on YOLOv11 instance segmentation for hanging Korean melon cultivation and Bullet Physics simulation of quadruped walking stability and fruit transport damage risk.',
    image: '/images/gallery/asabe-presentation.jpg',
    linkUrl: 'https://doi.org/10.13031/aim.202500882',
    linkLabel: 'ASABE DOI',
  },
  {
    id: 'milestone-seongju-field-trial-2025',
    year: 2025,
    date: '2025.05',
    category: 'Field & Robotics',
    title: 'On-Site Vertical Korean Melon Greenhouse Field Trials in Seongju',
    subtitle: 'Joint Field Deployment with GBARES Seongju Korean Melon & Vegetable Research Institute',
    organization: 'Seongju Smart Greenhouse Testbed, Gyeongsangbuk-do',
    people: ['AgTech Robotics Team', 'GBARES Collaborators'],
    badge: 'Field Deployment',
    description:
      'Conducted multi-season RGB-D data acquisition, aisle centerline segmentation tests, and 3-finger gripper harvesting trials in vertical hydroponic Korean melon greenhouses.',
    image: '/images/gallery/chamoe-greenhouse-field.jpg',
  },
  {
    id: 'milestone-naju-agri-expo-2025',
    year: 2025,
    date: '2025.10',
    category: 'Field & Robotics',
    title: 'Automated Smart Pest Monitoring System Exhibited at 2025 International Agricultural Exhibition',
    subtitle: 'Off-Grid Yellow Sticky-Trap Camera & Edge AI Pest Detection Showcase',
    organization: '2025 International Agricultural Exhibition (Naju) & Commercial Greenhouses',
    people: ['Yoel Kim', 'DoHyeon Lee', 'DongSeok Shin', 'Prof. Hyun Kwon Suh'],
    badge: 'Public Exhibition & Trial',
    description:
      'Demonstrated our solar/battery-operated smart trap imaging device and deep-learning greenhouse insect monitoring pipeline to growers and industry stakeholders.',
    image: '/images/gallery/pest-monitoring.jpg',
  },
  {
    id: 'milestone-quadruped-lab-testbed',
    year: 2025,
    date: '2025.03',
    category: 'Field & Robotics',
    title: 'Indoor Quadruped Manipulation & Multi-Sensor Calibration Testbed',
    subtitle: 'Compliant 3-Finger Cutter-Gripper Prototyping & Visual Servoing Bench',
    organization: 'AgTech Research Lab, Sejong University',
    people: ['Hyeonji Park', 'SeungUn Ha', 'DongSeok Shin', 'DoHyeon Lee'],
    badge: 'Robotics Testbed',
    description:
      'Established indoor mock-vine harvesting rigs, stereo/multi-camera calibration pipelines, and tilting-table RL balance testbeds at Sejong University.',
    image: '/images/gallery/chamoe-robot-lab.jpg',
  },
  {
    id: 'milestone-sejong-festival-2024',
    year: 2024,
    date: '2024.10',
    category: 'Field & Robotics',
    title: 'Sejong University Academic Showcase & Live Agricultural Robot Demo',
    subtitle: 'Campus Outreach & Student Robotics Demonstration',
    organization: 'Sejong University Campus, Seoul',
    people: ['AgTech Research Lab Members'],
    badge: 'Campus Showcase',
    description:
      'Hosted live demonstrations of quadruped locomotion and real-time crop detection models for prospective engineering and biosystems students.',
    image: '/images/gallery/sejong-festival.jpg',
  },
  {
    id: 'milestone-wur-greenhouse-challenge',
    year: 2022,
    date: '2022.06',
    category: 'Award & Honor',
    title: 'International Autonomous Greenhouse Challenge — Finalist Team Track Record',
    subtitle: 'Global AI Climate & Crop Management Competition',
    organization: 'Wageningen University & Research (Netherlands)',
    people: ['Prof. Hyun Kwon Suh', 'Digilog Inc. Team'],
    badge: 'Global AI Competition',
    description:
      'Competed among top international autonomous horticulture teams at Wageningen University & Research, validating closed-loop AI climate and crop optimization.',
  },
];
