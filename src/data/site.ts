import type { SiteConfig } from '../types/content';
import { milestones } from './achievements';
import { projects } from './projects';
import { publications } from './publications';

const publishedPaperCount = publications.filter((p) =>
  ['journal', 'workshop', 'proceedings', 'preprint'].includes(p.format || '')
).length;

const conferencePresentationCount = publications.filter((p) =>
  ['oral', 'poster'].includes(p.format || '')
).length;

const patentTransferCount = milestones.filter(
  (m) => m.category === 'Patent & Tech Transfer'
).length;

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
    'The AgTech Research Lab at Sejong University develops legged mobile manipulators, multi-camera edge perception, thermodynamic greenhouse co-simulation, and off-grid crop monitoring systems for protected agriculture.',
  heroPhotos: [
    {
      src: '/images/home/chamdog-hero-cutout.jpg',
      alt: 'ChamDog autonomous quadruped mobile manipulator with 6-DoF arm and 3-finger peduncle cutter-gripper',
      caption:
        'ChamDog integrated legged mobile manipulator combining a Ghost Robotics Vision 60 base, a Kinova 6-DoF arm, tri-fisheye and wrist stereo vision, and a custom 3-finger cutter-gripper.',
    },
    {
      src: '/images/home/nexton-smartfarm-uav.jpg',
      alt: 'Autonomous scouting UAV flying along multi-tier strawberry beds at NextOn vertical smart farm',
      caption:
        'Autonomous indoor quadrotor UAV conducting crop scouting along multi-tier hydroponic strawberry aisles at NextOn vertical smart farm (Taebaek).',
    },
    {
      src: '/images/home/seongju-greenhouse-group.jpg',
      alt: 'Field trial with Prof. Hyun Kwon Suh, lab researchers, a GBARES collaborator, and Vision 60 quadruped at Seongju Korean Melon & Vegetable Research Institute',
      caption:
        'Field trial at the GBARES Seongju Korean Melon & Vegetable Research Institute with PI Prof. Hyun Kwon Suh, lab researchers, a GBARES collaborating researcher, and the Vision 60 platform.',
    },
    {
      src: '/images/home/lab-members-group.jpg',
      alt: 'Researchers of the AgTech Research Lab, Sejong University',
      caption:
        'Researchers of the AgTech Research Lab, Sejong University.',
    },
  ],
  metrics: [
    {
      value: String(publishedPaperCount),
      label: 'Published Papers',
      sublabel: 'Journals, Workshops & Proceedings Papers',
    },
    {
      value: String(conferencePresentationCount),
      label: 'Conference Presentations',
      sublabel: 'International & Domestic Oral/Poster',
    },
    {
      value: String(projects.length),
      label: 'Sponsored Grants',
      sublabel: 'National & Regional R&D Programs',
    },
    {
      value: String(patentTransferCount),
      label: 'Patents & Transfers',
      sublabel: 'Patent Filings & Industry Licensing',
    },
  ],
  pillars: [
    {
      id: 'quadruped-harvesting-robotics',
      code: '01',
      title: 'Field & Greenhouse Robotics',
      subtitle: 'Legged Mobile Manipulation & Autonomous Indoor UAVs',
      domain: 'Robotics & Harvesting',
      description:
        'We develop quadruped mobile manipulators (ChamDog), compliant peduncle cutter-grippers, reinforcement learning posture controllers, and vision-guided indoor UAVs for protected crop environments.',
      keywords: [
        'Quadruped Mobile Manipulation',
        'RL Posture & Sim-to-Real',
        'Autonomous Indoor UAVs',
      ],
      figure: '/images/figures/area-01-chamdog-system.jpg',
      figureCaption:
        'Fig. 1. ChamDog legged mobile manipulator in vertical Korean melon cultivation and onboard hardware schematic (IEEE ICRA 2026 Workshop).',
    },
    {
      id: '3d-deep-crop-vision',
      code: '02',
      title: 'Agricultural Computer Vision',
      subtitle: 'Multi-Camera BEV Scene Perception, Edge AI & Generative Models',
      domain: 'Computer Vision',
      description:
        'Our perception research covers multi-camera fisheye Bird’s-Eye-View (BEV) free-space mapping, pseudo-depth semantic segmentation, Jetson DLA INT8 on-device inference, and diffusion-based crop synthesis.',
      keywords: [
        'Multi-Camera BEV & Pseudo-Depth',
        'Jetson DLA On-Device Inference',
        'Diffusion Crop & Disease Synthesis',
      ],
      figure: '/images/figures/area-02-multicam-bev.jpg',
      figureCaption:
        'Fig. 2. Three-camera fisheye Double-Sphere geometric projection and BEV free-space segmentation architecture for greenhouse navigation.',
    },
    {
      id: 'smart-greenhouse-energy-simulation',
      code: '03',
      title: 'Greenhouse Modeling & Control',
      subtitle: 'Crop–EnergyPlus Co-Simulation & Microclimate Forecasting',
      domain: 'Greenhouse & Energy',
      description:
        'We couple EnergyPlus and GreenLight thermodynamic models with physiological crop heat and transpiration exchange via Python API, alongside deep time-series climate and yield forecasters.',
      keywords: [
        'Crop–EnergyPlus Co-Simulation',
        'GreenLight Yield–Energy Modeling',
        'Microclimate & Growth Forecasting',
      ],
      figure: '/images/figures/area-03-energyplus-cosim.png',
      figureCaption:
        'Fig. 3. Bidirectional Crop–EnergyPlus thermodynamic co-simulation coupling sensible and latent heat exchange at each timestep (CIGR 2026).',
    },
    {
      id: 'autonomous-sensing-digital-twins',
      code: '04',
      title: 'Crop & Pest Monitoring Systems',
      subtitle: 'Off-Grid Automated Sticky-Trap Imaging & Growth Phenotyping',
      domain: 'Sensing & AI',
      description:
        'We engineer solar-powered off-grid yellow sticky-trap imaging systems, rail-mounted multi-stage growth trackers, and native plant phenotyping pipelines for horticulture.',
      keywords: [
        'Solar Off-Grid Sticky-Trap Imager',
        'Rail-Camera Growth Tracking',
        'Horticultural Phenotyping (Sprout-AI)',
      ],
      figure: '/images/figures/area-04-pest-trap-system.jpg',
      figureCaption:
        'Fig. 4. Solar-powered off-grid sticky-trap pest monitoring unit: (a) 3D CAD assembly and (b) scheduled power and edge-compute cutaway (KSBEC 2026).',
    },
  ],
  platforms: [
    {
      id: 'chamdog-legged-manipulator',
      name: 'ChamDog Quadruped Manipulator',
      category: 'Legged Harvesting Robot',
      kind: 'hardware',
      description:
        'A Ghost Robotics Vision 60 quadruped integrated with a Kinova 6-DoF robotic arm, custom 3-finger peduncle cutter-gripper, multi-camera vision suite, and NVIDIA Jetson AGX Orin running DLA INT8 perception and Behavior Tree harvesting control in vertical Korean melon greenhouses.',
      specs: [
        'Ghost Robotics Vision 60 + Kinova 6-DoF Arm + 3-Finger Cutter-Gripper',
        'Jetson AGX Orin DLA INT8 Multi-Camera Perception',
        'Behavior Tree Harvesting Control',
      ],
      image: '/images/home/chamdog-harvesting-field.jpg',
    },
    {
      id: 'greenhouse-uav-edge-rail',
      name: 'Autonomous Indoor UAV & Off-Grid Pest Imager',
      category: 'Aerial & Off-Grid Sensing Hardware',
      kind: 'hardware',
      description:
        'Indoor scouting quadrotor UAVs equipped with VIO, optical-flow stabilization, and AprilTag visual servoing validated in NextOn multi-tier strawberry smart farms, paired with solar off-grid yellow sticky-trap imagers (Witty Pi scheduled power and YOLO11 ensemble) and rail-mounted strawberry growth trackers.',
      specs: [
        'VIO / Optical-Flow & AprilTag Visual Servoing Quadrotor UAVs (NextOn Vertical Smart Farm Trials)',
        'Solar Off-Grid Yellow Sticky-Trap Imager (Witty Pi + YOLO11 Ensemble)',
        'Rail-Mounted Multi-Stage Strawberry Growth Tracker',
      ],
      image: '/images/home/nexton-smartfarm-uav.jpg',
      imageCaption:
        'Autonomous quadrotor UAV conducting GPS-denied aisle navigation inside the NextOn Taebaek vertical smart farm.',
    },
    {
      id: 'chamdog-isaac-gazebo-sim',
      name: 'Quadruped Locomotion & Manipulation Simulation',
      category: 'NVIDIA Isaac Sim · ROS 2 Gazebo · MuJoCo',
      kind: 'simulation',
      image: '/images/simulations/chamdog-isaac-sim.jpg',
      imageCaption:
        'Parallel quadruped step-obstacle traversal training across multi-world environments in NVIDIA Isaac Sim.',
      description:
        'Multi-physics simulation suite combining NVIDIA Isaac Sim parallel reinforcement learning for step-obstacle locomotion and posture control, ROS 2 Gazebo greenhouse digital twins, and MuJoCo/Bullet Physics peduncle cutting and transport dynamics.',
      specs: [
        'NVIDIA Isaac Sim Parallel RL Training',
        'ROS 2 Gazebo Vertical Greenhouse Digital Twin',
        'MuJoCo & Bullet Physics Manipulation Analysis',
      ],
    },
    {
      id: 'uav-gazebo-px4-sim',
      name: 'Indoor Vertical-Farm UAV Simulation',
      category: 'Gazebo Harmonic · PX4 SITL · PPO Wind Control',
      kind: 'simulation',
      image: '/images/simulations/uav-vertical-farm-sim.jpg',
      imageCaption:
        'Autonomous Starling 2 quadrotor navigating 75 cm multi-tier vertical strawberry aisles in Gazebo Harmonic + PX4 SITL.',
      description:
        'Software-in-the-loop indoor flight simulator coupling Gazebo Harmonic 7-tier vertical farm geometry with PX4 SITL, VIO pose estimation, and surrogate-accelerated PPO crosswind compensation policies prior to field deployment.',
      specs: [
        'Gazebo Harmonic + PX4 v1.15 SITL',
        '7-Tier Narrow-Aisle (75 cm) VIO Navigation',
        'Surrogate PPO Crosswind Compensation',
      ],
    },
    {
      id: 'energyplus-greenlight-digital-twin',
      name: 'Crop–EnergyPlus Thermodynamic Co-Simulation',
      category: 'EnergyPlus Python API · GreenLight',
      kind: 'simulation',
      image: '/images/simulations/greenhouse-energyplus-3d.jpg',
      imageCaption:
        'Multi-span Venlo glasshouse 3D thermodynamic zoning model coupled with physiological crop heat exchange.',
      description:
        'Dynamic greenhouse simulation coupling multi-zone EnergyPlus building energy models and GreenLight climate equations with physiological crop transpiration feedback via the EnergyPlus Python API.',
      specs: [
        'EnergyPlus Python API Bidirectional Coupling',
        'Multi-Span 3D Microclimate Zoning',
        'GreenLight & Deep Time-Series Forecasters',
      ],
    },
  ],
  funders: [
    {
      acronym: 'MAFRA',
      name: 'Ministry of Agriculture, Food and Rural Affairs',
    },
    {
      acronym: 'MSIT / IITP',
      name: 'Ministry of Science and ICT & Institute of Information & Communications Technology Planning & Evaluation',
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
      acronym: 'MOE / Jeonnam / DUH',
      name: 'Ministry of Education, Jeonnam & Dong-A Health University ANCHOR-RISE',
    },
    {
      acronym: 'EPIS',
      name: 'Korea Agency of Education, Promotion and Information Service in Food, Agriculture, Forestry and Fisheries',
    },
    {
      acronym: 'Seoul Future Foundation',
      name: 'Seoul Metropolitan Government & Seoul Future Foundation (Seoul Scholarship Foundation)',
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
      'Legged Mobile Manipulation & Indoor UAVs (ROS 2 / RL)',
      'Multi-Camera BEV, Edge DLA & Diffusion Vision',
      'Crop–EnergyPlus Thermodynamic Co-Simulation',
      'Off-Grid Sticky-Trap & Horticultural Phenotyping Systems',
    ],
  },
};
