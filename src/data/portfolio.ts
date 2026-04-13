import type {
  Project, Publication, Experience, Education,
  Certificate, Skill, Achievement
} from '../types';

export const profileConfig = {
  name: 'Ayman Zahir',
  title: 'PhD Researcher • Energy-Efficient Computing & GPU Optimization',
  subtitle: 'Specializing in GPU/CPU DVFS Optimization | Backend & Systems Engineer',
  bio: 'I am a researcher specializing in energy-efficient computing, with a focus on optimizing GPU and CPU performance through Dynamic Voltage and Frequency Scaling (DVFS) using machine learning and reinforcement learning techniques.',
  profileImage: '/profile.jpg', // Save your image as profile.jpg in the public folder
  location: 'Ben Guerir, Morocco',
  email: 'aymanzahir3@gmail.com',
  phone: '+212 6 99 13 30 89',
  expertise: [
    'GPU & CPU Energy Optimization',
    'DVFS (Dynamic Voltage & Frequency Scaling)',
    'Low-Level Systems Modeling',
    'Machine Learning for Performance Tuning',
    'HPC Simulation & Queueing Theory',
    'Backend Systems Engineering'
  ]
};

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'ML-Based GPU DVFS Optimization for EDP Minimization',
    description: 'Developed a machine learning framework to optimize Dynamic Voltage and Frequency Scaling (DVFS) on NVIDIA GPUs targeting Energy-Delay Product (EDP) minimization. Built predictive models trained on benchmarking data from A100 & H100 GPUs using RAPL and nvidia-smi.',
    type: 'research',
    technologies: ['Python', 'CUDA', 'scikit-learn', 'TensorFlow', 'RAPL', 'nvidia-smi'],
    featured: true,
    year: 2024,
    outcomes: [
      'Reduced EDP by up to 23% vs. default frequency settings',
      'Validated on NVIDIA A100 and H100 architectures',
      'Published at E2DC Workshop'
    ]
  },
  {
    id: 'p2',
    title: 'HPC Energy Simulation Framework',
    description: 'Built a comprehensive HPC simulation framework leveraging queueing theory (M/M/1, M/M/c) and Markov chain modeling to predict system throughput, mean response time (MRT), and energy consumption under various workload distributions.',
    type: 'research',
    technologies: ['Python', 'NumPy', 'SciPy', 'Markov Chains', 'Queueing Theory', 'LaTeX'],
    featured: true,
    year: 2024,
    outcomes: [
      'Modeled energy-performance trade-offs across HPC cluster configurations',
      'Framework supports DVFS policy evaluation',
      'Integrated with real GPU benchmarking data'
    ]
  },
  {
    id: 'p3',
    title: 'Arabic AI-Generated Text Detection',
    description: 'Designed and implemented an NLP pipeline for detecting AI-generated Arabic text, combining classical linguistic features with transformer-based embeddings. Achieved high F1-score on diverse Arabic corpora.',
    type: 'research',
    technologies: ['Python', 'Transformers', 'BERT', 'scikit-learn', 'NLP', 'Arabic NLP'],
    featured: true,
    year: 2023,
    paper: 'ICAISE 2023',
    outcomes: [
      'Published at ICAISE 2023',
      'Novel feature extraction pipeline for Arabic script',
      'Multi-class detection with high precision'
    ]
  },
  {
    id: 'p4',
    title: 'VR + Computer Vision Industrial Simulation Platform',
    description: 'Architected and delivered a full-stack VR platform integrated with real-time computer vision for industrial simulation at Capgemini Engineering. Combined Unity-based VR environments with OpenCV pipelines for quality control automation.',
    type: 'industry',
    technologies: ['Python', 'OpenCV', 'Unity', 'C#', 'TensorFlow', 'REST API', 'Docker'],
    featured: true,
    year: 2024,
    outcomes: [
      'Deployed at production scale for industrial client',
      'Reduced manual inspection time by 40%',
      'Real-time ML inference integrated into VR workflow'
    ]
  },
  {
    id: 'p5',
    title: 'Real-Time IoT Monitoring System',
    description: 'Engineered a scalable real-time monitoring platform for IoT sensor networks at International University of Rabat. Built with Spring Boot microservices and Apache Cassandra for high-throughput time-series data ingestion.',
    type: 'industry',
    technologies: ['Spring Boot', 'Java', 'Apache Cassandra', 'MQTT', 'WebSocket', 'React'],
    featured: false,
    year: 2023,
    outcomes: [
      'Handles 10,000+ sensor events per second',
      'Sub-100ms real-time dashboards',
      'Scalable Cassandra cluster design'
    ]
  },
  {
    id: 'p6',
    title: 'Enterprise Management Platform',
    description: 'Developed a full-featured enterprise management platform for C2M Software using Laravel MVC architecture. Designed normalized database schema and optimized complex SQL queries for performance.',
    type: 'industry',
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Bootstrap', 'REST API'],
    featured: false,
    year: 2023,
    outcomes: [
      'Query optimization reduced load times by 60%',
      'Full CRUD operations with role-based access control',
      'RESTful API consumed by mobile clients'
    ]
  },
  {
    id: 'p7',
    title: 'Insurance Fraud Detection Pipeline',
    description: 'Built an end-to-end insurance fraud detection system combining Power BI analytics dashboards with ML classification models, automating risk scoring and anomaly detection in claims data.',
    type: 'industry',
    technologies: ['Python', 'Power BI', 'Scikit-learn', 'SQL', 'Spark', 'XGBoost'],
    featured: false,
    year: 2024,
    outcomes: [
      'Flagged 15% more fraudulent claims vs. rule-based system',
      'Interactive Power BI dashboards for risk analysts',
      'Automated ML scoring pipeline'
    ]
  }
];

export const publications: Publication[] = [
  {
    id: 'pub1',
    title: 'Benchmarking Energy Efficiency of GPU A100 & H100 under DVFS Policies',
    venue: 'E2DC Workshop (Energy-Efficient Data Centers)',
    year: 2024,
    authors: ['Ayman Zahir', 'et al.'],
    abstract: 'Comprehensive benchmarking study analyzing energy efficiency trade-offs on NVIDIA A100 and H100 GPUs under various DVFS policies, using RAPL and nvidia-smi instrumentation to derive EDP-optimal frequency configurations.',
    type: 'workshop'
  },
  {
    id: 'pub2',
    title: 'Detection of AI-Generated Arabic Text Using Hybrid NLP Features',
    venue: 'ICAISE 2023 — International Conference on Artificial Intelligence and Smart Environments',
    year: 2023,
    authors: ['Ayman Zahir', 'et al.'],
    abstract: 'A novel hybrid NLP approach combining transformer embeddings and classical linguistic features for robust detection of AI-generated Arabic text across multiple domains and generation models.',
    type: 'conference'
  }
];

export const experiences: Experience[] = [
  {
    id: 'e1',
    role: 'PhD Researcher — HPC & Energy Optimization',
    organization: 'Mohammed VI Polytechnic University (UM6P)',
    location: 'Ben Guerir, Morocco',
    startDate: '2024-09',
    endDate: 'Present',
    type: 'research',
    description: [
      'Designing GPU DVFS experimentation pipelines using RAPL and nvidia-smi for energy profiling',
      'Building predictive energy-performance models combining ML and stochastic modeling',
      'Developing HPC simulation framework using queueing theory (M/M/1, M/M/c) and Markov chains',
      'Applying ML (Random Forest, Neural Networks) for EDP minimization across GPU workloads',
      'Publishing research at international HPC and energy-efficiency venues'
    ],
    technologies: ['Python', 'CUDA', 'RAPL', 'MPI', 'OpenMP', 'TensorFlow', 'LaTeX']
  },
  {
    id: 'e2',
    role: 'Teaching Assistant',
    organization: 'Mohammed VI Polytechnic University (UM6P)',
    location: 'Ben Guerir, Morocco',
    startDate: '2024-09',
    endDate: 'Present',
    type: 'teaching',
    description: [
      'Teaching Computer Architecture to undergraduate engineering students',
      'Instructing Parallel Programming (MPI, OpenMP) with hands-on cluster lab sessions',
      'Delivering High-Performance Computing modules covering GPU programming and CUDA',
      'Designing practical assignments and evaluations aligned with research-grade standards'
    ],
    technologies: ['MPI', 'OpenMP', 'CUDA', 'C/C++', 'Linux']
  },
  {
    id: 'e3',
    role: 'Full-Stack Engineer & Data Scientist',
    organization: 'Capgemini Engineering',
    location: 'Casablanca, Morocco',
    startDate: '2024-02',
    endDate: '2025-01',
    type: 'industry',
    description: [
      'Built VR + Computer Vision platform for industrial simulation combining Unity and OpenCV',
      'Developed ML pipelines for real-time quality control and anomaly detection',
      'Created Power BI dashboards for executive KPI tracking and operational analytics',
      'Automated workflows using SharePoint, Power Automate, and custom REST APIs',
      'Deployed containerized services on Docker with CI/CD pipelines'
    ],
    technologies: ['Python', 'OpenCV', 'Unity', 'C#', 'Power BI', 'Docker', 'TensorFlow']
  },
  {
    id: 'e4',
    role: 'Full-Stack Developer',
    organization: 'International University of Rabat',
    location: 'Rabat, Morocco',
    startDate: '2023-06',
    endDate: '2023-09',
    type: 'industry',
    description: [
      'Engineered real-time IoT monitoring system handling 10,000+ events/sec',
      'Designed Apache Cassandra time-series schema for high-throughput sensor data',
      'Built Spring Boot microservices with WebSocket for live dashboard updates',
      'Implemented MQTT broker integration for IoT device communication'
    ],
    technologies: ['Spring Boot', 'Java', 'Cassandra', 'MQTT', 'WebSocket', 'React']
  },
  {
    id: 'e5',
    role: 'Full-Stack Developer',
    organization: 'C2M Software',
    location: 'Morocco',
    startDate: '2023-01',
    endDate: '2023-05',
    type: 'industry',
    description: [
      'Built full-featured enterprise management platform with Laravel MVC',
      'Designed normalized relational database schema and optimized complex SQL queries',
      'Reduced query load times by 60% through indexing and query restructuring',
      'Implemented role-based access control and REST API for mobile clients'
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Bootstrap']
  }
];

export const education: Education[] = [
  {
    id: 'edu1',
    degree: 'PhD in Computer Science',
    field: 'HPC & Energy-Efficient Computing',
    institution: 'Mohammed VI Polytechnic University (UM6P)',
    startYear: 2024,
    endYear: 'Present',
    description: 'Research focus on GPU DVFS optimization, energy-performance modeling, and parallel computing systems.'
  },
  {
    id: 'edu2',
    degree: 'Engineering Degree',
    field: 'Software Engineering & Business Intelligence',
    institution: 'FST Errachidia',
    startYear: 2021,
    endYear: 2024,
    description: 'Five-year engineering program covering software architecture, data engineering, AI, and business intelligence.'
  },
  {
    id: 'edu3',
    degree: 'DEUST',
    field: 'Mathematics, Computer Science & Physics (MIP)',
    institution: 'FST Errachidia',
    startYear: 2019,
    endYear: 2021,
    description: 'Foundational sciences program covering mathematical analysis, algorithms, physics, and discrete mathematics.'
  }
];

export const certificates: Certificate[] = [
  {
    id: 'cert1',
    title: 'NVIDIA CUDA Computing Certification',
    issuer: 'NVIDIA',
    year: 2025,
    category: 'hpc'
  },
  {
    id: 'cert2',
    title: 'HPC & AI Climate Modeling School',
    issuer: 'International HPC Summer School',
    year: 2025,
    category: 'hpc'
  },
  {
    id: 'cert3',
    title: 'AWS Machine Learning Engineer',
    issuer: 'Amazon Web Services',
    year: 2024,
    category: 'cloud'
  },
  {
    id: 'cert4',
    title: 'IBM Data Science Professional Certificate',
    issuer: 'IBM / Coursera',
    year: 2023,
    category: 'data'
  }
];

export const skills: Skill[] = [
  // HPC & Systems
  { id: 's1', name: 'DVFS / Power Management', category: 'hpc', level: 5 },
  { id: 's2', name: 'RAPL / GPU Benchmarking', category: 'hpc', level: 5 },
  { id: 's3', name: 'Linux / Cluster Computing', category: 'hpc', level: 4 },
  { id: 's4', name: 'NVIDIA GPU Architectures', category: 'hpc', level: 4 },
  // Programming
  { id: 's5', name: 'Python', category: 'programming', level: 5 },
  { id: 's6', name: 'C / C++', category: 'programming', level: 4 },
  { id: 's7', name: 'Java', category: 'programming', level: 4 },
  { id: 's8', name: 'JavaScript / TypeScript', category: 'programming', level: 4 },
  { id: 's9', name: 'C# / .NET', category: 'programming', level: 3 },
  { id: 's10', name: 'PHP / Laravel', category: 'programming', level: 4 },
  // Parallel Computing
  { id: 's11', name: 'CUDA', category: 'parallel', level: 4 },
  { id: 's12', name: 'MPI', category: 'parallel', level: 4 },
  { id: 's13', name: 'OpenMP', category: 'parallel', level: 4 },
  // Machine Learning
  { id: 's14', name: 'Scikit-learn', category: 'ml', level: 5 },
  { id: 's15', name: 'TensorFlow / Keras', category: 'ml', level: 4 },
  { id: 's16', name: 'PyTorch', category: 'ml', level: 4 },
  { id: 's17', name: 'OpenCV', category: 'ml', level: 4 },
  // Data & BI
  { id: 's18', name: 'Power BI', category: 'data', level: 5 },
  { id: 's19', name: 'Apache Spark', category: 'data', level: 3 },
  { id: 's20', name: 'MySQL / Oracle', category: 'data', level: 4 },
  { id: 's21', name: 'Apache Cassandra', category: 'data', level: 3 },
  // Tools
  { id: 's22', name: 'Git / GitHub', category: 'tools', level: 5 },
  { id: 's23', name: 'Docker', category: 'tools', level: 4 },
  { id: 's24', name: 'LaTeX', category: 'tools', level: 4 },
  { id: 's25', name: 'JIRA / Agile', category: 'tools', level: 4 }
];

export const achievements: Achievement[] = [
  {
    id: 'ach1',
    title: 'GITEX 2025 Representative',
    description: 'Selected to represent Mohammed VI Polytechnic University (UM6P) at GITEX 2025, the world\'s largest tech event in Dubai.',
    year: 2025,
    icon: '🌐'
  },
  {
    id: 'ach2',
    title: '2nd Place — AI Competition JIED 2023',
    description: 'Secured 2nd place in a national-level AI competition, presenting an ML solution for real-world challenge.',
    year: 2023,
    icon: '🥈'
  },
  {
    id: 'ach3',
    title: 'President — Bisoft Engineering Club',
    description: 'Led the engineering student club, organizing technical workshops, hackathons, and mentoring junior students.',
    year: 2023,
    icon: '🎯'
  },
  {
    id: 'ach4',
    title: 'Head of Innovation — Enactus',
    description: 'Spearheaded the innovation department at Enactus chapter, developing socially impactful tech projects.',
    year: 2022,
    icon: '💡'
  }
];

export const researchInterests = [
  { title: 'Energy-Efficient HPC', description: 'CPU/GPU DVFS, power-capping, EDP optimization across HPC workloads', icon: '⚡' },
  { title: 'Power-Performance Modeling', description: 'Energy-Delay Product optimization, frequency-power trade-off analysis', icon: '📊' },
  { title: 'Parallel & Distributed Computing', description: 'MPI, OpenMP, CUDA — multi-node and GPU-accelerated applications', icon: '🔗' },
  { title: 'Stochastic Modeling', description: 'M/M/1, M/M/c queueing theory, Markov chain analysis for HPC systems', icon: '🎲' },
  { title: 'ML for System Optimization', description: 'Predictive models for performance tuning and resource allocation', icon: '🤖' },
  { title: 'Scientific Computing', description: 'Climate modeling, numerical simulation, HPC applications in science', icon: '🌍' }
];
