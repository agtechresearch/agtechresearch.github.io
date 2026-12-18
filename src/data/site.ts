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
    'At Sejong University, we research autonomous robotics, computer vision, and environmental modeling for protected horticulture. We build robots and intelligent sensing systems for greenhouses and indoor vertical farms while developing physics- and data-driven strategies for climate and energy control.',
  heroPhotos: [
    {
      src: '/images/home/chamdog-hero-transparent.webp',
      alt: 'ChamDog quadruped robot for autonomous Korean melon harvesting',
      caption: 'ChamDog quadruped harvesting robot',
    },
    {
      src: '/images/home/nexton-smartfarm-uav.jpg',
      alt: 'Autonomous indoor drone flying along multi-tier strawberry beds',
      caption: 'Autonomous indoor drone in a vertical farm',
    },
    {
      src: '/images/home/seongju-greenhouse-group.jpg',
      alt: 'Field trial at the Seongju Korean Melon & Vegetable Research Institute (GBARES)',
    },
    {
      src: '/images/home/lab-members-group.jpg',
      alt: 'Members of the AgTech Research Lab, Sejong University',
    },
  ],
  metrics: [
    {
      value: String(publishedPaperCount),
      label: 'Published Papers',
      sublabel: 'Journal, Workshop & Proceedings Papers',
    },
    {
      value: String(conferencePresentationCount),
      label: 'Conference Presentations',
      sublabel: 'International & Domestic Oral & Poster',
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
      title: 'Greenhouse & Vertical-Farm Robotics',
      domain: 'Robotics & Harvesting',
      description:
        'In greenhouses, we develop the ChamDog quadruped robot for autonomous harvesting of vertically grown Korean melons (locally known as chamoe). In indoor vertical farms, we develop autonomous aerial robots for crop scouting across multi-tier strawberry beds, supported by physics-based locomotion and flight simulation.',
      keywords: [
        'Quadruped Harvesting Robotics',
        'RL Locomotion & Sim-to-Real',
        'Autonomous Indoor UAVs',
      ],
      figure: '/images/figures/area-01-chamdog-system.jpg',
      figureCaption:
        'ChamDog quadruped harvesting robot and onboard system layout.',
    },
    {
      id: '3d-deep-crop-vision',
      code: '02',
      title: 'Agricultural Computer Vision',
      domain: 'Computer Vision',
      description:
        'We develop 2D and 3D computer vision models for agricultural environments, covering multi-camera scene understanding for robot navigation, visual recognition of crop growth and diseases, and real-time inference on embedded edge hardware.',
      keywords: [
        'Multi-Camera 3D Scene Perception',
        'Crop Growth & Disease Recognition',
        'Lightweight On-Device Vision Inference',
      ],
      figure: '/images/figures/area-02-multicam-bev.jpg',
      figureCaption:
        'Multi-camera bird’s-eye-view perception pipeline for greenhouse navigation.',
    },
    {
      id: 'smart-greenhouse-energy-simulation',
      code: '03',
      title: 'Greenhouse Modeling & Control',
      domain: 'Greenhouse & Energy',
      description:
        'We model the coupled physical interactions between crop physiology and indoor environments to simulate greenhouse microclimates, analyze energy consumption, and develop data-driven climate control strategies.',
      keywords: [
        'Coupled Crop–Climate Simulation',
        'Physics-Based Energy Modeling',
        'Microclimate & Growth Forecasting',
      ],
      figure: '/images/figures/area-03-energyplus-cosim.png',
      figureCaption:
        'Coupled simulation of greenhouse microclimate and crop physiology.',
    },
    {
      id: 'autonomous-sensing-digital-twins',
      code: '04',
      title: 'Crop & Pest Monitoring Systems',
      domain: 'Sensing & AI',
      description:
        'We design low-power automated imaging hardware and vision-based sensing systems that continuously monitor pest populations and crop growth in protected cultivation with minimal manual labor.',
      keywords: [
        'Automated Pest Surveillance',
        'Crop Growth Monitoring',
        'Low-Power Field Imaging Pipelines',
      ],
      figure: '/images/figures/area-04-pest-trap-system.jpg',
      figureCaption: 'Off-grid solar-powered pest imaging unit.',
    },
  ],
  platforms: [
    {
      id: 'chamdog-legged-manipulator',
      name: 'ChamDog Quadruped Harvesting Robot',
      category: 'Vision 60 · Kinova 6-DoF · Jetson AGX Orin',
      kind: 'hardware',
      description:
        'ChamDog pairs a Ghost Robotics Vision 60 quadruped with a 6-DoF Kinova arm and a three-finger stem cutter-gripper to harvest vertically grown Korean melons. Onboard multi-camera perception runs in INT8 on a Jetson AGX Orin DLA, coordinating navigation and picking through a behavior tree.',
      specs: [
        'Ghost Robotics Vision 60 quadruped with Kinova 6-DoF arm and 3-finger cutter-gripper',
        'Jetson AGX Orin DLA INT8 multi-camera perception',
        'Behavior-tree harvesting control',
      ],
      image: '/images/home/chamdog-harvesting-field.jpg',
      imageCaption:
        'ChamDog quadruped harvesting robot operating in a vertical Korean melon greenhouse.',
    },
    {
      id: 'greenhouse-uav-edge-rail',
      name: 'Autonomous Indoor Scouting UAV',
      category: 'VIO · Optical Flow · AprilTag Visual Servoing',
      kind: 'hardware',
      description:
        'We fly custom quadrotors inside GPS-denied vertical farms to inspect stacked strawberry beds. Using visual-inertial odometry, optical flow, and AprilTag visual servoing, the drone aligns with narrow cultivation corridors and captures crop imagery at each tier.',
      specs: [
        'Visual-inertial odometry (VIO) and optical-flow stabilization without GPS',
        'AprilTag visual servoing for narrow corridor alignment',
        'Multi-tier crop imaging along stacked vertical strawberry beds',
      ],
      image: '/images/home/nexton-smartfarm-uav.jpg',
      imageCaption:
        'Autonomous indoor quadrotor UAV flying along multi-tier vertical strawberry beds.',
    },
    {
      id: 'chamdog-isaac-gazebo-sim',
      name: 'Quadruped Locomotion & Manipulation Simulation',
      category: 'NVIDIA Isaac Sim · ROS 2 Gazebo · MuJoCo',
      kind: 'simulation',
      image: '/images/simulations/chamdog-isaac-sim.jpg',
      imageCaption:
        'Parallel quadruped step-obstacle training in NVIDIA Isaac Sim.',
      description:
        'We train locomotion policies in parallel in NVIDIA Isaac Sim so the quadruped can step over greenhouse ridges and keep its balance under arm payloads. Companion ROS 2 Gazebo, MuJoCo, and Bullet environments let us test vertical greenhouse navigation and stem-cutting reachability before field deployment.',
      specs: [
        'NVIDIA Isaac Sim parallel reinforcement-learning locomotion training',
        'ROS 2 Gazebo vertical greenhouse environment',
        'MuJoCo and Bullet physics manipulation and reachability analysis',
      ],
    },
    {
      id: 'uav-gazebo-px4-sim',
      name: 'Indoor Vertical-Farm UAV Simulation',
      category: 'Gazebo Sim · PX4 SITL · PPO Wind Control',
      kind: 'simulation',
      image: '/images/simulations/uav-vertical-farm-sim.jpg',
      imageCaption:
        'Autonomous quadrotor flying along 75 cm corridors in a simulated vertical farm using Gazebo Sim and PX4 SITL.',
      description:
        'Using Gazebo Sim and PX4 software-in-the-loop, we simulate autonomous flight inside a seven-tier vertical farm with 75 cm corridors. The simulator tests visual-inertial pose estimation alongside reinforcement-learning controllers trained to compensate for HVAC crosswinds.',
      specs: [
        'Gazebo Sim and PX4 software-in-the-loop flight simulation',
        'Seven-tier 75 cm narrow-corridor VIO navigation',
        'Surrogate PPO crosswind disturbance compensation',
      ],
    },
    {
      id: 'energyplus-greenlight-digital-twin',
      name: 'Coupled Crop–EnergyPlus Greenhouse Simulation',
      category: 'EnergyPlus Python API · GreenLight',
      kind: 'simulation',
      image: '/images/simulations/greenhouse-energyplus-3d.jpg',
      imageCaption:
        '3D thermal zoning model of a multi-span Venlo glasshouse.',
      description:
        'We couple a 3D multi-span Venlo glasshouse model in EnergyPlus with physiological crop models via the Python API so plant transpiration and sensible heat exchange update the indoor climate at every timestep. Together with GreenLight and deep time-series models, the framework evaluates heating demand, ventilation, and crop microclimates.',
      specs: [
        'Bidirectional EnergyPlus Python API coupling with physiological crop models',
        'Multi-span Venlo glasshouse 3D microclimate zoning',
        'GreenLight energy modeling and deep time-series forecasting',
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
      acronym: 'Seoul Scholarship Foundation',
      name: 'Seoul Scholarship Foundation',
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
    headline: 'Joining the Lab',
    summary:
      'We welcome inquiries from prospective M.S. and Ph.D. students as well as undergraduate interns interested in agricultural robotics, computer vision, and greenhouse modeling. Please email Prof. Hyun Kwon Suh with your CV and a short note on the research topics you would like to pursue.',
    tracks: [
      'Robot locomotion, manipulation, and indoor drone flight',
      'Computer vision for robot navigation and crop monitoring',
      'Greenhouse climate modeling and energy simulation',
      'Automated pest scouting and plant phenotyping',
    ],
  },
};

export interface ResearchFigure {
  id?: string;
  src: string;
  title: string;
  caption: string;
  objectPosition?: string;
}

export interface ResearchSubtrack {
  id?: string;
  heading: string;
  description: string;
  figure?: ResearchFigure;
  gallery?: ResearchFigure[];
  galleryWrapperId?: string;
  galleryLayout?: 'two-col-cover' | 'stacked-contained';
}

export interface ResearchTheme {
  id: string;
  title: string;
  jumpLabel: string;
  subtitle?: string;
  paragraphs?: string[];
  figure?: ResearchFigure;
  gallery?: ResearchFigure[];
  galleryWrapperId?: string;
  galleryLayout?: 'two-col-cover' | 'stacked-contained';
  subtracks?: ResearchSubtrack[];
}

export const researchThemes: ResearchTheme[] = [
  {
    id: 'quadruped-harvesting-robotics',
    title: 'Greenhouse & Vertical-Farm Robotics',
    jumpLabel: 'Greenhouse & Vertical-Farm Robotics',
    subtracks: [
      {
        id: 'chamdog-korean-melon-harvesting',
        heading: 'Korean Melon Greenhouse Harvesting (ChamDog)',
        description:
          'For vertical greenhouse cultivation of Korean melons (locally known as chamoe), we develop the ChamDog quadruped harvesting robot equipped with a 6-DoF arm, a compliant three-finger stem-cutting gripper, and onboard perception. Prior to greenhouse trials, we train rail-stepping locomotion and payload posture balance in NVIDIA Isaac Sim and companion physics simulators.',
        figure: {
          src: '/images/figures/area-01-chamdog-system.jpg',
          title: 'ChamDog Hardware & Subsystem Architecture',
          caption:
            'ChamDog quadruped harvesting robot and onboard system layout.',
        },
        galleryWrapperId: 'platforms',
        galleryLayout: 'two-col-cover',
        gallery: [
          {
            id: 'chamdog-legged-manipulator',
            src: '/images/home/chamdog-harvesting-field.jpg',
            title: 'ChamDog Quadruped Harvesting Robot',
            caption:
              'ChamDog harvesting vertically grown Korean melons (chamoe) in a greenhouse.',
            objectPosition: 'object-[center_38%]',
          },
          {
            id: 'chamdog-isaac-gazebo-sim',
            src: '/images/simulations/chamdog-isaac-sim.jpg',
            title: 'Quadruped Locomotion Training in NVIDIA Isaac Sim',
            caption:
              'Parallel quadruped locomotion training over step obstacles in NVIDIA Isaac Sim.',
            objectPosition: 'object-center',
          },
        ],
      },
      {
        id: 'vertical-farm-strawberry-uav',
        heading: 'Indoor Vertical-Farm Strawberry Scouting (Autonomous UAV)',
        description:
          'In a separate project for GPS-denied indoor vertical farms, we develop custom quadrotors that navigate narrow corridors to scout multi-tier hydroponic strawberry beds using visual-inertial odometry and AprilTag guidance. Corridor alignment and ventilation-crosswind rejection are validated in closed-loop Gazebo Sim and PX4 software-in-the-loop simulations.',
        galleryLayout: 'two-col-cover',
        gallery: [
          {
            id: 'greenhouse-uav-edge-rail',
            src: '/images/home/nexton-smartfarm-uav.jpg',
            title: 'Autonomous Indoor Scouting UAV',
            caption:
              'Autonomous indoor quadrotor scouting multi-tier strawberry beds in a vertical farm.',
            objectPosition: 'object-[center_85%]',
          },
          {
            id: 'uav-gazebo-px4-sim',
            src: '/images/simulations/uav-vertical-farm-sim.jpg',
            title: 'Indoor Vertical-Farm UAV Simulation',
            caption:
              'Gazebo and PX4 indoor flight simulation inside a multi-tier vertical farm.',
            objectPosition: 'object-center',
          },
        ],
      },
    ],
  },
  {
    id: '3d-deep-crop-vision',
    title: 'Agricultural Computer Vision',
    jumpLabel: 'Agricultural Computer Vision',
    paragraphs: [
      'We develop computer vision and 3D scene perception methods that enable autonomous systems to understand complex agricultural environments in real time. Our work encompasses multi-camera spatial mapping for robot navigation, visual recognition of crops, pests, and diseases, and lightweight model optimization for onboard edge deployment.',
    ],
    figure: {
      src: '/images/figures/area-02-multicam-bev.jpg',
      title: 'Multi-Camera Bird’s-Eye-View Perception Pipeline',
      caption:
        'Multi-camera bird’s-eye-view perception pipeline for greenhouse navigation.',
    },
  },
  {
    id: 'smart-greenhouse-energy-simulation',
    title: 'Greenhouse Modeling & Control',
    jumpLabel: 'Greenhouse Modeling & Control',
    paragraphs: [
      'We model the coupled physical interactions between crop physiology and indoor greenhouse environments to simulate microclimate dynamics and energy consumption. Combining physics-based simulation with data-driven modeling, we develop climate control strategies that balance crop productivity and energy efficiency.',
    ],
    figure: {
      src: '/images/figures/area-03-energyplus-cosim.png',
      title: 'Bidirectional Crop–Greenhouse Co-Simulation Loop',
      caption:
        'Coupled simulation of greenhouse microclimate and crop physiology.',
    },
    galleryLayout: 'stacked-contained',
    gallery: [
      {
        id: 'energyplus-greenlight-digital-twin',
        src: '/images/simulations/greenhouse-energyplus-3d.jpg',
        title: '3D Multi-Zone Greenhouse Thermal Simulation Model',
        caption: '3D multi-zone greenhouse thermal simulation model.',
      },
    ],
  },
  {
    id: 'autonomous-sensing-digital-twins',
    title: 'Crop & Pest Monitoring Systems',
    jumpLabel: 'Crop & Pest Monitoring',
    paragraphs: [
      'We design automated imaging hardware and deep-learning sensing pipelines for continuous pest surveillance and crop growth monitoring in protected cultivation. By integrating low-power field cameras with automated visual analysis, our systems track pest populations and plant development stages with minimal manual labor.',
    ],
    figure: {
      src: '/images/figures/area-04-pest-trap-system.jpg',
      title: 'Automated Off-Grid Pest Monitoring Unit',
      caption: 'Off-grid solar-powered pest imaging unit.',
    },
  },
];
