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
    'At Sejong University, we build robots that harvest Korean melons (locally known as chamoe), develop onboard computer vision to monitor crops, and model how plants and greenhouse climates interact.',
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
      subtitle:
        'Quadruped Korean melon harvesting and indoor vertical-farm drone scouting',
      domain: 'Robotics & Harvesting',
      description:
        'We develop ChamDog, a four-legged robot that harvests vertically grown Korean melons (locally known as chamoe) in greenhouses, alongside autonomous quadrotors that scout multi-tier strawberry beds in indoor vertical farms.',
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
  subtitle: string;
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
    subtitle:
      'Quadruped Korean melon harvesting in greenhouses and aerial scouting in indoor vertical farms',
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
            'ChamDog quadruped harvesting robot across field trials and subsystem layout.',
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
    subtitle: 'Multi-camera greenhouse navigation and generative crop diagnostics',
    paragraphs: [
      'For greenhouse navigation, we project synchronized fisheye camera streams into bird’s-eye-view free-space maps and pair pseudo-depth cues with real-time segmentation on embedded Jetson hardware. For crop diagnostics under scarce annotations, we design vision-language prompts for cross-crop disease detection and diffusion models for disease augmentation and growth forecasting. We also use 3D point-cloud learning for non-destructive potato tuber weight estimation.',
    ],
    figure: {
      src: '/images/figures/area-02-multicam-bev.jpg',
      title: 'Multi-Camera Fisheye BEV Free-Space Pipeline',
      caption:
        'Three-camera fisheye projection pipeline for bird’s-eye-view free-space mapping.',
    },
  },
  {
    id: 'smart-greenhouse-energy-simulation',
    title: 'Greenhouse Modeling & Control',
    jumpLabel: 'Greenhouse Modeling & Control',
    subtitle: 'Coupled crop–climate simulation and greenhouse energy control',
    paragraphs: [
      'Transpiring crops continuously alter indoor heat and moisture, causing static building models to misestimate greenhouse energy loads. Through the EnergyPlus Python API, we bidirectionally link a 3D Venlo glasshouse model with physiological crop models to capture plant–climate interactions. Combined with GreenLight yield–energy analyses and time-series forecasting of microclimates and growth, this framework supports balanced, energy-efficient greenhouse control.',
    ],
    figure: {
      src: '/images/figures/area-03-energyplus-cosim.png',
      title: 'Bidirectional Crop–EnergyPlus Co-Simulation Loop',
      caption:
        'Bidirectional EnergyPlus Python API loop linking greenhouse climate and crop heat exchange.',
    },
    galleryLayout: 'stacked-contained',
    gallery: [
      {
        id: 'energyplus-greenlight-digital-twin',
        src: '/images/simulations/greenhouse-energyplus-3d.jpg',
        title: '3D Multi-Span Venlo Glasshouse Thermal Zoning Model',
        caption:
          '3D thermal zoning model of a multi-span Venlo glasshouse for EnergyPlus analysis.',
      },
    ],
  },
  {
    id: 'autonomous-sensing-digital-twins',
    title: 'Crop & Pest Monitoring Systems',
    jumpLabel: 'Crop & Pest Monitoring',
    subtitle: 'Off-grid pest scouting, growth tracking, and plant phenotyping',
    paragraphs: [
      'To monitor greenhouse pests off-grid, we built a solar-powered camera node that captures scheduled yellow sticky-trap images for automated insect detection. Rail-mounted edge cameras and vision models track strawberry flowering, fruit set, and ripening across cultivation benches. We also develop Sprout-AI, combining plant phenotype records with generative AI for site-adapted garden design, alongside wearable and hyperspectral sensing for crop stress.',
    ],
    figure: {
      src: '/images/figures/area-04-pest-trap-system.jpg',
      title: 'Off-Grid Solar Sticky-Trap Imaging Assembly',
      caption:
        'Solar-powered off-grid sticky-trap pest imaging unit and internal camera assembly.',
    },
  },
];
