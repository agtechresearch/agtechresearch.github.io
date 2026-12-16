import type { SiteConfig } from '../types/content';

export const siteConfig: SiteConfig = {
  labName: 'AgTech Research Lab',
  shortName: 'AgTech Lab',
  fullTitle: 'Intelligent Agricultural Systems & Robotics Laboratory',
  affiliation: 'Department of Integrative Biological Sciences and Industry',
  university: 'Sejong University',
  partnerName: 'Digilog Inc.',
  tagline: 'Physical AI & Autonomous Robotics for Sustainable Smart Agriculture',
  heroTitle: 'Autonomous Robotics & AI for',
  heroHighlight: 'Next-Generation Smart Farming',
  heroDescription:
    'We pioneer embodied agricultural intelligence by integrating quadruped harvesting robots, 3D and deep crop vision, and physics-informed greenhouse digital twins. At Sejong University, our interdisciplinary team bridges simulation and field deployment to build resilient, autonomous crop production systems.',
  metrics: [
    {
      value: '26+',
      label: 'Publications',
      sublabel: 'Peer-Reviewed Journals & Conferences (2022–2026)',
    },
    {
      value: '6',
      label: 'National R&D Projects',
      sublabel: 'Supported by IPET, MAFRA, IITP, GARES & EPIS',
    },
    {
      value: '4',
      label: 'Seoul AI Tech Fellowships',
      sublabel: 'Competitive Metropolitan Research Grants (2025–2026)',
    },
    {
      value: '4',
      label: 'Core Robotics & AI Tracks',
      sublabel: 'Harvesting Robotics, 3D Vision, Energy & Digital Twins',
    },
  ],
  pillars: [
    {
      id: 'quadruped-harvesting-robotics',
      code: '01',
      title: 'Quadruped & Harvesting Robotics',
      subtitle: 'Embodied Manipulation & Locomotion in Greenhouses',
      domain: 'Robotics & Harvesting',
      description:
        'We design quadruped mobile platforms, compliant multi-finger harvesting end-effectors, and reinforcement learning locomotion policies capable of navigating uneven greenhouse aisles and gently harvesting delicate fruit crops without bruising.',
      keywords: [
        'Quadruped Locomotion',
        '3-Finger Harvesting Gripper',
        'Reinforcement Learning',
        'Safe Crop Transport',
      ],
      accent: 'green',
    },
    {
      id: '3d-deep-crop-vision',
      code: '02',
      title: '3D & Deep Crop Vision',
      subtitle: 'High-Throughput Phenotyping & Generative Perception',
      domain: 'Computer Vision',
      description:
        'We develop instance and semantic segmentation architectures, partial 3D point-cloud networks, and latent diffusion models for multi-stage fruit maturity tracking, disease diagnosis under severe class imbalance, and visual servoing.',
      keywords: [
        'Instance & Semantic Segmentation',
        '3D Point Clouds',
        'Latent Diffusion Models',
        'Multi-Stage Phenotyping',
      ],
      accent: 'blue',
    },
    {
      id: 'smart-greenhouse-energy-simulation',
      code: '03',
      title: 'Smart Greenhouse & Energy Simulation',
      subtitle: 'Physics-Based Climate & Crop Yield Optimization',
      domain: 'Greenhouse & Energy',
      description:
        'Combining mechanistic simulators such as EnergyPlus and GreenLight with Transformer and recurrent neural architectures, we optimize heating, ventilation, CO2 enrichment, and crop yield trade-offs in protected horticulture.',
      keywords: [
        'EnergyPlus & GreenLight',
        'Microclimate Forecasting',
        'Autonomous Climate Control',
        'Energy-Yield Co-Optimization',
      ],
      accent: 'amber',
    },
    {
      id: 'autonomous-sensing-digital-twins',
      code: '04',
      title: 'Autonomous Sensing & Digital Twins',
      subtitle: 'Edge Rail Cameras, Smart Traps & Sim-to-Real Testbeds',
      domain: 'Sensing & AI',
      description:
        'We deploy edge rail camera networks, automated pest monitoring hardware, unmanned aerial scouting drones, and high-fidelity physics digital twins to synchronize real-time greenhouse sensing with predictive decision support.',
      keywords: [
        'Edge Rail Sensing',
        'Automated Pest Monitoring',
        'Physics Digital Twins',
        'UAV Crop Scouting',
      ],
      accent: 'teal',
    },
  ],
  platforms: [
    {
      id: 'quadruped-harvesting-platform',
      name: 'Quadruped Greenhouse Harvesting Robot & 3-Finger Soft Gripper',
      category: 'Field Robotics & Manipulation',
      description:
        'An integrated quadruped mobile manipulator equipped with RGB-D perception and a custom three-finger compliant gripper tailored for autonomous navigation and damage-free harvesting in vertical Korean melon (Chamoe) greenhouses.',
      specs: [
        'SegFormer & YOLOv11 multi-camera perception pipeline',
        'Custom 3-finger compliant gripper for downward-hanging fruits',
        'Dynamic gait stabilization for low-bruise fruit transport',
      ],
      image: '/images/gallery/chamoe-robot-lab.jpg',
    },
    {
      id: 'edge-rail-crop-monitoring',
      name: 'Edge Rail Camera & Multi-Stage Crop Monitoring System',
      category: 'Embedded Vision & Smart Sensing',
      description:
        'Automated overhead and rail-guided imaging hardware coupled with lightweight deep learning detectors for continuous plant-level tracking of flowering, fruit set, ripening stages, and insect pests.',
      specs: [
        'Continuous longitudinal tracking across strawberry & tomato rows',
        'Edge-optimized deep detection and smart trap pest counting',
        'Recipient of the 36th KOFST Outstanding Paper Award (2026)',
      ],
      image: '/images/gallery/pest-monitoring.jpg',
    },
    {
      id: 'greenhouse-digital-twin-simulator',
      name: 'GreenLight / EnergyPlus Digital Twin Greenhouse Simulator',
      category: 'Building Energy & Crop Modeling',
      description:
        'A coupled thermodynamic and physiological simulation framework evaluating HVAC setpoints, thermal screens, ventilation regimes, and seasonal crop yield trajectories prior to commercial greenhouse deployment.',
      specs: [
        'Sub-hourly EnergyPlus & GreenLight microclimate coupling',
        'Transformer & RNN multi-horizon environmental forecasting',
        'Quantitative setpoint violation and carbon/energy cost analysis',
      ],
      image: '/images/research/lab-overview.jpg',
    },
    {
      id: 'physics-robotics-testbed',
      name: 'Bullet Physics / Isaac Sim Agricultural Robotics Testbed',
      category: 'Physical AI & Sim-to-Real',
      description:
        'A high-fidelity physics simulation environment modeling deformable terrain, greenhouse rows, and contact dynamics to train reinforcement learning policies and quantify fruit impact forces during robotic harvesting.',
      specs: [
        'Bullet Physics & GPU-accelerated quadruped gait simulation',
        'Payload vibration and fruit mechanical damage risk modeling',
        'Sim-to-real transfer validated in commercial smart greenhouses',
      ],
      image: '/images/gallery/chamoe-greenhouse-field.jpg',
    },
  ],
  funders: [
    {
      acronym: 'MAFRA',
      name: 'Ministry of Agriculture, Food and Rural Affairs',
    },
    {
      acronym: 'IPET',
      name: 'Korea Institute of Planning and Evaluation for Technology in Food, Agriculture and Forestry',
    },
    {
      acronym: 'KoSFarm',
      name: 'Korea Smart Farm R&D Foundation',
    },
    {
      acronym: 'IITP',
      name: 'Institute of Information & Communications Technology Planning & Evaluation',
    },
    {
      acronym: 'GARES',
      name: 'Gyeongsangbuk-do Agricultural Research & Extension Services',
    },
    {
      acronym: 'EPIS',
      name: 'Korea Agency of Education, Promotion and Information Service in Food, Agriculture, Forestry and Fisheries',
    },
    {
      acronym: 'Seoul Scholarship Foundation',
      name: 'Seoul Metropolitan Government & Seoul Scholarship Foundation (AI Seoul Tech)',
    },
  ],
  contact: {
    building: 'Chungmugwan Room 502B',
    addressLines: [
      'Department of Integrative Biological Sciences and Industry',
      'Sejong University, 209 Neungdong-ro, Gwangjin-gu',
      'Seoul 05006, Republic of Korea',
    ],
    email: 'davidsuh79@sejong.ac.kr',
    phone: '+82-2-3408-3879',
    mapEmbedUrl:
      'https://www.google.com/maps?q=%EC%84%9C%EC%9A%B8+%EA%B4%91%EC%A7%84%EA%B5%AC+%EB%8A%A5%EB%8F%99%EB%A1%9C+209&hl=en&z=17&output=embed',
    googleScholarUrl: 'https://scholar.google.com/citations?user=k74yTt8AAAAJ&hl=en',
    orcidUrl: 'https://orcid.org/0000-0003-4771-9365',
    githubOrgUrl: 'https://github.com/agtechresearch',
  },
  recruiting: {
    headline: 'Prospective Graduate Students (Ph.D. / M.S.) & Undergraduate Researchers',
    summary:
      'AgTech Research Lab recruits passionate Ph.D. candidates, M.S. students, and undergraduate research interns eager to advance physical AI, autonomous field robotics, 3D computer vision, and intelligent greenhouse systems. Students from biosystems engineering, computer science, robotics, mechanical/electrical engineering, and plant sciences are warmly encouraged to apply.',
    tracks: [
      'Quadruped Locomotion, Soft Manipulation & Physics Simulation (RL / Bullet / Isaac Sim)',
      '3D Point Clouds, Diffusion Models & Deep Computer Vision for Precision Phenotyping',
      'Physics-Informed Greenhouse Energy & Microclimate Modeling (EnergyPlus / GreenLight)',
      'Edge AI Sensing, Autonomous UAV Scouting & Smart Farm Digital Twins',
    ],
    benefits: [
      'Competitive monthly research stipends and tuition support via national R&D grants (IPET, GARES, MAFRA)',
      'Strong track record and mentorship for competitive fellowships including the Seoul AI Tech Research Fellowship (KRW 20M–40M/yr)',
      'Full financial support for presenting at premier international conferences (ASABE, IEEE, ISHS GreenSys)',
      'Direct access to multi-GPU deep learning servers, quadruped robotic hardware, and commercial greenhouse testbeds',
    ],
    howToApply: [
      'Prepare your Curriculum Vitae (CV), official academic transcripts, and a brief statement of research interests.',
      'Send your inquiry directly to Prof. Hyun Kwon Suh (davidsuh79@sejong.ac.kr) with the subject line "[Prospective Student] Name – Desired Program (Ph.D. / M.S. / Undergrad)".',
      'Optional: Include links to your GitHub repositories, prior publications, or engineering project portfolio.',
    ],
  },
};
