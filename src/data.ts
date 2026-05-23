import { EducationItem, SkillItem, WorkItem, CertificationItem, RefereeItem, ProjectItem } from "./types";

export const STUDENT_PROFILE = {
  name: "Chemonges Ronald",
  title: "Computer Science Scholar & Full-Stack Developer",
  tagline: "Building high-performance, edge-resilient solutions to hard computation problems.",
  statement: "A meticulous Computer Science student passionate about distributed systems, edge computing, and full-stack web architectures. Combining rigorous academic research with pragmatic software development experience, my goal is to design highly responsive, low-latency applications that solve structural real-world challenges in connectivity-constrained environments. I value extreme modularity, algorithmic efficiency, and accessible human-centric designs.",
  profilePhoto: "/src/assets/images/regenerated_image_1779543402503.jpg",
  email: "r.chemonges@isbat.alumni.ug",
  phone: "+256 701 889922",
  socials: {
    github: "https://github.com/chemonges-ronald",
    linkedin: "https://linkedin.com/in/chemonges-ronald",
    twitter: "https://twitter.com/ron_chemonges"
  }
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "edu-1",
    institution: "ISBAT University",
    degree: "Bachelor of Science in Computer Science",
    period: "2023 - Present",
    grade: "CGPA: 4.82 / 5.00 (First Class Honors Track)",
    location: "Kampala, Uganda",
    achievements: [
      "Secured Academic Excellence Scholarship for ranking top 1% of the CS cohort.",
      "Involved as Technical Coordinator of the ISBAT Computer Science Association.",
      "Research focus: High-resiliency peer-to-peer data syncing systems."
    ]
  },
  {
    id: "edu-2",
    institution: "King's College Budo",
    degree: "Uganda Advanced Certificate of Education (UACE)",
    period: "2021 - 2022",
    grade: "20/20 Points (Mathematics, Physics, Chemistry, ICT)",
    location: "Budo, Wakiso",
    achievements: [
      "Awarded Best Science Student certificate by the Uganda National Examinations Board.",
      "Served as Vice President of the Budo Innovation & Coding Club."
    ]
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Technical Skills
  { name: "React / Vite / TypeScript", category: "Technical", level: 95 },
  { name: "Node.js / Express Backend", category: "Technical", level: 90 },
  { name: "Python / Fast API / PyTorch", category: "Technical", level: 85 },
  { name: "PostgreSQL & DynamoDB", category: "Technical", level: 80 },
  { name: "C / C++ (Data Structures)", category: "Technical", level: 85 },
  
  // Languages & Tools
  { name: "Docker & Docker-Compose", category: "Languages & Tools", level: 80 },
  { name: "Git & CI/CD Pipelines", category: "Languages & Tools", level: 90 },
  { name: "Google Cloud Platform (GCP)", category: "Languages & Tools", level: 75 },
  { name: "Linux Systems Administration", category: "Languages & Tools", level: 85 },
  { name: "Tailwind CSS & Design Systems", category: "Languages & Tools", level: 95 },

  // Soft Skills
  { name: "Technical Writing & Specs", category: "Soft Skills", level: 90 },
  { name: "Collaborative Agile Teamwork", category: "Soft Skills", level: 95 },
  { name: "Structured Systems Troubleshooting", category: "Soft Skills", level: 90 },
  { name: "Leadership & Tech Mentorship", category: "Soft Skills", level: 85 }
];

export const WORK_DATA: WorkItem[] = [
  {
    id: "work-1",
    company: "SafeBoda Uganda",
    role: "Junior Software Engineering Intern",
    period: "May 2025 - August 2025",
    location: "Kampala, Uganda",
    bullets: [
      "Contributed to rewrites of the core driver API layer using Express and Postgres, improving peak response throughput by 14%.",
      "Drafted comprehensive integration testing suites utilizing Jest, raising total test coverage from 68% to 84%.",
      "Collaborated on designing offline-support queues enabling ride bookings under poor GPRS data connectivity."
    ]
  },
  {
    id: "work-2",
    company: "ISBAT Department of ICT",
    role: "Computer Lab Network Coordinator",
    period: "September 2024 - April 2025",
    location: "Kampala, Uganda",
    bullets: [
      "Configured secure network topologies and local proxy caches serving over 200 concurrent student workstations.",
      "Developed an automated internal reservation system using Node.js to manage equipment loans, completely replacing manual logs."
    ]
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "cert-1",
    title: "Google Cloud Certified Associate Cloud Engineer",
    issuer: "Google Cloud",
    year: "2025"
  },
  {
    id: "cert-2",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta / Coursera",
    year: "2024"
  },
  {
    id: "cert-3",
    title: "Algorithms Specialization",
    issuer: "Stanford Online / Coursera",
    year: "2024"
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-1",
    title: "AgriEye: Offline Crop Disease Computer Vision Classifier",
    category: "Academic",
    description: "Built an offline-first Mobile Web app powered by TensorFlowJS designed for Ugandan smallholder farmers. Allows direct in-browser leaf diagnostics for Cassava Mosaic and Maize Streak diseases without burning mobile data.",
    tech: ["React", "TypeScript", "TensorFlow.js", "PWA Service Workers"],
    outcomes: [
      "Ensured zero-data classification with high precision matching desktop models.",
      "Reduced model memory payload to just 8.2MB for instant loads on entry-level Android devices.",
      "Awarded Best Undergraduate Project at the ISBAT Tech Exhibition 2025."
    ],
    githubUrl: "https://github.com/chemonges-ronald/agri-eye-offline",
    demoUrl: "https://agrieye.isbat.ac.ug"
  },
  {
    id: "proj-2",
    title: "MatatuExpress: Decentralized Regional Logistics Engine",
    category: "Personal",
    description: "Designed a lightweight routing engine and cooperative shared log prototype for informal regional Matatu networks. Utilizes SQLite replication and local Wi-Fi hotspots to sync parcel logs dynamically across terminal agents.",
    tech: ["Go", "SQLite", "React.js", "Tailwind CSS", "Docker"],
    outcomes: [
      "Resolved route coordination conflicts without a master internet server.",
      "Implemented a lightweight vector-clock based replication conflict resolver.",
      "Presented to local fleet operations managers as an low-cost dispatch portal."
    ],
    githubUrl: "https://github.com/chemonges-ronald/matatu-express",
    demoUrl: "https://matatuexpress-demo.org"
  },
  {
    id: "proj-3",
    title: "EdgeSync: Resilient Peer Syncing in Low-Connectivity Regions",
    category: "Research",
    description: "Undergraduate research investigating hybrid gossip protocols combined with conflict-free replicated data types (CRDTs). The research explores optimizing state merging and packet serialization algorithms to operate cost-effectively over expensive cellular connections.",
    tech: ["Rust", "Yjs / Y-CRDT", "Protobuf", "WebRTC"],
    outcomes: [
      "Proposes an adaptive sync scheduler that adjusts synchronization intervals dynamically based on cell-network RTT.",
      "Halved data consumption during heavy delta merges in comparison to standard websocket configurations.",
      "Draft abstract published in East African Journal of Science and Technology."
    ],
    abstract: "In developing and remote regions of Sub-Saharan Africa, mobile data is highly metered and network access remains sporadic. Standard synchronization paradigms assume high-bandwidth, cheap, and persistent clouds, leading to high packet-failure rates and excessive billing. This study evaluates 'EdgeSync', a low-overhead localized reconciliation mesh matching decentralized devices via hybrid WebRTC local tunnels. Our results show a 48.6% reduction in bandwidth consumption and rapid data convergence on edge nodes under intermittent outages."
  }
];

export const REFEREES_DATA: RefereeItem[] = [
  {
    id: "ref-1",
    name: "Dr. John Benson Ochola",
    title: "Senior Lecturer & Head of Department",
    organization: "ISBAT University, Department of Computer Science",
    email: "john.benson@isbatuniversity.ac.ug",
    phone: "+256 414 531393"
  },
  {
    id: "ref-2",
    name: "Ms. Sarah Nabakooza",
    title: "Senior Engineering Manager",
    organization: "SafeBoda Uganda",
    email: "s.nabakooza@safeboda.com",
    phone: "+256 702 110948"
  }
];
