import type { Project } from '../types/content';

export const projects: Project[] = [
  {
    id: 'chamdog-ondevice-gbares-2026',
    title:
      'Advancement of an Intelligent On-Device AI-Driven Korean Melon Harvesting Robot (ChamDog Phase II)',
    shortTitle: 'On-Device AI ChamDog Robot (LP0057342026)',
    status: 'ongoing',
    domain: 'Robotics & Harvesting',
    funder: 'GBARES',
    funderFull:
      'Gyeongsangbuk-do Agricultural Research & Extension Services (Project No. LP0057342026)',
    period: '2026.01 – Ongoing',
    summary:
      'Next-generation on-device AI and whole-body integration upgrade for the ChamDog quadruped harvesting manipulator, focusing on Jetson AGX Orin DLA multi-camera perception, Behavior Tree locomotion-to-manipulation transitions, and peduncle cutting reliability in vertical hydroponic greenhouses.',
    highlights: [
      'End-to-end Behavior Tree pipeline deployed on Ghost Robotics Vision 60 + 6-DoF manipulator (IEEE ICRA 2026 Workshop)',
      'NVIDIA Jetson AGX Orin DLA INT8 offloading reducing YOLO11x power draw by 82.7% (CIGR 2026 Oral)',
      'Pseudo-depth fusion semantic segmentation and gripper workspace analysis for occluded peduncle cutting',
    ],
    image: '/images/gallery/chamdog-vertical-greenhouse.jpg',
  },
  {
    id: 'unmanned-pest-control-ipet',
    title:
      'Smart Farm Multi-Ministry Package: Unmanned Autonomous Pest Scouting & Disease Prediction System',
    shortTitle: 'Unmanned Pest & Disease AI (RS-2025-02307287)',
    status: 'ongoing',
    domain: 'Sensing & AI',
    funder: 'IPET / KoSFarm',
    funderFull:
      'Smart Farm Innovation Technology Development Program (MAFRA · MSIT · RDA, Grant No. RS-2025-02307287)',
    period: '2025.04 – Ongoing',
    summary:
      'Developing off-grid automated yellow-sticky-trap imaging hardware and generative diffusion-augmented deep learning models for early pest and powdery mildew detection in commercial strawberry greenhouses.',
    highlights: [
      'Off-grid automated yellow-sticky-trap imaging device and cloud/edge deep insect scouting server',
      'In-backbone latent diffusion and Stable Diffusion augmentation overcoming severe disease class imbalance',
      'Showcased at the 2025 International Agricultural Exhibition (Naju) and published in Smart Agricultural Technology (2026)',
    ],
    image: '/images/gallery/pest-monitoring.jpg',
  },
  {
    id: 'sprout-ai-smart-garden',
    title:
      'AI-Driven Native Garden Plant Curation & Generative Landscape Design Platform (Sprout AI)',
    shortTitle: 'Sprout AI Smart Garden Horticulture',
    status: 'ongoing',
    domain: 'Computer Vision',
    funder: 'Collaborative R&D',
    funderFull:
      'Collaborative Smart Horticulture Project with Dong-A University of Health & Botanical Partners',
    period: '2025.09 – Ongoing',
    summary:
      'Building a generative AI garden design web service and 3D plant asset pipeline tailored to Korean native garden species, bridging botanical horticulture datasets with interactive multi-view spatial rendering.',
    highlights: [
      'Curated native Korean garden plant catalog and multi-season botanical visual database',
      'Generative AI spatial garden styling and top-view planting layout synthesis',
      'Farm-to-consumer digital horticulture platform and interactive design studio',
    ],
  },
  {
    id: 'vertical-farming-ipet',
    title:
      'Development and Demonstration of an Integrated Intelligent Vertical Farming System for Protected Fruit Vegetables',
    shortTitle: 'Intelligent Vertical Farming (RS-2024-00400250)',
    status: 'ongoing',
    domain: 'Computer Vision',
    funder: 'IPET / KoSFarm',
    funderFull:
      'Smart Farm Innovation Technology Development Program (MAFRA · MSIT · RDA, Grant No. RS-2024-00400250)',
    period: '2024.04 – Ongoing',
    summary:
      'Establishing individual-plant growth monitoring, indoor autonomous UAV scouting, and AI-driven climate optimization for vertically cultivated fruit vegetables including strawberries.',
    highlights: [
      'Multi-stage strawberry growth tracking honored with the 36th KOFST Outstanding Paper Award (2026)',
      'AprilTag visual-servoing indoor UAV alignment in GPS-denied vertical farms (CIGR 2026 & KRoC 2026)',
      'Integrated crop-transpiration and EnergyPlus simulation for vertical farm energy optimization',
    ],
    image: '/images/research/lab-overview.jpg',
  },
  {
    id: 'chamoe-robot-gares',
    title:
      'Development of an AI and Agricultural Robot-Driven Vertical Cultivation System for Korean Melons',
    shortTitle: 'Quadruped Melon Robot Phase I (RS-2024-00440583)',
    status: 'ongoing',
    domain: 'Robotics & Harvesting',
    funder: 'RDA / GBARES',
    funderFull:
      'Rural Development Administration & Gyeongsangbuk-do Agricultural Research and Extension Services (RS-2024-00440583)',
    period: '2024.04 – Ongoing',
    summary:
      'Developing a quadruped robotic harvesting architecture for vertically trained Korean melons (Chamoe), integrating fruit maturity perception, RL posture stabilization, 3-finger compliant gripper mechanics, and damage-safe fruit transport.',
    highlights: [
      'PPO curriculum reinforcement learning balance controller stabilizing manipulator-induced body tilt (±0.175 rad)',
      'Custom 3-finger compliant gripper and PyBullet transport shock/bruising risk analysis (ASABE 2025)',
      'Resulted in 2025 robot stabilization patent filing and Jan 2026 BEV perception technology transfer to industry',
    ],
    image: '/images/gallery/chamoe-greenhouse-field.jpg',
  },
  {
    id: 'saemangeum-mafra',
    title:
      'Saemangeum Global Food Hub Development & Smart Ag-Cluster Conceptualization Study',
    shortTitle: 'Saemangeum Global Food Hub',
    status: 'completed',
    domain: 'Sensing & AI',
    funder: 'MAFRA',
    funderFull:
      'Ministry of Agriculture, Food and Rural Affairs',
    period: '2024.01 – 2024.12',
    summary:
      'Master conceptualization and technical-economic feasibility study for establishing a large-scale smart agro-industrial and export logistics hub in Saemangeum.',
    highlights: [
      'Designed smart greenhouse cluster infrastructure and renewable energy integration blueprints',
      'Evaluated export-oriented cold-chain logistics and automated agri-food processing workflows',
    ],
  },
  {
    id: 'greenhouse-sim-epis',
    title:
      'Development of Greenhouse Simulators to Estimate Crop Yields and Energy Consumption',
    shortTitle: 'Greenhouse Yield & Energy Simulator',
    status: 'completed',
    domain: 'Greenhouse & Energy',
    funder: 'EPIS',
    funderFull:
      'Korea Agency of Education, Promotion and Information Service in Food, Agriculture, Forestry and Fisheries',
    period: '2023.09 – 2024.12',
    summary:
      'Coupled thermodynamic greenhouse energy modeling (EnergyPlus & GreenLight) with deep time-series crop growth predictors to evaluate heating, ventilation, and yield trade-offs.',
    highlights: [
      'Quantified temperature setpoint violations and seasonal HVAC loads via EnergyPlus (Hort. Sci. Tech. 2026)',
      'Benchmarked Transformer, RNN, and gradient-boosted models for microclimate and tomato yield forecasting',
    ],
  },
  {
    id: 'alarad-iitp',
    title:
      'Smart Farm Platform for High-Quality and Traceable Yield Based on Proximal and Remote Sensing (ALARAD)',
    shortTitle: 'ALARAD Smart Farm Sensing Platform',
    status: 'completed',
    domain: 'Sensing & AI',
    funder: 'IITP',
    funderFull:
      'Institute of Information & Communications Technology Planning & Evaluation (International Joint R&D)',
    period: '2021.07 – 2024.06',
    summary:
      'International joint R&D developing a multi-purpose decision support system combining proximal edge-rail cameras and remote sensing to track physiological vigor and fruit quality.',
    highlights: [
      'Deployed edge-rail deep learning crop growth tracking published in Computers and Electronics in Agriculture (2024)',
      'Developed synthetic dataset pipelines for non-destructive leaf area estimation',
    ],
  },
  {
    id: 'auto-control-ipet',
    title:
      'Development of an Autonomous Environmental Control Platform for Greenhouses Using Artificial Intelligence',
    shortTitle: 'Autonomous Greenhouse AI Control',
    status: 'completed',
    domain: 'Greenhouse & Energy',
    funder: 'IPET',
    funderFull:
      'Korea Institute of Planning and Evaluation for Technology in Food, Agriculture and Forestry',
    period: '2021.04 – 2024.12',
    summary:
      'Created an AI-driven complex climate control platform enabling autonomous greenhouse operation by fusing real-time sensor streams with predictive microclimate models.',
    highlights: [
      'Developed multi-horizon temperature, humidity, and CO2 forecasting pipelines for closed-loop climate control',
      'Validated data-driven cultivation strategies in commercial tomato greenhouses',
    ],
  },
];
