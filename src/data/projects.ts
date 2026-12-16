import type { Project } from '../types/content';

export const projects: Project[] = [
  {
    id: 'vertical-farming-ipet',
    title:
      'Development and Demonstration of an Integrated Intelligent Vertical Farming System for Protected Fruit Vegetables',
    shortTitle: 'Intelligent Vertical Farming System',
    status: 'ongoing',
    domain: 'Computer Vision',
    funder: 'IPET / KoSFarm',
    funderFull:
      'Korea Institute of Planning and Evaluation for Technology in Food, Agriculture and Forestry & Korea Smart Farm R&D Foundation',
    period: '2024.04 – Ongoing',
    summary:
      'Develops and demonstrates an intelligent vertical farming architecture for protected fruit vegetables, integrating individual-plant deep learning phenotyping, edge rail camera tracking, optimal environmental control, and automated harvesting logistics.',
    highlights: [
      'Plant-level multi-stage strawberry and fruit vegetable growth detection via edge-rail and fixed vision modules',
      'Data-driven environmental optimization linking microclimate history with physiological growth trajectories',
      'Commercial-scale system integration connecting crop monitoring with automated harvesting and transport units',
    ],
    image: '/images/research/lab-overview.jpg',
  },
  {
    id: 'chamoe-robot-gares',
    title:
      'Development of an AI and Agricultural Robot-Driven Vertical Cultivation System for Korean Melons (Chamoe)',
    shortTitle: 'Quadruped Robot Korean Melon Harvesting',
    status: 'ongoing',
    domain: 'Robotics & Harvesting',
    funder: 'GARES',
    funderFull: 'Gyeongsangbuk-do Agricultural Research & Extension Services',
    period: '2024.04 – Ongoing',
    summary:
      'Establishes a next-generation vertical cultivation and autonomous harvesting pipeline for Korean melons (Chamoe) powered by quadruped mobile robotics, 3D/instance segmentation perception, and compliant three-finger end-effector design.',
    highlights: [
      'YOLOv10/v11 instance segmentation and maturity assessment for vertically trained Korean melon canopies',
      'SegFormer-based traversability perception and Bullet Physics simulation for damage-free quadruped fruit transport',
      'Custom three-finger harvesting gripper engineered for precision detachment of downward-hanging melons',
    ],
    image: '/images/gallery/chamoe-greenhouse-field.jpg',
  },
  {
    id: 'saemangeum-mafra',
    title: 'Saemangeum Global Food Hub Development & Smart Ag-Cluster Feasibility Study',
    shortTitle: 'Saemangeum Smart Ag-Cluster Study',
    status: 'completed',
    domain: 'Sensing & AI',
    funder: 'MAFRA',
    funderFull: 'Ministry of Agriculture, Food and Rural Affairs',
    period: '2024.01 – 2024.12',
    summary:
      'Conducted master conceptualization, smart agricultural infrastructure planning, and techno-economic feasibility analysis to establish an export-oriented smart agri-food hub in the Saemangeum reclaimed region.',
    highlights: [
      'Architectural blueprint for large-scale intelligent greenhouse clusters integrated with cold-chain logistics',
      'Data-driven energy supply and sustainable resource circulation modeling for coastal reclaimed agricultural land',
      'Policy and industrial roadmap linking smart production zones with global agri-food supply chains',
    ],
  },
  {
    id: 'greenhouse-sim-epis',
    title: 'Development of Greenhouse Simulators for Estimating Crop Yields and Energy Consumption',
    shortTitle: 'Greenhouse Energy & Yield Simulator',
    status: 'completed',
    domain: 'Greenhouse & Energy',
    funder: 'EPIS',
    funderFull:
      'Korea Agency of Education, Promotion and Information Service in Food, Agriculture, Forestry and Fisheries',
    period: '2023.09 – 2024.12',
    summary:
      'Built hybrid physics-based and deep learning greenhouse simulation engines combining EnergyPlus, GreenLight, Transformer, and RNN models to forecast microclimate dynamics, crop yield trajectories, and seasonal HVAC energy demand.',
    highlights: [
      'Coupled EnergyPlus and GreenLight dynamic modeling of greenhouse heating, ventilation, and setpoint violations',
      'Transformer and recurrent neural network benchmarking for multi-variable temperature, humidity, and CO2 prediction',
      'Decision-support simulation toolkit enabling growers to evaluate energy-saving climate strategies before deployment',
    ],
  },
  {
    id: 'alarad-iitp',
    title:
      'Smart Farm Platform for High-Quality and Traceable Yield Based on Proximal and Remote Sensing (ALARAD)',
    shortTitle: 'ALARAD Proximal & Remote Sensing Platform',
    status: 'completed',
    domain: 'Sensing & AI',
    funder: 'IITP',
    funderFull:
      'Institute of Information & Communications Technology Planning & Evaluation',
    period: '2021.07 – 2024.06',
    summary:
      'Designed a multi-purpose decision support platform integrating proximal canopy imaging, synthetic dataset generation, and remote meteorological/soil sensing to monitor crop vigor and ensure traceable, high-quality fruit production.',
    highlights: [
      'Synthetic plant dataset generation and deep learning leaf area estimation for non-destructive vigor assessment',
      'Multi-modal fusion of meteorological, soil, and proximal plant sensors for precision cultivation management',
      'End-to-end yield traceability framework minimizing environmental footprint while safeguarding fruit quality',
    ],
  },
  {
    id: 'auto-control-ipet',
    title:
      'Development of an Autonomous Environmental Control Platform for Greenhouses Using Artificial Intelligence',
    shortTitle: 'Autonomous AI Greenhouse Control',
    status: 'completed',
    domain: 'Greenhouse & Energy',
    funder: 'IPET',
    funderFull:
      'Korea Institute of Planning and Evaluation for Technology in Food, Agriculture and Forestry',
    period: '2021.04 – 2024.12',
    summary:
      'Developed an AI-driven autonomous greenhouse climate control platform capable of executing adaptive cultivation strategies by continuously learning from real-time microclimate sensors and crop growth feedback.',
    highlights: [
      'Machine learning and statistical time-series forecasting models for proactive greenhouse temperature regulation',
      'Closed-loop autonomous actuator scheduling translating grower cultivation targets into optimal climate setpoints',
      'Long-term validation across tomato and fruit vegetable greenhouses for climate stability and labor reduction',
    ],
  },
];
