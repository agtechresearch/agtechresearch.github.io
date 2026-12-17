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
    'The AgTech Research Lab at Sejong University develops quadruped harvesting robots, multi-camera edge perception, thermodynamic greenhouse co-simulation, and off-grid crop monitoring systems for protected agriculture.',
  heroPhotos: [
    {
      src: '/images/home/chamdog-hero-cutout.jpg',
      alt: 'ChamDog autonomous Korean melon harvesting quadruped robot',
      caption: 'ChamDog quadruped harvesting robot',
    },
    {
      src: '/images/home/nexton-smartfarm-uav.jpg',
      alt: 'Autonomous indoor UAV flying along multi-tier vertical strawberry beds',
      caption: 'Autonomous indoor UAV in a vertical farm',
    },
    {
      src: '/images/home/seongju-greenhouse-group.jpg',
      alt: 'Field trial at Seongju Korean Melon & Vegetable Research Institute',
    },
    {
      src: '/images/home/lab-members-group.jpg',
      alt: 'Researchers of the AgTech Research Lab, Sejong University',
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
      subtitle: 'Quadruped Harvesting Robots & Autonomous Indoor UAVs',
      domain: 'Robotics & Harvesting',
      description:
        'Autonomous quadruped harvesting robots (ChamDog), compliant peduncle cutter-grippers, RL locomotion controllers, and vision-guided indoor UAVs.',
      keywords: [
        'Quadruped Harvesting Robotics',
        'RL Locomotion & Sim-to-Real',
        'Autonomous Indoor UAVs',
      ],
      figure: '/images/figures/area-01-chamdog-system.jpg',
      figureCaption:
        'Fig. 1. ChamDog quadruped harvesting robot and onboard system overview.',
    },
    {
      id: '3d-deep-crop-vision',
      code: '02',
      title: 'Agricultural Computer Vision',
      subtitle: 'Multi-Camera BEV Perception, On-Device AI & Generative Vision',
      domain: 'Computer Vision',
      description:
        'Multi-camera fisheye BEV free-space mapping, pseudo-depth segmentation, Jetson DLA INT8 inference, and diffusion crop synthesis.',
      keywords: [
        'Multi-Camera BEV & Pseudo-Depth',
        'Jetson DLA On-Device Inference',
        'Diffusion Crop & Disease Synthesis',
      ],
      figure: '/images/figures/area-02-multicam-bev.jpg',
      figureCaption:
        'Fig. 2. Multi-camera fisheye BEV free-space perception architecture.',
    },
    {
      id: 'smart-greenhouse-energy-simulation',
      code: '03',
      title: 'Greenhouse Modeling & Control',
      subtitle: 'Crop–EnergyPlus Co-Simulation & Microclimate Forecasting',
      domain: 'Greenhouse & Energy',
      description:
        'Bidirectional EnergyPlus and GreenLight thermodynamic co-simulation coupled with crop transpiration feedback and deep climate forecasting.',
      keywords: [
        'Crop–EnergyPlus Co-Simulation',
        'GreenLight Yield–Energy Modeling',
        'Microclimate & Growth Forecasting',
      ],
      figure: '/images/figures/area-03-energyplus-cosim.png',
      figureCaption:
        'Fig. 3. Bidirectional Crop–EnergyPlus thermodynamic co-simulation.',
    },
    {
      id: 'autonomous-sensing-digital-twins',
      code: '04',
      title: 'Crop & Pest Monitoring Systems',
      subtitle: 'Off-Grid Sticky-Trap Imaging & Horticultural Phenotyping',
      domain: 'Sensing & AI',
      description:
        'Solar-powered off-grid sticky-trap pest monitors, rail-mounted growth trackers, and horticultural phenotyping pipelines.',
      keywords: [
        'Solar Off-Grid Sticky-Trap Imager',
        'Rail-Camera Growth Tracking',
        'Horticultural Phenotyping (Sprout-AI)',
      ],
      figure: '/images/figures/area-04-pest-trap-system.jpg',
      figureCaption:
        'Fig. 4. Solar-powered off-grid sticky-trap pest monitoring unit.',
    },
  ],
  platforms: [
    {
      id: 'chamdog-legged-manipulator',
      name: 'ChamDog Quadruped Harvesting Robot',
      category: 'Vision 60 · Kinova 6-DoF · Jetson AGX Orin',
      kind: 'hardware',
      description:
        'Integrated quadruped platform with a 6-DoF arm, 3-finger peduncle cutter-gripper, multi-camera DLA perception, and Behavior Tree harvesting control.',
      specs: [
        'Ghost Robotics Vision 60 + Kinova 6-DoF Arm + 3-Finger Cutter-Gripper',
        'Jetson AGX Orin DLA INT8 Multi-Camera Perception',
        'Behavior Tree Harvesting Control',
      ],
      image: '/images/home/chamdog-harvesting-field.jpg',
      imageCaption:
        'ChamDog quadruped harvesting robot in vertical Korean melon cultivation.',
    },
    {
      id: 'greenhouse-uav-edge-rail',
      name: 'Autonomous Indoor Scouting UAV',
      category: 'VIO · Optical Flow · AprilTag Visual Servoing',
      kind: 'hardware',
      description:
        'GPS-denied quadrotor UAV for autonomous narrow-aisle alignment and multi-tier strawberry growth scouting in vertical farms.',
      specs: [
        'VIO / Optical-Flow & AprilTag Visual Servoing Quadrotor UAVs (Multi-Tier Vertical Smart Farm Trials)',
        'Solar Off-Grid Yellow Sticky-Trap Imager (Witty Pi + YOLO11 Ensemble)',
        'Rail-Mounted Multi-Stage Strawberry Growth Tracker',
      ],
      image: '/images/home/nexton-smartfarm-uav.jpg',
      imageCaption:
        'Autonomous quadrotor UAV navigating a multi-tier vertical strawberry aisle.',
    },
    {
      id: 'chamdog-isaac-gazebo-sim',
      name: 'Quadruped Locomotion & Manipulation Simulation',
      category: 'NVIDIA Isaac Sim · ROS 2 Gazebo · MuJoCo',
      kind: 'simulation',
      image: '/images/simulations/chamdog-isaac-sim.jpg',
      imageCaption:
        'Parallel quadruped step-obstacle traversal training in NVIDIA Isaac Sim.',
      description:
        'Parallel RL training for step-obstacle traversal and posture balance alongside greenhouse digital twins and peduncle cutting workspaces.',
      specs: [
        'NVIDIA Isaac Sim Parallel RL Training',
        'ROS 2 Gazebo Vertical Greenhouse Digital Twin',
        'MuJoCo & Bullet Physics Manipulation Analysis',
      ],
    },
    {
      id: 'uav-gazebo-px4-sim',
      name: 'Indoor Vertical-Farm UAV Simulation',
      category: 'Gazebo Sim · PX4 SITL · PPO Wind Control',
      kind: 'simulation',
      image: '/images/simulations/uav-vertical-farm-sim.jpg',
      imageCaption:
        'Autonomous quadrotor navigating 75 cm vertical farm aisles in Gazebo Sim + PX4 SITL.',
      description:
        'Software-in-the-loop 7-tier narrow-aisle flight simulator with VIO pose estimation and surrogate PPO crosswind compensation.',
      specs: [
        'Gazebo Sim + PX4 SITL',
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
        'Multi-span Venlo glasshouse 3D thermodynamic zoning model.',
      description:
        'Multi-span Venlo glasshouse 3D zoning model bidirectionally coupled with physiological crop heat and transpiration exchange.',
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
      'Quadruped Robotics, Manipulation & Indoor UAVs (ROS 2 / RL)',
      'Multi-Camera BEV, Edge DLA & Diffusion Vision',
      'Crop–EnergyPlus Thermodynamic Co-Simulation',
      'Off-Grid Sticky-Trap & Horticultural Phenotyping Systems',
    ],
  },
};
