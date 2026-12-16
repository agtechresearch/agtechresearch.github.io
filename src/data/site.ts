import type { SiteConfig } from '../types/content';

export const siteConfig: SiteConfig = {
  labName: 'AgTech Research Lab',
  shortName: 'AgTech Lab',
  fullTitle: 'Intelligent Agricultural Systems & Robotics Laboratory',
  affiliation: 'Department of Integrative Biological Sciences and Industry',
  university: 'Sejong University',
  partnerName: 'Digilog Inc.',
  tagline: 'Agricultural Robotics, Computer Vision, and Greenhouse Systems',
  heroTitle: 'Robotics and Computer Vision for',
  heroHighlight: 'Protected Horticulture',
  heroDescription:
    'The AgTech Research Lab at Sejong University investigates legged mobile manipulation, on-device crop perception, and thermodynamic greenhouse simulation for commercial crop production.',
  metrics: [
    {
      value: '15',
      label: 'Published Papers',
      sublabel: 'SCIE Journals & Full Proceedings',
    },
    {
      value: '29',
      label: 'Conference Presentations',
      sublabel: 'International & Domestic Oral/Poster',
    },
    {
      value: '7',
      label: 'Sponsored Grants',
      sublabel: 'National & Regional R&D Programs',
    },
    {
      value: '3',
      label: 'Patents & Transfers',
      sublabel: 'Patent Filings & Industry Licensing',
    },
  ],
  pillars: [
    {
      id: 'quadruped-harvesting-robotics',
      code: '01',
      title: 'Field & Greenhouse Robotics',
      subtitle: 'Legged Mobile Manipulation & Indoor UAV Navigation',
      domain: 'Robotics & Harvesting',
      description:
        'We develop quadruped harvesting manipulators, compliant grippers, reinforcement learning balance controllers, and AprilTag visual servoing UAVs for commercial greenhouses.',
      keywords: [
        'Legged Mobile Manipulation',
        'RL Posture Control',
        'Indoor Greenhouse UAVs',
      ],
    },
    {
      id: '3d-deep-crop-vision',
      code: '02',
      title: 'Agricultural Computer Vision',
      subtitle: 'Edge Multi-Camera Perception & 3D Crop Analysis',
      domain: 'Computer Vision',
      description:
        'Our vision research investigates edge multi-camera inference, depth-fused semantic segmentation, 3D point clouds, and diffusion models for crop analysis.',
      keywords: [
        'Jetson DLA Inference',
        '3D Point Clouds',
        'Diffusion Data Augmentation',
      ],
    },
    {
      id: 'smart-greenhouse-energy-simulation',
      code: '03',
      title: 'Greenhouse Modeling & Control',
      subtitle: 'Thermodynamic Simulation & Microclimate Forecasting',
      domain: 'Greenhouse & Energy',
      description:
        'We couple EnergyPlus and GreenLight thermodynamic models with crop transpiration feedback and time-series forecasters to optimize greenhouse HVAC energy loads.',
      keywords: [
        'EnergyPlus Co-Simulation',
        'GreenLight Modeling',
        'Microclimate Forecasting',
      ],
    },
    {
      id: 'autonomous-sensing-digital-twins',
      code: '04',
      title: 'Crop & Pest Monitoring Systems',
      subtitle: 'Automated Insect Traps & Proximal Plant Sensing',
      domain: 'Sensing & AI',
      description:
        'We build automated sticky-trap imaging units, edge-rail growth trackers, and sensor analytics for continuous greenhouse pest and crop monitoring.',
      keywords: [
        'Automated Pest Traps',
        'Edge-Rail Growth Tracking',
        'Wearable Plant Sensors',
      ],
    },
  ],
  platforms: [
    {
      id: 'chamdog-legged-manipulator',
      name: 'ChamDog Quadruped Manipulator',
      category: 'Legged Harvesting Robot',
      description:
        'A Ghost Robotics Vision 60 quadruped integrated with a 6-DoF robotic arm, custom 3-finger cutter-gripper, ZED 2i stereo camera, dual ArduCam modules, and NVIDIA Jetson AGX Orin running DLA-offloaded detection and Behavior Tree task control for vertical Korean melon harvesting.',
      specs: [
        'Ghost Robotics Vision 60 + 6-DoF Arm',
        'Jetson AGX Orin DLA (82.7% Power Reduction)',
        'ZED 2i + Dual ArduCam + 3-Finger Cutter-Gripper',
      ],
      image: '/images/gallery/chamdog-vertical-greenhouse.jpg',
    },
    {
      id: 'greenhouse-uav-edge-rail',
      name: 'Indoor Scouting UAV & Sticky-Trap Imager',
      category: 'Aerial & Edge Sensing Hardware',
      description:
        'An indoor quadrotor combining a Pixhawk ArduPilot controller, Raspberry Pi 5, LiDAR/optical-flow stabilization, and AprilTag PID visual servoing, paired with off-grid yellow sticky-trap imaging units and rail-mounted crop trackers.',
      specs: [
        'Pixhawk ArduPilot + Raspberry Pi 5 UAV',
        'AprilTag Visual Servoing (1.73 s Alignment)',
        'Off-Grid Sticky-Trap Imager & Edge-Rail Camera',
      ],
      image: '/images/gallery/pest-monitoring.jpg',
    },
    {
      id: 'energyplus-greenlight-digital-twin',
      name: 'Crop–EnergyPlus Co-Simulation Framework',
      category: 'Thermodynamic Simulation',
      description:
        'Dynamic greenhouse simulation coupling EnergyPlus building energy models and GreenLight climate equations with physiological crop transpiration feedback via the EnergyPlus Python API to evaluate humidity errors, setpoint violations, and HVAC energy demand.',
      specs: [
        'EnergyPlus Python API Crop Coupling',
        'GreenLight Yield–Energy Trade-Off Model',
        'Transformer & RNN Microclimate Forecasters',
      ],
    },
    {
      id: 'physics-rl-sim-testbed',
      name: 'Multi-Physics Robotics Simulation Testbed',
      category: 'Simulation & Control Testbed',
      description:
        'Multi-physics simulation environment built with NVIDIA Isaac Sim, ROS 2 Gazebo, and PyBullet to train PPO curriculum balance policies under manipulator disturbances, analyze fruit transport shock, and evaluate peduncle cutting workspaces.',
      specs: [
        'PPO Curriculum Balance Control (±0.175 rad)',
        'ROS 2 Gazebo & NVIDIA Isaac Sim Environments',
        'PyBullet Fruit Bruising & Gripper Reachability',
      ],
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
      acronym: 'IITP',
      name: 'Institute of Information & Communications Technology Planning & Evaluation',
    },
    {
      acronym: 'Seoul Scholarship Foundation',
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
    googleScholarUrl:
      'https://scholar.google.com/citations?user=k74yTt8AAAAJ&hl=en',
    orcidUrl: 'https://orcid.org/0000-0003-4771-9365',
    githubOrgUrl: 'https://github.com/agtechresearch',
  },
  recruiting: {
    headline: 'Prospective Students & Research Interns',
    summary:
      'We accept Ph.D. and M.S. applicants as well as undergraduate research interns interested in agricultural robotics, computer vision, and greenhouse environmental modeling. Prospective candidates may send a CV and brief statement of research interests to Prof. Hyun Kwon Suh.',
    tracks: [
      'Legged & Aerial Robotics (ROS 2 / RL)',
      'Edge & 3D Computer Vision (Jetson / Diffusion)',
      'Greenhouse Energy Modeling (EnergyPlus)',
      'Automated Pest & Crop Sensing',
    ],
  },
};
