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
    'We pioneer embodied agricultural intelligence by integrating quadruped harvesting manipulators (ChamDog), autonomous greenhouse UAVs, 3D and generative crop vision, and physics-informed EnergyPlus digital twins.',
  metrics: [
    {
      value: '15',
      label: 'Published Papers',
      sublabel: 'SCIE/Scopus Journals & Indexed Proceedings',
    },
    {
      value: '29',
      label: 'Oral & Poster Talks',
      sublabel: 'IEEE ICRA, CIGR, ASABE & KRoC Conferences',
    },
    {
      value: '9',
      label: 'R&D Projects',
      sublabel: '5 Active & 4 Completed National Programs',
    },
    {
      value: '4',
      label: 'Patents & Tech Transfer',
      sublabel: 'Quadruped Harvesting & AI Climate Control IP',
    },
  ],
  pillars: [
    {
      id: 'quadruped-harvesting-robotics',
      code: '01',
      title: 'Quadruped & Aerial Robotics',
      subtitle: 'Legged Mobile Manipulation & Indoor UAV Autonomy',
      domain: 'Robotics & Harvesting',
      description:
        'We engineer ChamDog—a Ghost Robotics Vision 60 quadruped integrated with a 6-DoF manipulator and custom 3-finger cutter-gripper—alongside AprilTag visual-servoing UAVs and reinforcement learning balance controllers for unstructured greenhouses.',
      keywords: [
        'ChamDog Legged Manipulator',
        'Behavior Tree Autonomy',
        'RL Posture Stabilization',
        'GPS-Denied Greenhouse UAV',
      ],
      accent: 'green',
    },
    {
      id: '3d-deep-crop-vision',
      code: '02',
      title: '3D, Edge & Generative Crop Vision',
      subtitle: 'Multi-Camera DLA Perception & Diffusion Models',
      domain: 'Computer Vision',
      description:
        'We deploy INT8 DLA-accelerated multi-camera perception on NVIDIA Jetson AGX Orin, pseudo-depth fusion semantic segmentation, 3D partial point-cloud networks (PointRAFT), and latent diffusion models for disease and growth prediction.',
      keywords: [
        'Jetson Orin DLA Edge Vision',
        'Pseudo-Depth Segmentation',
        '3D Point Clouds (PointRAFT)',
        'Latent & Stable Diffusion',
      ],
      accent: 'blue',
    },
    {
      id: 'smart-greenhouse-energy-simulation',
      code: '03',
      title: 'Greenhouse Digital Twins & Energy',
      subtitle: 'Bi-Directional Crop–Microclimate Co-Simulation',
      domain: 'Greenhouse & Energy',
      description:
        'Using the EnergyPlus Python API and GreenLight models coupled with Transformer and RNN architectures, we co-simulate crop transpiration and HVAC dynamics to minimize energy loads while preventing setpoint violations.',
      keywords: [
        'EnergyPlus–Crop Co-Simulation',
        'GreenLight Energy Modeling',
        'Microclimate Forecasting',
        'Multi-Objective Climate AI',
      ],
      accent: 'teal',
    },
    {
      id: 'autonomous-sensing-digital-twins',
      code: '04',
      title: 'Autonomous Pest Sensing & Smart Platforms',
      subtitle: 'Solar Edge IoT Traps & Generative Horticulture AI',
      domain: 'Sensing & AI',
      description:
        'We build off-grid automated yellow-sticky-trap imaging hardware for real-time greenhouse pest scouting, wearable plant sensor analytics, and AI-driven native landscape design platforms (Sprout AI).',
      keywords: [
        'Automated Pest Trap Hardware',
        'Edge Rail Crop Tracking',
        'Wearable Plant Biosensing',
        'Sprout AI Landscape Platform',
      ],
      accent: 'amber',
    },
  ],
  platforms: [
    {
      id: 'chamdog-legged-manipulator',
      name: 'ChamDog: Quadruped Mobile Manipulator for Vertical Melon Harvesting',
      category: 'Field-Deployed Legged Robot',
      description:
        'Built on Ghost Robotics Vision 60 with a 6-DoF robotic arm, custom 3-finger harvesting cutter-gripper, ZED 2i stereo camera, dual ArduCam modules, and NVIDIA Jetson AGX Orin running DLA-offloaded YOLOv11, SegFormer aisle navigation, and a Behavior Tree framework.',
      specs: [
        'Ghost Robotics Vision 60 + 6-DoF Arm',
        'Jetson AGX Orin DLA (82.7% Power Reduction)',
        'ZED 2i + Dual ArduCam Multi-View Vision',
        'Presented at IEEE ICRA 2026 & CIGR 2026',
      ],
      image: '/images/gallery/chamdog-vertical-greenhouse.jpg',
    },
    {
      id: 'greenhouse-uav-edge-rail',
      name: 'GPS-Denied Greenhouse UAV & Automated Pest/Growth Scouting Systems',
      category: 'Aerial & Edge Sensing Hardware',
      description:
        'Autonomous indoor UAV combining a Pixhawk (ArduPilot) flight controller, Raspberry Pi 5, LiDAR/optical-flow stabilization, and AprilTag PID visual servoing, paired with off-grid sticky-trap pest imaging units and rail-mounted crop trackers.',
      specs: [
        'Pixhawk ArduPilot + Raspberry Pi 5 UAV',
        'AprilTag Visual Servoing (1.73s Alignment)',
        'Off-Grid Sticky-Trap Deep Pest Detector',
        'Edge Rail Multi-Stage Strawberry Tracker',
      ],
      image: '/images/gallery/pest-monitoring.jpg',
    },
    {
      id: 'energyplus-greenlight-digital-twin',
      name: 'Bi-Directional Crop–EnergyPlus & GreenLight Digital Twin Simulator',
      category: 'Thermodynamic Co-Simulation Engine',
      description:
        'Dynamic greenhouse co-simulation coupling building energy models with physiological crop transpiration feedback via the EnergyPlus Python API, reducing microclimate humidity prediction error from 32.38% to 18.75% Cv(RMSE).',
      specs: [
        'EnergyPlus Python API Crop Coupling',
        'GreenLight Yield–Energy Trade-Off Analysis',
        'Transformer & RNN Microclimate Forecasters',
        'Patent-Pending Multi-Objective CEA Control',
      ],
      image: '/images/research/lab-overview.jpg',
    },
    {
      id: 'physics-rl-sim-testbed',
      name: 'Isaac Sim, Gazebo & Bullet Physics Agricultural Robotics Testbed',
      category: 'Sim-to-Real & RL Training Suite',
      description:
        'Multi-physics simulation pipeline using NVIDIA Isaac Sim, ROS 2 Gazebo, and PyBullet to train PPO curriculum balance policies under manipulator disturbances, analyze fruit transport bruising risk, and optimize peduncle cutting workspaces.',
      specs: [
        'PPO Curriculum Balance Control (±0.175 rad)',
        'ROS 2 Gazebo & NVIDIA Isaac Sim Digital Twin',
        'PyBullet Fruit Transport Damage Modeling',
        '3-Finger Gripper Reachability & Cut Analysis',
      ],
      image: '/images/gallery/chamoe-robot-lab.jpg',
    },
  ],
  funders: [
    {
      acronym: 'MAFRA',
      name: 'Ministry of Agriculture, Food and Rural Affairs',
    },
    {
      acronym: 'RDA',
      name: 'Rural Development Administration',
    },
    {
      acronym: 'IPET / KoSFarm',
      name: 'Korea Smart Farm R&D Foundation & IPET',
    },
    {
      acronym: 'GBARES',
      name: 'Gyeongsangbuk-do Agricultural Research & Extension Services',
    },
    {
      acronym: 'IITP / MSIT',
      name: 'Institute of Information & Communications Technology Planning & Evaluation',
    },
    {
      acronym: 'Seoul AI Tech',
      name: 'Seoul Metropolitan Government & Seoul Scholarship Foundation',
    },
  ],
  contact: {
    building: 'Chungmugwan Room 502B',
    addressLines: [
      'Chungmugwan Room 502B, AgTech Research Lab',
      'Department of Integrative Biological Sciences and Industry, Sejong University',
      '209 Neungdong-ro, Gwangjin-gu, Seoul 05006, Republic of Korea',
    ],
    email: 'davidsuh79@sejong.ac.kr',
    phone: '+82-2-3408-3879',
    mapEmbedUrl:
      'https://www.google.com/maps?q=%EC%84%9C%EC%9A%B8+%EA%B4%91%EC%A7%84%EA%B5%AC+%EB%8A%A5%EB%8F%99%EB%A1%9C+209&hl=en&z=17&output=embed',
    googleScholarUrl:
      'https://scholar.google.com/citations?user=k74yTt8AAAAJ&hl=en',
    orcidUrl: 'https://orcid.org/0000-0003-4771-9365',
    githubOrgUrl: 'https://github.com/agtechresearch',
  },
  recruiting: {
    headline: 'Join Us in Building Autonomous Agricultural Robots & Physical AI',
    summary:
      'We welcome motivated Ph.D. and M.S. candidates as well as undergraduate research interns passionate about legged/aerial agricultural robotics, 3D & generative computer vision, and smart greenhouse digital twins. Interested applicants are invited to email their CV and research interests directly to Prof. Hyun Kwon Suh.',
    tracks: [
      'Legged & Aerial Robotics (ROS 2 / RL)',
      'Edge & Generative Vision (YOLO / Diffusion / 3D)',
      'Greenhouse Digital Twins (EnergyPlus)',
      'Smart Sensing & Horticultural AI',
    ],
    benefits: [],
    howToApply: [],
  },
};
