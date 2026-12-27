import ahmedElngarPhoto from '../assets/images/ahmed_elngar_original.jpg';
import campusHeroImg from '../assets/images/srm_trp_campus_real.jpg';

export interface Track {
  id: string;
  number: number;
  title: string;
  category: string;
  leadChair: string;
  topics: string[];
}

export interface ImportantDate {
  id: string;
  event: string;
  date: string;
  formattedDate: string;
  status: 'completed' | 'urgent' | 'upcoming';
  note?: string;
}

export interface Speaker {
  id: string;
  name: string;
  title: string;
  institution: string;
  country: string;
  countryCode: string;
  talkTitle: string;
  abstract: string;
  image: string;
  role: 'Keynote Speaker' | 'Plenary Speaker';
  bio: string;
}

export interface AdvisoryMember {
  id: string;
  name: string;
  designation: string;
  institution: string;
  country: string;
  countryFlag: string;
  domain: string;
  type: 'international' | 'national';
}

export interface CommitteeRole {
  role: string;
  members: {
    name: string;
    designation: string;
    department?: string;
    institution?: string;
    phone?: string;
    email?: string;
  }[];
}

export interface ScheduleItem {
  id: string;
  time: string;
  day: 1 | 2;
  title: string;
  type: 'keynote' | 'technical' | 'inauguration' | 'break' | 'poster' | 'valedictory';
  speakerOrChair?: string;
  venue: string;
  description: string;
  tracks?: number[];
}

export interface FeeCategory {
  category: string;
  participantType: 'Indian' | 'International';
  earlyBird: string;
  regular: string;
  spot: string;
  currency: 'INR' | 'USD';
  description: string;
}

export const CONFERENCE_INFO = {
  acronym: 'ICAMICST 2027',
  fullTitle: '1st International Conference on Advanced Mathematical Modelling, Intelligent Computing, and Sustainable Smart Technologies',
  theme: 'Synergizing Mathematical Modelling, Intelligent Computing & Sustainable Technologies',
  dates: 'February 18–19, 2027',
  mode: 'Hybrid (On-Campus & Live Virtual Stream)',
  venue: 'SRM TRP Engineering College Campus, NH-45, Irungalur, Tiruchirappalli, Tamil Nadu, India - 621105 (Specific Venue & Hall Details To Be Updated Soon)',
  hostInstitution: 'SRM TRP Engineering College',
  departments: [
    'Department of Electronics and Communication Engineering',
    'Department of Computer Science Engineering',
    'Department of Information Technology',
    'Department of Artificial Intelligence and Data Structures',
    'Department of Artificial Intelligence and Machine Learning',
    'Department of Mathematics'
  ],
  contactEmail: 'icamicst2027@srmtrpec.edu.in',
  queriesEmail: 'support.icamicst@gmail.com',
  convenorPhone1: '+91 94432 18902',
  convenorPhone2: '+91 98421 54739',
  submissionPlatform: 'Microsoft CMT',
  submissionUrl: 'https://cmt3.research.microsoft.com/ICAMICST2027',
  proceedingsPublication: 'Taylor & Francis Group (Indexed in Scopus) — Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization',
  bestPaperPrize: 'Best Paper Award per Track',
  expectedSubmissions: 120,
  heroImage: campusHeroImg,
  trichyLandmarkImage: '/src/assets/images/trichy_historic_landmark_1790409869081.jpg',
};

export interface OrganizingDepartment {
  id: string;
  name: string;
  shortName: string;
  order: number;
  description: string;
  researchFocus: string[];
}

export const ORGANIZING_DEPARTMENTS: OrganizingDepartment[] = [
  {
    id: 'ece',
    name: 'Electronics and Communication Engineering',
    shortName: 'ECE',
    order: 1,
    description: 'Specializing in VLSI architectures, sub-terahertz communications, wireless sensor networks, embedded IoT systems, and biomedical instrumentation for sustainable smart infrastructure.',
    researchFocus: ['VLSI & Embedded Systems', 'Wireless Communications & IoT', 'Signal & Image Processing', 'Bio-Medical Instrumentation']
  },
  {
    id: 'cse',
    name: 'Computer Science Engineering',
    shortName: 'CSE',
    order: 2,
    description: 'A vanguard in Distributed Systems, High-Performance Computing, Cloud Systems, and Information Security, equipped with high-throughput computing facilities for robust computing architectures.',
    researchFocus: ['Distributed Computing', 'Cloud & High-Performance Systems', 'Cybersecurity & Blockchain', 'Trustworthy Computing']
  },
  {
    id: 'it',
    name: 'Information Technology',
    shortName: 'IT',
    order: 3,
    description: 'Dedicated to Big Data analytics, software engineering paradigms, distributed architectures, mobile edge computing, and trustworthy enterprise information systems.',
    researchFocus: ['Big Data Analytics', 'Enterprise Web Architectures', 'Edge Computing', 'Information Security & Privacy']
  },
  {
    id: 'aids',
    name: 'Artificial Intelligence and Data Structures',
    shortName: 'AI & DS',
    order: 4,
    description: 'Focusing on foundational and applied algorithmic design, complex graph data structures, big data computational pipelines, predictive analytics, and intelligent data modeling.',
    researchFocus: ['Advanced Data Structures & Algorithms', 'Data Engineering Pipelines', 'Knowledge Graphs', 'Predictive Analytics']
  },
  {
    id: 'aiml',
    name: 'Artificial Intelligence and Machine Learning',
    shortName: 'AI & ML',
    order: 5,
    description: 'Advancing deep learning architectures, reinforcement learning, computer vision, natural language processing, generative AI models, and real-time intelligent robotics.',
    researchFocus: ['Deep Neural Networks', 'Computer Vision & NLP', 'Generative AI & LLMs', 'Intelligent Robotics & Control']
  },
  {
    id: 'math',
    name: 'Mathematics',
    shortName: 'Mathematics',
    order: 6,
    description: 'Providing the mathematical bedrock of the conference: advanced mathematical modelling, numerical simulations, differential equations, optimization algorithms, and dynamical systems.',
    researchFocus: ['Mathematical Modelling', 'Numerical Analysis & Simulation', 'Optimization Theory', 'Dynamical Systems & Statistics']
  }
];

export const IMPORTANT_DATES: ImportantDate[] = [
  {
    id: 'd1',
    event: 'Full Manuscript Submission Deadline',
    date: '2027-01-10',
    formattedDate: 'January 10, 2027',
    status: 'urgent',
    note: 'Strict deadline; submit via Microsoft CMT'
  },
  {
    id: 'd2',
    event: 'Notification of Acceptance',
    date: '2027-01-25',
    formattedDate: 'January 25, 2027',
    status: 'upcoming',
    note: 'Double-blind peer review results released'
  },
  {
    id: 'd3',
    event: 'Camera-Ready Paper Submission',
    date: '2027-02-12',
    formattedDate: 'February 12, 2027',
    status: 'upcoming',
    note: 'Final manuscript & copyright form'
  },
  {
    id: 'd4',
    event: 'Registration Closes',
    date: '2027-02-15',
    formattedDate: 'February 15, 2027',
    status: 'upcoming',
    note: 'Mandatory for paper inclusion in proceedings'
  },
  {
    id: 'd5',
    event: 'Conference Dates',
    date: '2027-02-18',
    formattedDate: 'February 18–19, 2027',
    status: 'upcoming',
    note: 'Hybrid sessions (Online & Offline)'
  }
];

export const TRACKS: Track[] = [
  {
    id: 'track-1',
    number: 1,
    title: 'Mathematical Modelling and Computational Intelligence',
    category: 'Mathematics & Computational Intelligence',
    leadChair: 'Dr. R. Ramesh, M.Sc., M.Phil., Ph.D.',
    topics: [
      'Mathematical Modelling and Simulation of Complex Systems',
      'Numerical Analysis and Scientific Computing',
      'Optimization Techniques and Operations Research',
      'Computational Intelligence and Evolutionary Algorithms',
      'Fuzzy Logic, Soft Computing and Intelligent Decision-Making',
      'Statistical Modelling, Probability and Uncertainty Quantification',
      'Differential Equations, Dynamical Systems and Chaos Theory',
      'Data-Driven Mathematical Modelling and Predictive Analytics',
      'Mathematical Modelling in Engineering, Healthcare and Environmental Sciences',
      'High-Performance Computing and Computational Methods for Engineering Applications'
    ]
  },
  {
    id: 'track-2',
    number: 2,
    title: 'IoT, Embedded Systems and Semiconductor Devices',
    category: 'IoT, VLSI & Semiconductor Devices',
    leadChair: 'Dr. B. Veerasamy, M.E., Ph.D.',
    topics: [
      'Internet of Things (IoT) Architectures, Protocols and Applications',
      'Industrial IoT, Smart Sensors and Sensor Networks',
      'Embedded Systems Design, Real-Time Operating Systems and Applications',
      'Edge Computing, TinyML and Resource-Efficient Intelligence',
      'Semiconductor Device Modelling, Characterization and Performance Analysis',
      'VLSI Design, System-on-Chip (SoC) Architectures and Verification',
      'Low-Power Electronic Circuits and Energy-Efficient Semiconductor Devices',
      'MEMS/NEMS Devices, Sensors and Emerging Electronic Technologies',
      'Wireless Sensor Networks, IoT Connectivity and Security',
      'Hardware–Software Co-Design and Embedded System Optimization'
    ]
  },
  {
    id: 'track-3',
    number: 3,
    title: 'Sustainable Smart Technology and Signal/Image Analysis',
    category: 'Smart Tech & Signal/Image Processing',
    leadChair: 'Dr. P. Sudhakaran, M.E.(CSE), MBA, Ph.D.(ICE)',
    topics: [
      'Sustainable Smart Technologies for Smart Cities and Communities',
      'Intelligent Energy Management and Renewable Energy Monitoring',
      'Digital Signal Processing, Filtering and Signal Enhancement',
      'Image Processing, Image Restoration and Image Enhancement',
      'Computer Vision, Pattern Recognition and Visual Intelligence',
      'Medical Imaging, Biomedical Signal Processing and Healthcare Analytics',
      'Remote Sensing, Satellite Image Analysis and Geospatial Applications',
      'AI-Based Signal and Image Classification, Segmentation and Recognition',
      'Multimodal Data Fusion and Intelligent Sensor-Signal Analysis',
      'Signal and Image Analysis for Environmental Monitoring and Sustainable Applications'
    ]
  },
  {
    id: 'track-4',
    number: 4,
    title: 'Smart Manufacturing, Digital Twins and Sustainable Industrial Systems',
    category: 'Smart Manufacturing & Digital Twins',
    leadChair: 'Dr. T. Rajesh Kumar',
    topics: [
      'Smart Manufacturing and Industry 4.0/5.0 Technologies',
      'Digital Twin Modelling, Simulation and Validation',
      'Industrial IoT and Cyber-Physical Production Systems',
      'Predictive Maintenance, Fault Detection and Industrial Diagnostics',
      'Process Modelling, Simulation and Industrial Optimization',
      'Sustainable Manufacturing, Green Production and Circular Economy',
      'Digital Twins for Industrial Equipment and Infrastructure',
      'Intelligent Supply Chains, Production Planning and Logistics Optimization',
      'Industrial Energy Management, Resource Efficiency and Carbon-Footprint Reduction',
      'AI-Based Quality Inspection, Defect Detection and Process Monitoring'
    ]
  },
  {
    id: 'track-5',
    number: 5,
    title: 'Robotics, Automation and Artificial Intelligence/Machine Learning',
    category: 'Robotics, Automation & AI/ML',
    leadChair: 'Dr. R. Perumalraja, Ph.D. & Dr. K. S. Meenakshi',
    topics: [
      'Robotics Design, Modelling and Intelligent Manipulation',
      'Collaborative Robots and Human–Robot Interaction',
      'Autonomous Vehicles, Unmanned Aerial Vehicles and Mobile Robotics',
      'Robot Navigation, Motion Planning, Localization and SLAM',
      'Industrial Automation, Control Systems and Smart Automation',
      'Artificial Intelligence, Machine Learning and Deep Learning Applications',
      'Reinforcement Learning and Intelligent Autonomous Decision-Making',
      'Computer Vision and Perception for Robotics and Autonomous Systems',
      'Intelligent Control, Adaptive Control and Fault-Tolerant Systems',
      'Explainable AI, Trustworthy AI and Responsible Intelligent Automation'
    ]
  }
];

export const SPEAKERS: Speaker[] = [
  {
    id: 'sp-elngar',
    name: 'Dr. Ahmed A. Elngar',
    title: 'Professor & Head, Faculty of Computers and Artificial Intelligence',
    institution: 'Beni-Suef University, Beni-Suef City, 62511, Egypt',
    country: 'Egypt',
    countryCode: 'EG',
    talkTitle: 'Artificial Intelligence, Internet of Things, and Cyber-Physical Systems for Smart Environments',
    abstract: 'The continuous convergence of Artificial Intelligence with ubiquitous Internet of Things (IoT) infrastructure has catalyzed transformative advances in smart environments, automated predictive healthcare, cognitive cyber-physical systems, and decentralized computing. This keynote explores next-generation machine learning architectures, edge computing paradigms, ethical algorithmic design, and resilient cybersecurity frameworks deployed across modern connected infrastructures.',
    image: ahmedElngarPhoto,
    role: 'Keynote Speaker',
    bio: 'Dr. Ahmed A. Elngar is Professor and Head of the Computer Science Department at the Faculty of Computers and Artificial Intelligence, Beni-Suef University, Egypt. He is an internationally distinguished computer scientist, author, and researcher with extensive contributions in Artificial Intelligence, Machine Learning, IoT, Smart Cities, Blockchain, and Cybersecurity. He serves as an editor, keynote chair, and advisor for numerous prestigious international journals and IEEE/Springer global conferences.'
  }
];

export const ADVISORY_BOARD: AdvisoryMember[] = [
  // International
  {
    id: 'adv-int-elngar',
    name: 'Dr. Ahmed A. Elngar',
    designation: 'Professor & Head, Faculty of Computers and Artificial Intelligence',
    institution: 'Beni-Suef University, Beni-Suef City, 62511',
    country: 'Egypt',
    countryFlag: '🇪🇬',
    domain: 'Artificial Intelligence, IoT & Cyber-Physical Systems',
    type: 'international'
  },
  {
    id: 'adv-int-1',
    name: 'Prof. David A. Martinez',
    designation: 'Chair of Nanophotonics & Quantum Optics',
    institution: 'Massachusetts Institute of Technology (MIT)',
    country: 'United States',
    countryFlag: '🇺🇸',
    domain: 'Quantum Systems & Photonics',
    type: 'international'
  },
  {
    id: 'adv-int-2',
    name: 'Prof. Dr. Hendrik Weber',
    designation: 'Dean of Information Engineering',
    institution: 'Technical University of Munich (TUM)',
    country: 'Germany',
    countryFlag: '🇩🇪',
    domain: 'Intelligent Automation & IoT',
    type: 'international'
  },
  {
    id: 'adv-int-3',
    name: 'Prof. Gillian Choong',
    designation: 'Professor of Materials Characterization',
    institution: 'National University of Singapore (NUS)',
    country: 'Singapore',
    countryFlag: '🇸🇬',
    domain: '2D Nanomaterials & Batteries',
    type: 'international'
  },
  {
    id: 'adv-int-4',
    name: 'Dr. Michael S. Sterling',
    designation: 'Director of Sustainable Infrastructure',
    institution: 'Imperial College London',
    country: 'United Kingdom',
    countryFlag: '🇬🇧',
    domain: 'Low-Carbon Urban Systems',
    type: 'international'
  },
  {
    id: 'adv-int-5',
    name: 'Prof. Jean-Luc Moreau',
    designation: 'Head of Cyber-Physical Security Group',
    institution: 'Sorbonne University / CNRS',
    country: 'France',
    countryFlag: '🇫🇷',
    domain: 'Cryptographic Hardware & Trust',
    type: 'international'
  },
  {
    id: 'adv-int-6',
    name: 'Prof. Hiroshi Tanaka',
    designation: 'Professor of Robotics & Bio-Mechanics',
    institution: 'University of Tokyo',
    country: 'Japan',
    countryFlag: '🇯🇵',
    domain: 'Autonomous Cobots & Actuators',
    type: 'international'
  },
  {
    id: 'adv-int-7',
    name: 'Prof. Sarah O’Connor',
    designation: 'Lead Investigator in Biomedical AI',
    institution: 'University of Sydney',
    country: 'Australia',
    countryFlag: '🇦🇺',
    domain: 'Health Informatics & Biosensors',
    type: 'international'
  },
  {
    id: 'adv-int-8',
    name: 'Prof. Lars Lindqvist',
    designation: 'Senior Scientist in Renewable Storage',
    institution: 'KTH Royal Institute of Technology',
    country: 'Sweden',
    countryFlag: '🇸🇪',
    domain: 'Solid-State Electrochemistry',
    type: 'international'
  },
  // National
  {
    id: 'adv-nat-1',
    name: 'Prof. Dr. Suresh K. Nair',
    designation: 'Professor of Computer Science & Engineering',
    institution: 'Indian Institute of Technology (IIT) Madras',
    country: 'India',
    countryFlag: '🇮🇳',
    domain: 'Edge Computing & Distributed Systems',
    type: 'national'
  },
  {
    id: 'adv-nat-2',
    name: 'Prof. Dr. Suniti Sengupta',
    designation: 'Chair, Materials Engineering Division',
    institution: 'Indian Institute of Technology (IIT) Bombay',
    country: 'India',
    countryFlag: '🇮🇳',
    domain: 'High-Temperature Ceramic Composites',
    type: 'national'
  },
  {
    id: 'adv-nat-3',
    name: 'Dr. V. Narayanan',
    designation: 'Distinguished Scientist & Director',
    institution: 'Liquid Propulsion Systems Centre, ISRO',
    country: 'India',
    countryFlag: '🇮🇳',
    domain: 'Cryogenic Metallurgy & Sensor Networks',
    type: 'national'
  },
  {
    id: 'adv-nat-4',
    name: 'Prof. Dr. K. Venkataramani',
    designation: 'Senior Professor of Electrical Communication',
    institution: 'Indian Institute of Science (IISc), Bengaluru',
    country: 'India',
    countryFlag: '🇮🇳',
    domain: '6G Waveforms & Terahertz Radar',
    type: 'national'
  },
  {
    id: 'adv-nat-5',
    name: 'Dr. Priya Rajagopalan',
    designation: 'Chief Scientist, CSIR-CECRI',
    institution: 'Central Electrochemical Research Institute',
    country: 'India',
    countryFlag: '🇮🇳',
    domain: 'Battery Chemistry & Corrosion Inhibition',
    type: 'national'
  },
  {
    id: 'adv-nat-6',
    name: 'Prof. B. Ramachandra',
    designation: 'Professor of Mechanical Engineering',
    institution: 'National Institute of Technology (NIT) Tiruchirappalli',
    country: 'India',
    countryFlag: '🇮🇳',
    domain: 'Precision Manufacturing & Tribology',
    type: 'national'
  }
];

export const COMMITTEES: CommitteeRole[] = [
  {
    role: 'Chief Patron',
    members: [
      {
        name: 'Dr. T. R. Paarivendhar',
        designation: 'Founder Chairman, SRM Group of Educational Institutions',
        department: 'SRM Trust',
        institution: 'SRM TRP Engineering College'
      }
    ]
  },
  {
    role: 'Patrons',
    members: [
      {
        name: 'Dr. R. Shivakumar, M.D., Ph.D.',
        designation: 'Chairman, SRM Group of Institutions (Trichy & Ramapuram Campus)',
        department: 'Executive Governance',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Mr. S. Niranjan',
        designation: 'Co-Chairman, SRM Ramapuram & Trichy Campus',
        department: 'Executive Governance',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. M. Siva Kumar, M.Tech., Ph.D.',
        designation: 'Principal',
        department: 'Office of the Principal',
        institution: 'SRM TRP Engineering College'
      }
    ]
  },
  {
    role: 'Conference Chairs',
    members: [
      {
        name: 'Dr. B. Veerasamy, M.E., Ph.D.',
        designation: 'Professor & Head',
        department: 'Department of Electronics & Communication Engineering',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. P. Sudhakaran, M.E.(CSE), MBA, Ph.D.(ICE)',
        designation: 'Professor & Head',
        department: 'Department of Computer Science Engineering',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. T. Rajesh Kumar',
        designation: 'Associate Professor & Head',
        department: 'Department of Information Technology',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. R. Perumalraja, Ph.D.',
        designation: 'Professor & Head',
        department: 'Department of Artificial Intelligence & Data Science',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. K. S. Meenakshi',
        designation: 'Associate Professor & Head',
        department: 'Department of Artificial Intelligence & Machine Learning',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. R. Ramesh, M.Sc., M.Phil., Ph.D.',
        designation: 'Associate Professor & HoD',
        department: 'Department of Mathematics',
        institution: 'SRM TRP Engineering College'
      }
    ]
  },
  {
    role: 'Convenors',
    members: [
      {
        name: 'Dr. Martin Sagayam Kulandairaj',
        designation: 'Associate Professor & Convenor',
        department: 'Department of Electronics & Communication Engineering',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. G. Senthil Kumar',
        designation: 'Associate Professor & Convenor',
        department: 'Department of Electronics & Communication Engineering',
        institution: 'SRM TRP Engineering College',
        phone: '+91 94432 18902',
        email: 'convenor.ece@srmtrpec.edu.in'
      },
      {
        name: 'Dr. N. Karpagam',
        designation: 'Associate Professor & Convenor',
        department: 'Department of Computer Science Engineering',
        institution: 'SRM TRP Engineering College',
        phone: '+91 98421 54739',
        email: 'convenor.cse@srmtrpec.edu.in'
      }
    ]
  },
  {
    role: 'Co-Convenors',
    members: [
      {
        name: 'Dr. A. Dinesh Babu',
        designation: 'Assistant Professor (Senior Grade)',
        department: 'Department of Information Technology',
        institution: 'SRM TRP Engineering College',
        phone: '+91 94420 31145',
        email: 'coconvenor.it@srmtrpec.edu.in'
      },
      {
        name: 'Dr. M. Kavitha',
        designation: 'Assistant Professor (Senior Grade)',
        department: 'Department of Mathematics',
        institution: 'SRM TRP Engineering College',
        phone: '+91 97890 22481',
        email: 'coconvenor.math@srmtrpec.edu.in'
      }
    ]
  },
  {
    role: 'Technical Program Chairs',
    members: [
      {
        name: 'Prof. Dr. Hendrik Weber',
        designation: 'Visiting Technical Chair',
        department: 'Technical University of Munich, Germany'
      },
      {
        name: 'Prof. Dr. Suresh K. Nair',
        designation: 'Technical Program Chair',
        department: 'Indian Institute of Technology (IIT) Madras'
      }
    ]
  },
  {
    role: 'Conference Treasurers',
    members: [
      {
        name: 'Dr. A. Selvapandian',
        designation: 'Associate Professor & Treasurer',
        department: 'Department of Electronics & Communication Engineering',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. E. Thangaselvi',
        designation: 'Associate Professor & Treasurer',
        department: 'Department of Electronics & Communication Engineering',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. V. Ramkumar, M.E., Ph.D.',
        designation: 'Associate Professor & Treasurer',
        department: 'Department of Electronics & Communication Engineering',
        institution: 'SRM TRP Engineering College'
      },
      {
        name: 'Dr. K. Venkatraman',
        designation: 'Finance Controller',
        department: 'Office of Financial Affairs'
      },
      {
        name: 'Dr. S. Divya',
        designation: 'Assistant Professor & Treasurer',
        department: 'Department of Computer Science Engineering'
      }
    ]
  },
  {
    role: 'Committee Members',
    members: [
      { name: 'Dr. P. Thiruvalar Selvan', designation: 'Professor', department: 'Department of Electronics & Communication Engineering', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. E. Raja', designation: 'Assistant Professor', department: 'Department of Electronics & Communication Engineering', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. A. Sugantha', designation: 'Assistant Professor', department: 'Department of Electronics & Communication Engineering', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. C. Mohanraj', designation: 'Associate Professor', department: 'Department of Electronics & Communication Engineering', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. R. Praveen Kumar', designation: 'Associate Professor', department: 'Department of Computer Science Engineering', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. S. Vijayalakshmi', designation: 'Associate Professor', department: 'Department of Information Technology', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. K. Deepa', designation: 'Assistant Professor', department: 'Department of Artificial Intelligence & Data Science', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. E. Arunpandian', designation: 'Assistant Professor', department: 'Department of Artificial Intelligence & Machine Learning', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. B. Gayathri', designation: 'Assistant Professor', department: 'Department of Mathematics', institution: 'SRM TRP Engineering College' },
      { name: 'Dr. V. Sudhakar', designation: 'Assistant Professor', department: 'Department of Mathematics', institution: 'SRM TRP Engineering College' }
    ]
  },
  {
    role: 'Student Executive Committee',
    members: [
      { name: 'Karthik Raja', designation: 'Technical Operations Lead (M.Tech)', department: 'Electronics & Communication Engineering' },
      { name: 'Arunmozhi Varman', designation: 'Lead Student Coordinator (Ph.D. Scholar)', department: 'CSE' },
      { name: 'Subhashini Natarajan', designation: 'Co-Lead (Ph.D. Scholar)', department: 'IT' },
      { name: 'Naveen Kumar', designation: 'Data & Systems Lead (B.Tech)', department: 'AI & DS' },
      { name: 'Deepika S.', designation: 'Hospitality & Delegate Lead (M.Tech)', department: 'AI & ML' },
      { name: 'Manoj Kumar V.', designation: 'Publication & CMT Lead (Research Scholar)', department: 'Mathematics' }
    ]
  }
];

export const SCHEDULE_DAYS: ScheduleItem[] = [
  // Day 1
  {
    id: 's1-1',
    day: 1,
    time: '08:30 - 09:30 IST',
    title: 'Delegate Registration & Welcome Kit Distribution',
    type: 'break',
    venue: 'Campus Registration Foyer (To Be Announced)',
    description: 'Collection of registration badges, conference kit, printed proceedings digest, and Wi-Fi credentials.'
  },
  {
    id: 's1-2',
    day: 1,
    time: '09:30 - 10:45 IST',
    title: 'Inaugural Ceremony & Lighting of Kuthuvilakku',
    type: 'inauguration',
    speakerOrChair: 'Chief Guest & Institute Leadership',
    venue: 'Conference Venue (To Be Announced)',
    description: 'Invocation, welcome address by Conference Chairs, presidential address by Director, unveiling of the Proceedings Digest, and address by Guest of Honor.'
  },
  {
    id: 's1-3',
    day: 1,
    time: '10:45 - 11:15 IST',
    title: 'Networking High Tea & Refreshments',
    type: 'break',
    venue: 'Campus Hospitality Area (To Be Announced)',
    description: 'Informal networking and morning refreshments.'
  },
  {
    id: 's1-4',
    day: 1,
    time: '11:15 - 12:30 IST',
    title: 'Keynote Address I: Artificial Intelligence, Internet of Things, and Cyber-Physical Systems for Smart Environments',
    type: 'keynote',
    speakerOrChair: 'Dr. Ahmed A. Elngar (Beni-Suef University, Egypt)',
    venue: 'Conference Venue (To Be Announced & Live Streamed)',
    description: 'Keynote address exploring next-generation machine learning architectures, edge computing paradigms, and resilient cyber-physical frameworks for modern smart environments.'
  },
  {
    id: 's1-5',
    day: 1,
    time: '12:30 - 13:45 IST',
    title: 'Networking Banquet Lunch',
    type: 'break',
    venue: 'Dining Area (To Be Announced)',
    description: 'Multi-cuisine traditional South Indian and continental executive lunch.'
  },
  {
    id: 's1-6',
    day: 1,
    time: '13:45 - 15:45 IST',
    title: 'Parallel Technical Paper Presentations: Session 1',
    type: 'technical',
    venue: 'Parallel Presentation Rooms (To Be Announced)',
    description: 'Oral presentations of accepted peer-reviewed papers across Tracks 1 to 5. Each paper allotted 15 mins presentation + 5 mins Q&A.',
    tracks: [1, 2, 3, 4, 5]
  },
  {
    id: 's1-7',
    day: 1,
    time: '15:45 - 16:45 IST',
    title: 'Interactive Poster Session & Exhibition Walkway',
    type: 'poster',
    venue: 'Poster Area (To Be Announced)',
    description: 'Posters on display for Tracks 1 through 5 with direct peer discussion, evaluated by jury for Best Poster Citation.'
  },
  {
    id: 's1-8',
    day: 1,
    time: '18:30 - 21:00 IST',
    title: 'Cultural Showcase of Classical Tamil Nadu & Conference Gala Dinner',
    type: 'inauguration',
    venue: 'Cultural & Dinner Venue (To Be Announced)',
    description: 'Traditional Bharatanatyam recital followed by acoustic fusion musical ensemble and formal conference banquet dinner.'
  },
  // Day 2
  {
    id: 's2-1',
    day: 2,
    time: '09:00 - 10:15 IST',
    title: 'Keynote Address II (Speaker To Be Announced)',
    type: 'keynote',
    speakerOrChair: 'To Be Announced',
    venue: 'Conference Venue (To Be Announced & Live Streamed)',
    description: 'Invited international keynote lecture covering emerging breakthroughs in mathematical modelling and sustainable smart technologies.'
  },
  {
    id: 's2-2',
    day: 2,
    time: '10:15 - 11:15 IST',
    title: 'Plenary Lecture (Speaker To Be Announced)',
    type: 'keynote',
    speakerOrChair: 'To Be Announced',
    venue: 'Conference Venue (To Be Announced)',
    description: 'Invited plenary session on intelligent computing and sustainable industrial systems.'
  },
  {
    id: 's2-3',
    day: 2,
    time: '11:15 - 11:45 IST',
    title: 'Morning Tea & Poster Jury Deliberations',
    type: 'break',
    venue: 'Campus Hospitality Area (To Be Announced)',
    description: 'Morning tea break while the technical jury finalizes session scoring.'
  },
  {
    id: 's2-4',
    day: 2,
    time: '11:45 - 13:30 IST',
    title: 'Parallel Technical Paper Presentations: Session 2',
    type: 'technical',
    venue: 'Parallel Presentation Rooms (To Be Announced)',
    description: 'Oral presentations of accepted peer-reviewed papers across Tracks 1 to 5 (Session II). Hybrid virtual room open for overseas remote presenters.',
    tracks: [1, 2, 3, 4, 5]
  },
  {
    id: 's2-5',
    day: 2,
    time: '13:30 - 14:30 IST',
    title: 'Conference Networking Lunch',
    type: 'break',
    venue: 'Dining Area (To Be Announced)',
    description: 'Lunch followed by author group photographs.'
  },
  {
    id: 's2-6',
    day: 2,
    time: '14:30 - 15:45 IST',
    title: 'Industry-Academia Panel Discussion: Scaling Clean Tech & Trustworthy AI',
    type: 'keynote',
    venue: 'Conference Venue (To Be Announced)',
    description: 'Moderated panel featuring lead scientists from CSIR, ISRO, and global universities on translation of lab prototypes to industrial scale.'
  },
  {
    id: 's2-7',
    day: 2,
    time: '15:45 - 17:00 IST',
    title: 'Valedictory Ceremony, Best Paper Awards & Certificate Distribution',
    type: 'valedictory',
    speakerOrChair: 'Conference General Chairs & Distinguished Dignitaries',
    venue: 'Conference Venue (To Be Announced)',
    description: 'Valedictory report, feedback from international delegates, presentation of Best Paper Awards & Trophies, Best Poster Citations, and Vote of Thanks.'
  }
];

export const REGISTRATION_FEES: FeeCategory[] = [
  {
    category: 'UG / PG Students',
    participantType: 'Indian',
    currency: 'INR',
    earlyBird: '₹8,500',
    regular: '₹9,500',
    spot: '₹11,500',
    description: 'Valid student ID card required. Includes 1 paper presentation, conference kit, banquet lunch & publication in proceedings.'
  },
  {
    category: 'Faculty / Academicians',
    participantType: 'Indian',
    currency: 'INR',
    earlyBird: '₹10,500',
    regular: '₹11,500',
    spot: '₹13,500',
    description: 'For faculty members. Covers 1 paper presentation, access to all sessions, publication, deluxe conference kit & networking banquet.'
  },
  {
    category: 'PhD / Post-Doctoral Scholars',
    participantType: 'Indian',
    currency: 'INR',
    earlyBird: '₹9,500',
    regular: '₹10,500',
    spot: '₹12,500',
    description: 'For research scholars & post-docs. Includes 1 paper presentation, conference kit, publication in proceedings & networking lunch.'
  },
  {
    category: 'Attendee / Non-Author Listener',
    participantType: 'Indian',
    currency: 'INR',
    earlyBird: '₹3,500',
    regular: '₹4,500',
    spot: '₹5,500',
    description: 'Access to keynote talks, plenary sessions, exhibition, conference tea and lunch (no paper presentation).'
  },
  {
    category: 'Foreign UG / PG Students',
    participantType: 'International',
    currency: 'USD',
    earlyBird: '$180',
    regular: '$220',
    spot: '$260',
    description: 'For international undergraduate and postgraduate students. Supports online or on-campus presentation with international certificate and indexing.'
  },
  {
    category: 'Foreign Faculty / Academicians',
    participantType: 'International',
    currency: 'USD',
    earlyBird: '$240',
    regular: '$280',
    spot: '$320',
    description: 'Full international delegate registration for paper presentation, session chairing opportunities, and banquet.'
  },
  {
    category: 'Foreign PhD / Post-Doctoral Scholars',
    participantType: 'International',
    currency: 'USD',
    earlyBird: '$220',
    regular: '$260',
    spot: '$300',
    description: 'For international research scholars. Full delegate privileges, presentation slot, and proceedings publication.'
  },
  {
    category: 'Foreign Non-Author / Listener',
    participantType: 'International',
    currency: 'USD',
    earlyBird: '$100',
    regular: '$130',
    spot: '$160',
    description: 'Observer access for foreign delegates across virtual stream or on-site attendance.'
  }
];

export interface VenueLocation {
  id: string;
  name: string;
  subtitle: string;
  category: 'venue' | 'transit' | 'landmark' | 'hotel';
  lat: number;
  lng: number;
  distanceFromVenue: string;
  driveTime: string;
  description: string;
  address: string;
  highlight?: boolean;
  locationToBeUpdated?: boolean;
}

export const MAP_LOCATIONS: VenueLocation[] = [
  {
    id: 'venue-main',
    name: 'SRM TRP Engineering College Campus',
    subtitle: 'Conference Venue (Location to be updated)',
    category: 'venue',
    lat: 10.9574,
    lng: 78.7397,
    distanceFromVenue: 'To be updated',
    driveTime: 'To be updated',
    description: 'Main conference venue at SRM TRP Engineering College. Precise hall coordinates and navigation route are to be updated.',
    address: 'NH-45, Irungalur, Tiruchirappalli, Tamil Nadu 621105 (Location to be updated)',
    highlight: true,
    locationToBeUpdated: true,
  },
  {
    id: 'venue-guesthouse',
    name: 'SRM TRPEC Executive Guest House',
    subtitle: 'Executive Guest House (Location to be updated)',
    category: 'venue',
    lat: 10.9582,
    lng: 78.7402,
    distanceFromVenue: 'To be updated',
    driveTime: 'To be updated',
    description: 'On-campus guest house accommodation reserved for keynote speakers and committee members. Precise location coordinates to be updated.',
    address: 'SRM TRP Engineering College Campus, Irungalur, Trichy (Location to be updated)',
    locationToBeUpdated: true,
  },
  {
    id: 'transit-airport',
    name: 'Tiruchirappalli International Airport (TRZ)',
    subtitle: 'International & Domestic Aviation Gateway',
    category: 'transit',
    lat: 10.7654,
    lng: 78.7107,
    distanceFromVenue: '27 km South',
    driveTime: '41 min (27 km) via NH-45',
    description: 'Major international airport offering direct flights to Singapore, Kuala Lumpur, Dubai, Sharjah, Colombo, Kuwait, plus frequent flights to Chennai and Bengaluru.',
    address: 'Airport Road, Sukiranpatti, Tiruchirappalli 620007',
  },
  {
    id: 'transit-railway',
    name: 'Tiruchirappalli Junction Railway Station (TPJ)',
    subtitle: 'Southern Railway A1-Class Hub',
    category: 'transit',
    lat: 10.7937,
    lng: 78.6859,
    distanceFromVenue: '26 km South-West',
    driveTime: '39 min (26 km) via NH-45',
    description: 'Major rail terminus served by Vande Bharat, Tejas, and superfast express trains to Chennai (4 hrs), Bengaluru, Madurai, Coimbatore, and Kochi.',
    address: 'Junction Road, Cantonment, Tiruchirappalli 620001',
  },
  {
    id: 'transit-bus',
    name: 'Central Bus Stand (Trichy Mofussil Bus Terminus)',
    subtitle: 'Intercity State Transport Hub',
    category: 'transit',
    lat: 10.7963,
    lng: 78.6865,
    distanceFromVenue: '29 km South-West',
    driveTime: '40 min (29 km) via NH-45',
    description: 'Round-the-clock express bus departures to Chennai, Madurai, Salem, Thanjavur, and Coimbatore. Direct suburban buses ply to Irungalur campus gate.',
    address: 'Rockins Road, Cantonment, Tiruchirappalli 620001',
  },
  {
    id: 'transit-samayapuram',
    name: 'Samayapuram Highway Transit Point',
    subtitle: 'Local Express Highway Drop-off',
    category: 'transit',
    lat: 10.9205,
    lng: 78.7431,
    distanceFromVenue: '4.5 km South',
    driveTime: '5 mins along NH-45',
    description: 'Highway bypass stop on the Chennai-Trichy corridor with frequent autos, taxis, and local connecting shuttles to SRM TRP campus.',
    address: 'NH-45 Samayapuram Bypass, Tiruchirappalli 621112',
  },
  {
    id: 'landmark-rockfort',
    name: 'Historic Rockfort Uchchi Pillayar Temple',
    subtitle: '1-Billion-Year-Old Geological Monolith',
    category: 'landmark',
    lat: 10.8282,
    lng: 78.6970,
    distanceFromVenue: '19 km South',
    driveTime: '22–25 mins drive',
    description: 'Iconic 83-meter-tall granite rock formation crowned by a 7th-century temple offering spectacular panoramic views over the Kaveri delta and Trichy skyline.',
    address: 'Nandhi Koil Street, Teppakulam, Tiruchirappalli 620002',
  },
  {
    id: 'landmark-srirangam',
    name: 'Sri Ranganathaswamy Temple, Srirangam',
    subtitle: 'Largest Functioning Temple Complex in the World',
    category: 'landmark',
    lat: 10.8624,
    lng: 78.6901,
    distanceFromVenue: '15 km South',
    driveTime: '18–20 mins drive',
    description: 'UNESCO Asia-Pacific Award recipient covering 156 acres with 21 magnificent gopurams. Located on an island riverbed between Kaveri and Kollidam rivers.',
    address: 'Srirangam Island, Tiruchirappalli 620006',
  },
  {
    id: 'landmark-samayapuram',
    name: 'Samayapuram Mariamman Temple',
    subtitle: 'Renowned Spiritual Destination',
    category: 'landmark',
    lat: 10.9255,
    lng: 78.7410,
    distanceFromVenue: '5.4 km South',
    driveTime: '7–8 mins drive',
    description: 'One of the most visited temples in Tamil Nadu, dedicated to goddess Mariamman, located right near the Irungalur campus.',
    address: 'Samayapuram, Tiruchirappalli District 621112',
  },
  {
    id: 'landmark-kallanai',
    name: 'Grand Anicut (Kallanai Dam)',
    subtitle: 'Ancient 2nd-Century CE Chola Engineering Wonder',
    category: 'landmark',
    lat: 10.8335,
    lng: 78.8202,
    distanceFromVenue: '30 km South-East',
    driveTime: '35–40 mins drive',
    description: 'Built by Chola King Karikalan across the Kaveri river, it is one of the oldest operational water-diversion dams in human civilization.',
    address: 'Kallanai, Thanjavur / Tiruchirappalli Border 613105',
  },
  {
    id: 'hotel-marriott',
    name: 'Courtyard by Marriott Tiruchirappalli',
    subtitle: '5-Star Luxury Conference Partner Hotel',
    category: 'hotel',
    lat: 10.8035,
    lng: 78.6862,
    distanceFromVenue: '21 km South-West',
    driveTime: '22 mins drive',
    description: 'Premium modern luxury hotel featuring executive workspaces, international dining, fitness center, and high-speed Wi-Fi.',
    address: 'Collectorate Road, Cantonment, Tiruchirappalli 620001',
  },
  {
    id: 'hotel-srm',
    name: 'SRM Hotel Grande Chola',
    subtitle: '4-Star Business Luxury (SRM Group Property)',
    category: 'hotel',
    lat: 10.7876,
    lng: 78.6985,
    distanceFromVenue: '24 km South',
    driveTime: '25 mins drive',
    description: 'Sister hospitality property of the SRM Group with landscaped grounds, pool, fine dining, and coordinated daily delegate campus shuttles.',
    address: 'Race Course Road, Khajamalai, Tiruchirappalli 620023',
  },
  {
    id: 'hotel-breeze',
    name: 'Breeze Residency',
    subtitle: '3-Star Premium Business Hotel',
    category: 'hotel',
    lat: 10.8048,
    lng: 78.6883,
    distanceFromVenue: '22 km South-West',
    driveTime: '22 mins drive',
    description: 'Convenient central location in the Cantonment area with multi-cuisine dining and easy access to shopping and rail transit.',
    address: 'McDonalds Road, Cantonment, Tiruchirappalli 620001',
  },
];

export const TRAVEL_INFO = {
  city: 'Tiruchirappalli (Trichy), Tamil Nadu, India',
  description: 'Tiruchirappalli, affectionately known as Trichy, is one of the most culturally revered and technologically prominent cities in Southern India. Situated gracefully along the banks of the historic Kaveri River, Trichy combines rich antiquity with modern educational prowess, hosting renowned institutions like SRM TRP Engineering College, NIT Trichy, IIM Tiruchirappalli, and major industrial hubs.',
  weatherNote: 'February in Tiruchirappalli enjoys pleasant tropical winter weather with daytime temperatures around 28°C–31°C and refreshing evening breezes (20°C–22°C). Light cotton attire is recommended.',
  modes: [
    {
      title: 'By Air (Tiruchirappalli International Airport - TRZ)',
      icon: 'plane',
      detail: 'Located approximately 41 min (27 km) from SRM TRP Engineering College campus via the NH-45 bypass. TRZ has frequent direct international flights to Singapore, Kuala Lumpur, Dubai, Sharjah, Colombo, and Kuwait, along with high-frequency domestic flights to Chennai, Bengaluru, Mumbai, and New Delhi. Pre-paid airport taxi counters and Uber/Ola are readily available round-the-clock.'
    },
    {
      title: 'By Train (Tiruchirappalli Junction - TPJ)',
      icon: 'train',
      detail: 'Tiruchirappalli Junction (TPJ) is a major A1-grade Southern Railway hub, located approximately 39 min (26 km) from the campus. High-speed Vande Bharat Express, Tejas Express, and superfast trains connect Trichy directly with Chennai Central/Egmore, Bengaluru, Madurai, Coimbatore, Hyderabad, and Kochi. Direct suburban buses ply between Central Bus Stand/Junction and the SRM TRP campus gate.'
    },
    {
      title: 'By Road (NH-45 Tiruchirappalli - Chennai Highway)',
      icon: 'bus',
      detail: 'The SRM TRP Engineering College campus is situated directly on national highway NH-45 at Irungalur, located approximately 40 min (29 km) from the Central Bus Stand. All express buses operating between Chennai/Villupuram and Tiruchirappalli/Madurai provide scheduled drop-offs at the SRM TRP College arch entrance, and direct suburban buses run regularly.'
    }
  ],
  hotels: [
    {
      name: 'SRM Hotel Grande Chola (SRM Group)',
      rating: '4-Star Business Luxury',
      distance: 'Adjacent to Airport / City (Direct shuttle to TRP Campus)',
      priceRange: '₹4,000 - ₹5,800 / night',
      features: 'Sister hospitality property of SRM Group, fine dining, swimming pool, airport transfer',
      bookingTip: 'Special conference package available for ICAMICST 2027 delegates with daily campus transport'
    },
    {
      name: 'Courtyard by Marriott Tiruchirappalli',
      rating: '5-Star Luxury',
      distance: '21 km to campus (Collectorate Road)',
      priceRange: '₹6,500 - ₹9,500 / night',
      features: 'High-speed Wi-Fi, Airport shuttle, Fine dining, Executive lounge',
      bookingTip: 'Mention ICAMICST 2027 code for 15% corporate discount'
    },
    {
      name: 'Breeze Residency',
      rating: '3-Star Premium',
      distance: '22 km to campus (City Centre / Cantonment)',
      priceRange: '₹2,800 - ₹4,200 / night',
      features: 'Central location, Multi-cuisine restaurant, Business center',
      bookingTip: 'Convenient access to shopping and Trichy Junction'
    },
    {
      name: 'SRM TRPEC Executive Guest House (On-Campus)',
      rating: 'Institutional Executive',
      distance: 'Within SRM TRP campus grounds',
      priceRange: '₹1,000 - ₹1,800 / night',
      features: 'Air-conditioned suite rooms, campus dining hall, located on campus premises',
      bookingTip: 'Limited rooms reserved primarily for keynote speakers & research scholars'
    }
  ],
  attractions: [
    {
      name: 'The Historic Rockfort Temple (Uchi Pillayar)',
      desc: 'An iconic 83-meter-tall geological rock formation dating back over a billion years, surmounted by a 7th-century temple offering panoramic vistas of the Kaveri delta.'
    },
    {
      name: 'Sri Ranganathaswamy Temple, Srirangam',
      desc: 'The largest functioning temple complex in the world and UNESCO Asia-Pacific Award recipient, spanning 156 acres with 21 magnificent Gopurams (towers).'
    },
    {
      name: 'Kallanai (Grand Anicut Dam)',
      desc: 'One of the oldest water-diversion structures still in active operational use in the world, engineered in the 2nd century CE by the Chola King Karikalan.'
    },
    {
      name: 'Jambukeswarar Temple, Thiruvanaikaval',
      desc: 'One of the revered Pancha Bhoota Sthalams celebrating the Water (Appu) element, characterized by an underground natural freshwater spring.'
    }
  ]
};
