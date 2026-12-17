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
    'At Sejong University, we build robots that harvest Korean melons, develop onboard computer vision to monitor crops, and model how plants and greenhouse climates interact.',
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
      title: 'Field & Greenhouse Robotics',
      subtitle: 'Robotic harvesting and indoor flight',
      domain: 'Robotics & Harvesting',
      description:
        'We develop ChamDog, a four-legged robot that harvests Korean melons using a robotic arm and a compliant three-finger stem cutter-gripper, alongside autonomous drones that navigate narrow aisles in vertical farms.',
      keywords: [
        'Quadruped Harvesting Robotics',
        'RL Locomotion & Sim-to-Real',
        'Autonomous Indoor UAVs',
      ],
      figure: '/images/figures/area-01-chamdog-system.jpg',
      figureCaption:
        'ChamDog quadruped harvesting robot and onboard sensor-arm layout.',
    },
    {
      id: '3d-deep-crop-vision',
      code: '02',
      title: 'Agricultural Computer Vision',
      subtitle: 'Multi-camera navigation and crop imaging',
      domain: 'Computer Vision',
      description:
        'We combine multiple fisheye cameras for bird’s-eye-view free-space mapping, use pseudo-depth cues to improve scene segmentation on embedded Jetson accelerators, and train diffusion models to augment plant disease datasets.',
      keywords: [
        'Multi-Camera BEV & Pseudo-Depth',
        'Jetson DLA On-Device Inference',
        'Diffusion Crop & Disease Synthesis',
      ],
      figure: '/images/figures/area-02-multicam-bev.jpg',
      figureCaption:
        'Multi-camera fisheye bird’s-eye-view pipeline for greenhouse free-space mapping.',
    },
    {
      id: 'smart-greenhouse-energy-simulation',
      code: '03',
      title: 'Greenhouse Modeling & Control',
      subtitle: 'Coupled crop–climate models and energy forecasting',
      domain: 'Greenhouse & Energy',
      description:
        'Plants release heat and water vapor as they grow, reshaping temperature and humidity inside a greenhouse. We couple physiological crop models with EnergyPlus and GreenLight to study yield and energy use, and train time-series models to forecast microclimates.',
      keywords: [
        'Coupled Crop–EnergyPlus Simulation',
        'GreenLight Yield–Energy Modeling',
        'Microclimate & Growth Forecasting',
      ],
      figure: '/images/figures/area-03-energyplus-cosim.png',
      figureCaption:
        'Bidirectional crop and EnergyPlus simulation exchanging heat and transpiration at each timestep.',
    },
    {
      id: 'autonomous-sensing-digital-twins',
      code: '04',
      title: 'Crop & Pest Monitoring Systems',
      subtitle: 'Off-grid insect imaging and plant phenotyping',
      domain: 'Sensing & AI',
      description:
        'We build solar-powered cameras that photograph insects on yellow sticky traps without grid power, rail-mounted cameras that track strawberry growth stages, and image-based plant phenotyping tools.',
      keywords: [
        'Solar Off-Grid Sticky-Trap Imager',
        'Rail-Camera Growth Tracking',
        'Horticultural Phenotyping (Sprout-AI)',
      ],
      figure: '/images/figures/area-04-pest-trap-system.jpg',
      figureCaption: 'Solar-powered sticky-trap pest monitoring unit.',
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

export interface ResearchTheme {
  id: string;
  title: string;
  jumpLabel: string;
  subtitle: string;
  paragraphs: string[];
  figure: ResearchFigure;
  gallery?: ResearchFigure[];
  galleryWrapperId?: string;
  galleryLayout?: 'two-col-cover' | 'stacked-contained';
}

export const researchThemes: ResearchTheme[] = [
  {
    id: 'quadruped-harvesting-robotics',
    title: 'Field & Greenhouse Robotics',
    jumpLabel: 'Field & Greenhouse Robotics',
    subtitle:
      'Legged mobile manipulation, reinforcement-learning locomotion, and GPS-denied indoor aerial scouting',
    paragraphs: [
      'Our Korean melon harvesting robot, ChamDog, integrates a Ghost Robotics Vision 60 quadruped base with a 6-DoF Kinova manipulator, a compliant three-finger peduncle cutter-gripper, onboard Jetson AGX Orin compute, and a rear fruit collection box for vertical greenhouse cultivation. A perception-triggered behavior tree coordinates greenhouse aisle traversal, fruit approach, stem cutting, and placement into the carrier. Before field deployment, we train parallel reinforcement-learning locomotion policies in NVIDIA Isaac Sim so the quadruped steps cleanly over greenhouse floor rails and maintains posture balance under manipulator payloads, while companion ROS 2 Gazebo, MuJoCo, and Bullet Physics environments evaluate trellis reachability and fruit transport safety.',
      'In multi-tier indoor vertical farms without GPS reception, our custom quadrotors conduct automated strawberry crop scouting along tight 75 cm cultivation corridors. Fusing visual-inertial odometry (VIO), optical-flow stabilization, and AprilTag visual servoing, the drone aligns with stacked shelves and acquires tier-by-tier crop imagery. To validate corridor navigation and controller robustness against ventilation turbulence, we run closed-loop Gazebo Sim and PX4 software-in-the-loop (SITL) simulations of a seven-tier vertical farm and train surrogate PPO policies that compensate for HVAC crosswind disturbances.',
    ],
    figure: {
      src: '/images/figures/area-01-chamdog-system.jpg',
      title: 'ChamDog Hardware & Subsystem Architecture',
      caption:
        'ChamDog hardware configuration across greenhouse trials, indoor calibration testbed, and labeled subsystems (Vision 60 base, Kinova 6-DoF arm, cutter-gripper, front and leg cameras, Jetson AGX Orin housing, and fruit collection box).',
    },
    galleryWrapperId: 'platforms',
    galleryLayout: 'two-col-cover',
    gallery: [
      {
        id: 'chamdog-legged-manipulator',
        src: '/images/home/chamdog-harvesting-field.jpg',
        title: 'ChamDog Quadruped Harvesting Robot',
        caption:
          'ChamDog conducting autonomous Korean melon harvesting trials in a vertical-trellis greenhouse.',
        objectPosition: 'object-[center_38%]',
      },
      {
        id: 'chamdog-isaac-gazebo-sim',
        src: '/images/simulations/chamdog-isaac-sim.jpg',
        title: 'Quadruped Locomotion Training in NVIDIA Isaac Sim',
        caption:
          'Parallel step-obstacle locomotion policy training for the quadruped platform in NVIDIA Isaac Sim.',
        objectPosition: 'object-center',
      },
      {
        id: 'greenhouse-uav-edge-rail',
        src: '/images/home/nexton-smartfarm-uav.jpg',
        title: 'Autonomous Indoor Scouting UAV',
        caption:
          'Autonomous indoor quadrotor navigating narrow stacked strawberry beds under LED lighting.',
        objectPosition: 'object-[center_85%]',
      },
      {
        id: 'uav-gazebo-px4-sim',
        src: '/images/simulations/uav-vertical-farm-sim.jpg',
        title: 'Indoor Vertical-Farm UAV Simulation',
        caption:
          'Gazebo Sim and PX4 SITL indoor flight simulation along 75 cm multi-tier vertical-farm corridors.',
        objectPosition: 'object-center',
      },
    ],
  },
  {
    id: '3d-deep-crop-vision',
    title: 'Agricultural Computer Vision',
    jumpLabel: 'Agricultural Computer Vision',
    subtitle:
      'Multi-camera BEV geometry, embedded edge perception, and generative vision-language crop diagnostics',
    paragraphs: [
      'For mobile navigation through cluttered greenhouse rows, we fuse synchronized left, front, and right fisheye camera streams (288 × 512) through a shared ResNet-101 encoder and parameter-free Double-Sphere geometric projection across multiple height planes (z = 0, 0.5, 1.0, 1.5 m) to predict 120 × 120 bird’s-eye-view (BEV) free-space maps at 5 cm/cell resolution. Alongside BEV occupancy, we investigate class-wise pseudo-depth fusion in semantic segmentation and multi-task depth–segmentation architectures, deploying YOLOv11 instance segmentation and INT8-quantized pipelines onto NVIDIA Jetson AGX Orin Deep Learning Accelerators (DLAs) for real-time onboard inference.',
      'For crop pathology and phenotyping under scarce or imbalanced field annotations, we formulate pathology-informed vision-language prompts that enable cross-crop fire blight detection without target-crop supervision. We further develop in-backbone latent diffusion and Stable Diffusion data augmentation to mitigate severe class imbalance in strawberry powdery mildew classification, feedback-guided diffusion for greenhouse tomato growth forecasting under sensor resolution mismatch, and 3D partial point-cloud deep learning (PointRAFT) for non-destructive potato tuber weight estimation.',
    ],
    figure: {
      src: '/images/figures/area-02-multicam-bev.jpg',
      title: 'Multi-Camera Fisheye BEV Free-Space Pipeline',
      caption:
        'Three-camera fisheye (288 × 512) ResNet-101 encoder, Double-Sphere multi-height sampling (z = 0 to 1.5 m), height compression, and ResNet-18 BEV decoder predicting a 120 × 120 free-space grid at 5 cm/cell.',
    },
  },
  {
    id: 'smart-greenhouse-energy-simulation',
    title: 'Greenhouse Modeling & Control',
    jumpLabel: 'Greenhouse Modeling & Control',
    subtitle:
      'Bidirectional crop–EnergyPlus co-simulation, Venlo thermal zoning, and microclimate forecasting',
    paragraphs: [
      'Because actively transpiring crops reshape indoor greenhouse thermodynamics, static building energy models misestimate heating and cooling loads. We establish a bidirectional co-simulation through the EnergyPlus Python API that links a 3D multi-span Venlo glasshouse thermal zoning model (partitioned into lower cultivation and upper roof zones) with physiological crop models—exchanging air temperature, humidity, and transmitted solar radiation against sensible heat, latent transpiration, longwave radiation, and leaf temperature at every timestep. Combined with GreenLight crop-yield and energy-efficiency analyses, this framework evaluates setpoint violations, heating demand, and ventilation strategies across seasonal cultivation scenarios.',
      'To support predictive climate regulation, we train and benchmark Transformer, LSTM/RNN, Prophet, and gradient-boosted time-series models that forecast greenhouse temperature, relative humidity, CO2 concentration, and crop growth indicators across varying horizons. These coupled physical and data-driven models guide multi-objective environmental control architectures that balance crop productivity with energy cost.',
    ],
    figure: {
      src: '/images/figures/area-03-energyplus-cosim.png',
      title: 'Bidirectional Crop–EnergyPlus Co-Simulation Loop',
      caption:
        'Timestep-synchronized EnergyPlus Python API coupling exchanging indoor climate states with crop sensible, latent, and longwave heat fluxes.',
    },
    galleryLayout: 'stacked-contained',
    gallery: [
      {
        id: 'energyplus-greenlight-digital-twin',
        src: '/images/simulations/greenhouse-energyplus-3d.jpg',
        title: '3D Multi-Span Venlo Glasshouse Thermal Zoning Model',
        caption:
          '3D thermal zoning geometry of the multi-span Venlo glasshouse partitioned into lower cultivation and upper roof zones for EnergyPlus and GreenLight energy analysis.',
      },
    ],
  },
  {
    id: 'autonomous-sensing-digital-twins',
    title: 'Crop & Pest Monitoring Systems',
    jumpLabel: 'Crop & Pest Monitoring',
    subtitle:
      'Off-grid sticky-trap scouting, rail-camera growth tracking, and phenotype-grounded garden design',
    paragraphs: [
      'To automate greenhouse pest surveillance without external grid wiring, we built a solar-powered sticky-trap imaging node governed by a Witty Pi power-scheduling controller that wakes the camera at scheduled intervals to photograph insects on yellow sticky traps for automated YOLO ensemble scouting. For continuous crop tracking across cultivation benches, we also deploy rail-mounted edge camera systems paired with multi-stage deep-learning detectors that quantify strawberry flowering, fruit set, and ripening progression over time.',
      'Extending image-based plant phenotyping into ecological horticulture, our Sprout-AI platform integrates native plant phenotype and habitat records with environment-aware generative AI to synthesize site-adapted garden designs. Complementing automated optical scouting, we also collaborate on assessing wearable plant sensors and hyperspectral imaging for early detection of crop physiological and drought stress.',
    ],
    figure: {
      src: '/images/figures/area-04-pest-trap-system.jpg',
      title: 'Off-Grid Solar Sticky-Trap Imaging Assembly',
      caption:
        'CAD assembly of the off-grid solar sticky-trap imaging unit: (a) dual solar panels, camera enclosure, and sticky-trap mount; (b) cutaway view of the internal Witty Pi power-scheduling and camera module.',
    },
  },
];
