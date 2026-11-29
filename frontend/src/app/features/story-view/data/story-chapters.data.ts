export type WardrobeStage = 'student' | 'engineer' | 'strategist';

export type ChapterActionType =
  | 'none'
  | 'open-education'
  | 'open-infra'
  | 'open-breakthrough'
  | 'open-workshop'
  | 'open-mba'
  | 'open-profile'
  | 'open-contact';

export interface StoryChapter {
  index: number;
  code: string;
  id: string;
  navLabel: string;
  eraTag: string;
  period: string;
  location: string;
  title: string;
  subtitle: string;
  coreLine: string;
  curiosityHook?: string;
  narrative: string;
  whatChanged: string;
  whatLearned: string;
  challengeEncountered: string;
  capabilitiesDeveloped: string;
  evidencePoints: string[];
  tags: string[];
  wardrobe: WardrobeStage;
  fallbackImage: string;
  animatedMediaUrl?: string;
  videoUrl?: string;
  actionType: ChapterActionType;
  actionLabel?: string;
  cameraPos: [number, number, number];
  cameraLookAt: [number, number, number];
  characterPos: [number, number, number];
  characterYaw: number;
  characterPose: 'walk' | 'study' | 'inspect' | 'present' | 'horizon';
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: 0,
    code: '00',
    id: 'ch-00',
    navLabel: 'Beginning',
    eraTag: 'CHAPTER 00 · THE BEGINNING',
    period: 'Origins',
    location: 'Horizon',
    title: 'Every journey starts with curiosity.',
    subtitle: 'An engineer exploring the intersection of technology, products and business.',
    coreLine: 'Curiosity becomes direction when you build to solve real problems.',
    curiosityHook: 'How does an engineering graduate turn raw curiosity into 5+ years of cloud infrastructure impact?',
    narrative:
      'Before infrastructure scale or management frameworks, there was a steady habit: wanting to know how things work underneath, and how software turns abstract logic into useful systems.',
    whatChanged: 'Curiosity shifted from passive interest into deliberate technical exploration.',
    whatLearned: 'Every complex system can be understood by breaking it down to first principles.',
    challengeEncountered: 'Standing at the start of an expansive field without an established roadmap.',
    capabilitiesDeveloped: 'Self-directed learning discipline and systems curiosity.',
    evidencePoints: [
      'Harshal Raaj Patnaik — Software Engineer & Executive MBA Scholar',
      'Core positioning: From understanding how technology works to understanding how technology creates business value.'
    ],
    tags: ['Curiosity', 'First Principles', 'Builder Mindset'],
    wardrobe: 'student',
    fallbackImage: 'assets/images/story/ch00-horizon.webp',
    animatedMediaUrl: 'assets/videos/ch00-anim.webp',
    videoUrl: 'assets/videos/story/ch00.mp4',
    actionType: 'open-profile',
    actionLabel: 'Explore Recruiter Profile',
    cameraPos: [-2.1, 1.8, 8.2],
    cameraLookAt: [-1.7, 0.45, 0],
    characterPos: [0, 0, 0.4],
    characterYaw: 0.15,
    characterPose: 'walk'
  },
  {
    index: 1,
    code: '01',
    id: 'ch-01',
    navLabel: 'SRM Chennai',
    eraTag: 'CHAPTER 01 · THE FOUNDATION',
    period: '2017 – 2021',
    location: 'SRM University · Chennai, India',
    title: 'SRM University: Forging Computer Science Fundamentals',
    subtitle: 'Bachelor of Technology in Computer Science and Engineering',
    coreLine: 'Strong fundamentals make later architectural scale possible.',
    curiosityHook: 'Four years of Chennai labs laid the algorithmic & OS foundation—next came live enterprise traffic.',
    narrative:
      'Moving to Chennai for Computer Science & Engineering at SRM University transformed curiosity into formal engineering rigor—algorithms, operating systems, computer networks, databases, and full-stack software construction.',
    whatChanged: 'Transitioned from tinkering with code to structured Computer Science engineering.',
    whatLearned: 'How operating systems, databases, networks, and data structures work together beneath applications.',
    challengeEncountered: 'Mastering deep computer science theory alongside practical software construction.',
    capabilitiesDeveloped: 'Java, Python, web fundamentals, relational databases, and systematic debugging.',
    evidencePoints: [
      'B.Tech in Computer Science and Engineering — SRM University, Chennai (2017 – 2021)',
      'Academic Foundation: CGPA 8.76 / 87.6% (Verified on Resume)',
      'Core Coursework: Data Structures, Algorithms, Operating Systems, DBMS, Computer Networks'
    ],
    tags: ['SRM University', 'B.Tech CSE', 'Algorithms', 'OS & Networks', 'DBMS'],
    wardrobe: 'student',
    fallbackImage: 'assets/images/story/ch01-srm-chennai.webp',
    animatedMediaUrl: 'assets/videos/ch01-anim.webp',
    videoUrl: 'assets/videos/story/ch01.mp4',
    actionType: 'open-education',
    actionLabel: 'Inspect Education Dossier on Laptop',
    cameraPos: [-1.8, 1.85, 8.0],
    cameraLookAt: [-1.6, 0.42, -0.3],
    characterPos: [0.1, 0, 0],
    characterYaw: 0.35,
    characterPose: 'study'
  },
  {
    index: 2,
    code: '02',
    id: 'ch-02',
    navLabel: 'Tata Comm',
    eraTag: 'CHAPTER 02 · ENTERING PRODUCTION',
    period: 'Jul 2021 – Mar 2024 · Apr 2024 – Present',
    location: 'Tata Communications & Novamesh Ltd. · Chennai, India',
    title: 'Entering Real-World Cloud Engineering',
    subtitle: '5+ Years Across Frontend, Backend, Private Cloud & Infrastructure',
    coreLine: 'Production systems demand reliability across every layer from UI to hypervisor.',
    curiosityHook: 'Stepping inside enterprise cloud racks meant learning what breaks at scale—leading to an 18-minute bottleneck.',
    narrative:
      'Stepping into Tata Communications (Software Development Engineer, Jul 2021 – Mar 2024) and subsidiary Novamesh Ltd. (Senior Software Engineer, Apr 2024 – Present) meant engineering software where real workloads run—private cloud VMs, KVM hypervisors, API gateways, VPNs, autoscaling, and cloud object storage.',
    whatChanged: 'Shifted from academic assignments to multi-tenant enterprise cloud platforms.',
    whatLearned: 'How frontend portals, Java/Spring Boot & Python services, RabbitMQ messaging, and hypervisor/network planes interact under load.',
    challengeEncountered: 'Integrating heterogeneous infrastructure layers reliably while maintaining clear customer workflows.',
    capabilitiesDeveloped: 'Angular/TypeScript, Java/Spring Boot, Python, KVM, VM autoscaling, VPN integration, cloud object storage, API gateways (Kong, Tyk, Apache APISIX), Resilience4j, Hibernate/JPA, HikariCP.',
    evidencePoints: [
      'Tata Communications Ltd. (Jul 2021 – Mar 2024) — Software Development Engineer',
      'Novamesh Ltd., Tata Communications Subsidiary (Apr 2024 – Present) — Senior Software Engineer',
      '3× Extra Mile Commitment Awards recognized at Tata Communications'
    ],
    tags: ['Tata Communications', 'Novamesh Ltd.', 'Angular', 'Spring Boot', 'KVM', 'Kong / Tyk / APISIX', 'RabbitMQ'],
    wardrobe: 'engineer',
    fallbackImage: 'assets/images/story/ch02-cloud-datacenter.webp',
    animatedMediaUrl: 'assets/videos/ch02-anim.webp',
    videoUrl: 'assets/videos/story/ch02.mp4',
    actionType: 'open-infra',
    actionLabel: 'Inspect Production Cloud Systems',
    cameraPos: [-2.4, 1.85, 8.2],
    cameraLookAt: [-1.7, 0.45, 0],
    characterPos: [0.1, 0, 0.4],
    characterYaw: 0.25,
    characterPose: 'inspect'
  },
  {
    index: 3,
    code: '03',
    id: 'ch-03',
    navLabel: 'Breakthrough',
    eraTag: 'CHAPTER 03 · THE ENGINEERING BREAKTHROUGH',
    period: 'Verified Production Milestone',
    location: 'Cloud Capacity & Infrastructure Layer',
    title: 'Capacity Scheduler: ~18 Minutes to ~80 Seconds',
    subtitle: 'Approximately 92.59% Response-Time Reduction Through Technical Ownership',
    coreLine: 'Meaningful engineering performance comes from measuring where time actually goes.',
    curiosityHook: 'How an ~18-minute cloud scheduling delay dropped to ~80 seconds (~92.59% faster).',
    narrative:
      'When a critical capacity scheduler consistently took roughly 18 minutes to respond, it created friction across operational visibility. Stepping into deep system investigation uncovered the execution bottleneck and reduced response time down to ~80 seconds (~92.59% reduction), alongside production contributions across VM autoscaling, KVM VPN support, object storage, and API gateways.',
    whatChanged: 'Moved from shipping individual features to owning end-to-end system performance and reliability.',
    whatLearned: 'How slow response loops compound across cloud teams, and how systematic profiling unlocks step-function speedups.',
    challengeEncountered: 'Resolving an ~18-minute capacity scheduler bottleneck without disrupting ongoing cloud operations.',
    capabilitiesDeveloped: 'Production diagnostics, latency measurement, autoscale engineering, KVM VPN workflows, and resilient API gateway integration.',
    evidencePoints: [
      'Capacity Scheduler Response Time: ~18 minutes -> ~80 seconds (~92.59% reduction)',
      'Autoscale UI & backend supporting hundreds of virtual machines',
      'VPN implementation supporting a new KVM hypervisor & cloud object storage onboarding'
    ],
    tags: ['92.59% Faster', '18 min → 80 sec', 'VM Autoscaling', 'KVM VPN', 'Object Storage', 'API Gateways'],
    wardrobe: 'engineer',
    fallbackImage: 'assets/images/story/ch03-breakthrough.webp',
    animatedMediaUrl: 'assets/videos/ch03-anim.webp',
    videoUrl: 'assets/videos/story/ch03.mp4',
    actionType: 'open-breakthrough',
    actionLabel: 'Run Interactive Breakthrough Simulation',
    cameraPos: [-2.0, 1.8, 8.0],
    cameraLookAt: [-1.55, 0.45, -0.2],
    characterPos: [0.65, 0, 0.3],
    characterYaw: -0.45,
    characterPose: 'inspect'
  },
  {
    index: 4,
    code: '04',
    id: 'ch-04',
    navLabel: 'Workshop',
    eraTag: 'CHAPTER 04 · THE BUILDER\'S WORKSHOP',
    period: 'Verified Production & Independent Architecture',
    location: 'Interactive Engineering Workstation',
    title: 'Systems Built With Architectural Intent',
    subtitle: 'Centered Workstation · Production Systems vs. Independent Projects',
    coreLine: 'Every project is documented openly—architecture, trade-offs, challenges, and lessons learned.',
    curiosityHook: 'Open the workstation laptop to inspect verified Production Systems separately from Independent Builds.',
    narrative:
      'Inside the builder’s workshop, open the central engineering laptop to examine verified enterprise systems separately from academic capstones and independent engineering builds—without any details hidden inside static screenshots.',
    whatChanged: 'Evolved from solving assigned tickets into designing complete multi-tier architectures and independent tools.',
    whatLearned: 'Clean modular boundaries, chaos-tested sagas, read-only AI guardrails, and cloud unit economics.',
    challengeEncountered: 'Balancing depth of implementation with clear maintainability and business clarity.',
    capabilitiesDeveloped: 'End-to-end architecture ownership, technical trade-off reasoning, and transparent engineering documentation.',
    evidencePoints: [
      'Verified Employer Systems separated clearly from Academic & Independent Builds',
      'Interactive Case Studies with Problem, Context, Role, Architecture, Decisions, Outcomes & Lessons'
    ],
    tags: ['System Architecture', 'Production Systems', 'Independent Projects', 'GitHub Repositories'],
    wardrobe: 'strategist',
    fallbackImage: 'assets/images/story/ch04-workshop.webp',
    animatedMediaUrl: 'assets/videos/ch04-anim.webp',
    videoUrl: 'assets/videos/story/ch04.mp4',
    actionType: 'open-workshop',
    actionLabel: 'Open Interactive Laptop Portfolio',
    cameraPos: [-2.1, 1.85, 7.8],
    cameraLookAt: [-1.6, 0.48, 0.4],
    characterPos: [-0.95, 0, 0.35],
    characterYaw: 0.45,
    characterPose: 'study'
  },
  {
    index: 5,
    code: '05',
    id: 'ch-05',
    navLabel: 'IIM Kozhikode',
    eraTag: 'CHAPTER 05 · THE BUSINESS PERSPECTIVE',
    period: 'Apr 2025 – Expected Sep 2027 (Subject to Confirmation)',
    location: 'IIM Kozhikode · Kerala, India',
    title: 'IIM Kozhikode: Framing Problems Through Business Value',
    subtitle: 'Executive Post Graduate Programme (EPGP) in General Management',
    coreLine: 'Building systems taught me how to solve technical problems. Understanding business is expanding the way I identify and approach problems.',
    curiosityHook: 'What changes when a systems engineer starts asking which problems actually create business value?',
    narrative:
      'Entering the Executive MBA (EPGP) at IIM Kozhikode broadened the lens beyond code execution into Product Management, Business Strategy, Operations, Finance, Organizational Behavior, Digital Transformation, and Entrepreneurship—tested directly through academic case studies and the SthiraX Business Plan Capstone.',
    whatChanged: 'Expanded perspective from technical execution alone to market, financial, and organizational impact.',
    whatLearned: 'Product strategy, financial accounting, operations, organizational dynamics, and asset-light unit economics.',
    challengeEncountered: 'Connecting executive management theory coherently with hands-on software architecture realities.',
    capabilitiesDeveloped: 'Product framing, unit-economics modeling, regulatory opportunity analysis, and strategic communication.',
    evidencePoints: [
      'IIM Kozhikode EPGP (Began April 2025; Expected completion September 2027, subject to status confirmation)',
      'Academic Capstone (BPP): SthiraX — CO₂-Mineralization & IoT MRV Platform Concept',
      'Clearly distinguished as Academic Analysis & Capstone Strategy'
    ],
    tags: ['IIM Kozhikode', 'EPGP', 'Product Management', 'Strategy', 'Finance', 'Operations', 'SthiraX Capstone'],
    wardrobe: 'strategist',
    fallbackImage: 'assets/images/story/ch05-iim-kozhikode.webp',
    animatedMediaUrl: 'assets/videos/ch05-anim.webp',
    videoUrl: 'assets/videos/story/ch05.mp4',
    actionType: 'open-mba',
    actionLabel: 'Explore Business & Academic Cases',
    cameraPos: [-2.2, 1.85, 8.2],
    cameraLookAt: [-1.6, 0.45, 0.1],
    characterPos: [-0.15, 0, 0.55],
    characterYaw: 0.25,
    characterPose: 'present'
  },
  {
    index: 6,
    code: '06',
    id: 'ch-06',
    navLabel: 'Convergence',
    eraTag: 'CHAPTER 06 · THE CONVERGENCE',
    period: 'Engineering × Product × Business',
    location: 'The Strategic Bridge',
    title: 'I connect engineering execution with product thinking and business understanding.',
    subtitle: 'Uniting Real Production Track Record With Executive Management Perspective',
    coreLine: 'Architecture matters most when technical rigor translates cleanly into resilient product value.',
    curiosityHook: 'Bridging systems execution on the left with product strategy and business economics on the right.',
    narrative:
      'Every milestone—from Chennai CS labs to ~92.59% scheduler latency cuts, multi-VM autoscaling, API gateways, and IIM Kozhikode executive management—converges on one capability: bridging deep engineering truth with clear product and business decisions.',
    whatChanged: 'Engineering, product, and business stopped existing as separate tracks and became one integrated lens.',
    whatLearned: 'How infrastructure efficiency, gateway reliability, and product design mutually reinforce unit economics.',
    challengeEncountered: 'Speaking fluently across deep backend engineering constraints and executive business priorities.',
    capabilitiesDeveloped: 'Systems-to-strategy translation, cross-domain problem framing, and evidence-backed architectural judgment.',
    evidencePoints: [
      '5+ Years Verified Cloud Engineering (Tata Communications & Novamesh Ltd.)',
      '~92.59% Capacity Scheduler Speedup + Multi-VM Autoscaling + KVM VPN + S3 Storage + API Gateways',
      'Active IIM Kozhikode Executive MBA (EPGP) Scholar'
    ],
    tags: ['Tech × Product × Business', 'Systems Bridge', 'Verified Evidence'],
    wardrobe: 'strategist',
    fallbackImage: 'assets/images/story/ch06-convergence-bridge.webp',
    animatedMediaUrl: 'assets/videos/ch06-anim.webp',
    videoUrl: 'assets/videos/story/ch06.mp4',
    actionType: 'open-profile',
    actionLabel: 'Review Full Recruiter Dossier',
    cameraPos: [-2.1, 1.85, 8.2],
    cameraLookAt: [-1.65, 0.45, 0],
    characterPos: [0, 0, 0.2],
    characterYaw: 0.18,
    characterPose: 'walk'
  },
  {
    index: 7,
    code: '07',
    id: 'ch-07',
    navLabel: 'Next Chapter',
    eraTag: 'CHAPTER 07 · THE NEXT CHAPTER',
    period: 'Forward Horizon',
    location: 'Open Opportunity',
    title: 'The journey is still being built.',
    subtitle: 'Open to High-Impact Technology, Product Architecture, Innovation & Leadership Roles',
    coreLine: 'Bringing 5+ years of verified cloud systems engineering and growing strategic business depth to teams building what comes next.',
    curiosityHook: 'Open to Software Architecture, Product Strategy & Leadership collaborations—the story continues.',
    narrative:
      'This story is an active foundation, not a finished retrospective. Whether contributing as a cloud & backend systems engineer, technical product builder, or future entrepreneurial venture collaborator, the goal remains constant: build systems that last and create measurable value.',
    whatChanged: 'Looking forward—turning combined engineering & MBA momentum into the next chapter.',
    whatLearned: 'Credibility is built on evidence, curiosity stays constant, and real builders keep shipping.',
    challengeEncountered: 'Choosing problems worthy of sustained engineering craft and strategic impact.',
    capabilitiesDeveloped: 'Ready for interviews, architecture discussions, product collaborations, and leadership growth.',
    evidencePoints: [
      'Focus Interests: Technology Architecture, Product Strategy, Cloud/AI Systems, Innovation, Entrepreneurship',
      'Immediate Access: 1-Page ATS Resume (PDF & LaTeX), LinkedIn, GitHub & Direct Contact'
    ],
    tags: ['Future Ambitions', 'Tech & Product Roles', 'Innovation', 'Entrepreneurship'],
    wardrobe: 'strategist',
    fallbackImage: 'assets/images/story/ch07-next-chapter.webp',
    animatedMediaUrl: 'assets/videos/ch07-anim.webp',
    videoUrl: 'assets/videos/story/ch07.mp4',
    actionType: 'open-contact',
    actionLabel: 'Download Resume & Connect',
    cameraPos: [-2.2, 1.9, 9.4],
    cameraLookAt: [-1.6, 0.5, 0],
    characterPos: [0.15, 0, 0.5],
    characterYaw: 0.25,
    characterPose: 'horizon'
  }
];
