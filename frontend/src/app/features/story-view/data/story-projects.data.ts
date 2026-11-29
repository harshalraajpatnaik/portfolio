export type ProjectProvenance = 'PRODUCTION' | 'ACADEMIC' | 'INDEPENDENT';

export interface StoryProjectCaseStudy {
  id: string;
  name: string;
  provenance: ProjectProvenance;
  provenanceLabel: string;
  organization: string;
  period: string;
  tagline: string;
  problemStatement: string;
  context: string;
  role: string;
  ownership: string;
  architecture: string[];
  techStack: string[];
  technicalDecisions: string[];
  implementation: string[];
  outcomes: string[];
  challenges: string;
  lessonsLearned: string;
  metrics: { label: string; value: string }[];
  githubUrl?: string;
}

export const STORY_PROJECTS: StoryProjectCaseStudy[] = [
  {
    id: 'capacity-scheduler-breakthrough',
    name: 'Cloud Capacity Scheduler Optimization',
    provenance: 'PRODUCTION',
    provenanceLabel: 'Production Experience',
    organization: 'Novamesh Ltd. (Tata Communications Subsidiary)',
    period: 'Apr 2024 – Present',
    tagline: 'Slashed critical cloud capacity scheduler response time from ~18 minutes to ~80 seconds (~92.59% reduction).',
    problemStatement:
      'Capacity scheduling runs across enterprise cloud inventory required approximately 18 minutes per cycle, delaying resource visibility and downstream operational workflows.',
    context:
      'Production private-cloud control plane managing virtual compute, storage, and network allocations across enterprise deployments.',
    role: 'Senior Software Engineer (Individual Contributor & Technical Module Owner)',
    ownership: 'Investigated end-to-end execution stages, benchmarked cycle response times, and delivered the latency reduction.',
    architecture: [
      'Capacity request ingestion & scheduling coordination pipeline in Java / Spring Boot.',
      'Relational persistence layer backed by MySQL with Hibernate/JPA and HikariCP connection management.',
      'Asynchronous event handoffs via RabbitMQ decoupled from portal read views.'
    ],
    techStack: ['Java', 'Spring Boot', 'MySQL', 'Hibernate / JPA', 'HikariCP', 'RabbitMQ'],
    technicalDecisions: [
      'Measured baseline execution timing end-to-end (~18 minutes) before modifying scheduling logic.',
      'Prioritized predictable response-time reduction while preserving data integrity across scheduled inventory runs.'
    ],
    implementation: [
      'Profiled scheduling execution path to isolate major wait stages.',
      'Refactored scheduling execution flow and verified response times repeatedly in controlled staging and production.'
    ],
    outcomes: [
      'Reduced response time from approximately 18 minutes to approximately 80 seconds.',
      'Achieved approximately 92.59% response-time reduction without loss of scheduling accuracy.'
    ],
    challenges:
      'Sustaining consistent scheduling correctness under multi-tenant enterprise inventory loads while drastically compressing turnaround time.',
    lessonsLearned:
      'Accurate baseline measurement and end-to-end bottleneck tracing deliver order-of-magnitude improvements more reliably than speculative micro-tweaks.',
    metrics: [
      { label: 'Before', value: '~18 min' },
      { label: 'After', value: '~80 sec' },
      { label: 'Reduction', value: '~92.59%' }
    ]
  },
  {
    id: 'vm-autoscaling-kvm-vpn',
    name: 'VM Autoscaling, KVM Hypervisor VPN & API Gateways',
    provenance: 'PRODUCTION',
    provenanceLabel: 'Production Experience',
    organization: 'Tata Communications & Novamesh Ltd.',
    period: '2021 – Present',
    tagline: 'Autoscale UI & backend across hundreds of VMs, VPN integration for a new KVM hypervisor, and API gateway routing capabilities.',
    problemStatement:
      'Enterprise private cloud tenants required reliable self-service scaling across hundreds of virtual machines, secure VPN onboarding on a new KVM hypervisor, and governed API gateway routing.',
    context:
      'Multi-year production cloud engineering spanning Angular UI portals, Spring Boot / Python services, private cloud hypervisors, and API perimeter gateways.',
    role: 'Software Development Engineer → Senior Software Engineer',
    ownership: 'Built autoscale UI & backend workflows, KVM hypervisor VPN integration, cloud object storage onboarding, and gateway management capabilities.',
    architecture: [
      'Angular & TypeScript self-service web interfaces connected to Java / Spring Boot & Python control services.',
      'API gateway routing, rate-limit / policy management, and Resilience4j fault tolerance patterns.',
      'Private cloud compute orchestration supporting KVM hypervisor pools, VM autoscaling, VPN tunnels, and object storage.'
    ],
    techStack: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Python', 'KVM', 'VPN', 'Kong', 'Tyk', 'Apache APISIX', 'Resilience4j'],
    technicalDecisions: [
      'Separated control-plane validation cleanly from asynchronous provisioning queues using RabbitMQ.',
      'Applied modular Angular components and strict API contracts between UI and backend services.'
    ],
    implementation: [
      'Delivered Autoscale UI and backend services supporting hundreds of virtual machines.',
      'Implemented VPN workflows integrated with a newly introduced KVM hypervisor environment.',
      'Engineered cloud object storage onboarding/maintenance and API gateway management features across Kong, Tyk, and Apache APISIX.'
    ],
    outcomes: [
      'Production deployment across private cloud tenant workflows.',
      'Earned 3× Extra Mile Commitment Awards for critical delivery and operational improvements.'
    ],
    challenges:
      'Coordinating frontend clarity with complex infrastructure state across compute, storage, VPN, and API gateway APIs.',
    lessonsLearned:
      'Clean state feedback in UI and resilient fault-handling patterns at integration boundaries reduce operational friction dramatically.',
    metrics: [
      { label: 'VM Scale', value: 'Hundreds of VMs' },
      { label: 'Hypervisor', value: 'KVM + VPN' },
      { label: 'Recognition', value: '3× Awards' }
    ]
  },
  {
    id: 'sthirax-capstone',
    name: 'SthiraX — Distributed CO₂-Mineralization & IoT MRV Platform',
    provenance: 'ACADEMIC',
    provenanceLabel: 'Academic Capstone (IIM Kozhikode)',
    organization: 'IIM Kozhikode Business Plan Capstone (BPP)',
    period: '2025 – Present',
    tagline: 'Asset-light climate-tech & IoT MRV SaaS concept built for India’s April 2026 C&D Waste Management Rules.',
    problemStatement:
      'India’s April 2026 C&D Waste Rules require construction projects >20,000 sqm to adopt 5%–25% recycled content by 2030, yet India currently recycles under 1% of C&D waste and lacks verifiable batch-level compliance records.',
    context:
      'MBA Business Plan Capstone (BPP) analyzing regulatory catalysts, industrial unit economics, and software verification architecture.',
    role: 'Capstone Author — Product Strategy, Business Modeling & Software Architecture',
    ownership: 'Formulated problem validation, unit economics model, asset-light retrofit network strategy, and MRV software design.',
    architecture: [
      'Asset-light regional plant retrofit concept paired with batch-level IoT Measurement, Reporting & Verification (MRV) software.',
      'Tamper-evident Digital Product Passports linking cured concrete batches to EPC buyer EPR obligations.',
      'Multi-stream SaaS + equipment lease + per-tonne royalty unit-economics model independent of voluntary carbon credit pricing.'
    ],
    techStack: ['Product Strategy', 'Platform Economics', 'IoT MRV Design', 'Digital Product Passports', 'EPR Compliance Analysis'],
    technicalDecisions: [
      'Chose an asset-light retrofit model rather than capital-heavy greenfield factories to scale across fragmented regional plants.',
      'Designed Digital Product Passports around regulatory procurement compliance rather than relying on volatile carbon credit markets.'
    ],
    implementation: [
      'Structured end-to-end capstone business plan, competitive positioning, and software MRV workflow architecture.',
      'Distinguished clearly as an IIM Kozhikode academic capstone analysis rather than deployed commercial revenue.'
    ],
    outcomes: [
      'Completed strategic and technical architecture blueprint for IIM Kozhikode BPP review.',
      'Validated how regulatory mandates (5%–25% by 2030) align software traceability with industrial buyer incentives.'
    ],
    challenges:
      'Designing a standardized curing verification workflow capable of operating across small, heterogeneous regional concrete plants.',
    lessonsLearned:
      'Technology architecture becomes defensible when anchored directly to buyer unit economics and regulatory necessity.',
    metrics: [
      { label: 'Category', value: 'MBA Capstone' },
      { label: 'Policy Target', value: '5%–25% by 2030' },
      { label: 'India Baseline', value: '<1% Recycled' }
    ],
    githubUrl: 'https://github.com/harshalraajpatnaik/SthiraX'
  },
  {
    id: 'marginos-finops',
    name: 'MarginOS — Multi-Tenant Cloud FinOps & Unit Economics Platform',
    provenance: 'INDEPENDENT',
    provenanceLabel: 'Independent Project',
    organization: 'Independent Build (Tech × FinOps)',
    period: '2025 – Present',
    tagline: 'Translating cloud hypervisor & storage telemetry into real-time gross margin and unit-economics visibility.',
    problemStatement:
      'Engineering teams often see infrastructure utilization metrics without knowing how idle capacity and storage overhead erode per-tenant gross margins.',
    context:
      'Independent software project combining cloud telemetry experience with MBA financial accounting and unit-economics frameworks.',
    role: 'Creator & System Architect',
    ownership: 'Full problem definition, unit-economics schema, and platform implementation.',
    architecture: [
      'Telemetry collector mapping compute and storage utilization signals to tenant cost centers.',
      'Unit-economics engine computing per-tenant gross margin and automated right-sizing recommendations.'
    ],
    techStack: ['Java / Spring Boot', 'Angular', 'Cloud FinOps', 'Telemetry Analytics', 'Unit Economics'],
    technicalDecisions: [
      'Modeled cloud resources alongside accounting cost buckets so engineers and finance/product leads share one source of truth.'
    ],
    implementation: [
      'Built multi-tenant cost attribution pipeline and executive margin inspection views.'
    ],
    outcomes: [
      'Demonstrates practical convergence between cloud engineering telemetry and financial unit-economics literacy.'
    ],
    challenges:
      'Mapping shared multi-tenant storage and hypervisor overhead accurately down to individual product lines.',
    lessonsLearned:
      'Infrastructure right-sizing gains executive urgency when framed in gross-margin impact rather than raw CPU percentages.',
    metrics: [
      { label: 'Category', value: 'Independent' },
      { label: 'Focus', value: 'Cloud FinOps' },
      { label: 'Lens', value: 'Tech × Finance' }
    ],
    githubUrl: 'https://github.com/harshalraajpatnaik/marginos'
  },
  {
    id: 'workflow-reliability-lab',
    name: 'Workflow Reliability Lab — Distributed Sagas & Chaos Engineering',
    provenance: 'INDEPENDENT',
    provenanceLabel: 'Independent Project',
    organization: 'Independent System Architecture',
    period: '2024 – 2025',
    tagline: 'Fault-injection & invariant verification workbench for asynchronous distributed microservice sagas.',
    problemStatement:
      'Asynchronous multi-step sagas frequently fail silently under timeouts, duplicate deliveries, and partial rollbacks unless compensation invariants are tested deterministically.',
    context:
      'Independent distributed systems workbench applying production orchestration lessons to modern Java 25, Spring Boot 4, and Angular.',
    role: 'Creator & Architect',
    ownership: 'End-to-end design and implementation of saga state workflows, fault injectors, and tracing UI.',
    architecture: [
      'Angular execution trace inspector visualizing step transitions and compensation rollbacks.',
      'Java 25 & Spring Boot 4 backend orchestrating deterministic network/timeout fault scenarios.',
      'Containerized Docker Compose local topology with relational state invariants.'
    ],
    techStack: ['Java 25', 'Spring Boot 4', 'Angular', 'Docker', 'PostgreSQL', 'Saga Pattern'],
    technicalDecisions: [
      'Built explicit invariant checks after synthetic fault runs instead of relying solely on happy-path integration tests.'
    ],
    implementation: [
      'Implemented fault injection hooks (timeouts, partitions) and compensation audit logs visible in real time.'
    ],
    outcomes: [
      'Provides a reproducible sandbox to inspect saga rollback safety under failure scenarios.'
    ],
    challenges:
      'Making non-deterministic asynchronous failure sequences repeatable during verification.',
    lessonsLearned:
      'Compensating transactions require idempotency by design—testing rollbacks is as important as testing forward steps.',
    metrics: [
      { label: 'Category', value: 'Independent' },
      { label: 'Stack', value: 'Java 25 / SB 4' },
      { label: 'Pattern', value: 'ACID Sagas' }
    ],
    githubUrl: 'https://github.com/harshalraajpatnaik/Workflow-Reliability-Lab'
  },
  {
    id: 'querylens-ai',
    name: 'QueryLens AI — Generative AI Text-to-SQL & Semantic LLM RAG',
    provenance: 'INDEPENDENT',
    provenanceLabel: 'Independent Project',
    organization: 'Independent AI Architecture',
    period: '2024 – 2025',
    tagline: 'Three-tier Text-to-SQL engine combining pgvector schema RAG, AST validation, and read-only execution sandboxing.',
    problemStatement:
      'Enabling natural-language database querying introduces SQL injection, hallucinated joins, and destructive mutation risks if LLMs touch production databases directly.',
    context:
      'Independent AI engineering build emphasizing security boundaries between LLM inference and relational databases.',
    role: 'Creator & Full-Stack AI Architect',
    ownership: 'Designed 3-tier control plane, pgvector RAG schema grounding, and SQL validation guardrails.',
    architecture: [
      'Tier 1: Angular frontend for natural-language prompts and inspected SQL results.',
      'Tier 2: Spring Boot control plane enforcing tenant boundaries and read-only guardrails.',
      'Tier 3: Python FastAPI AI service retrieving schema context via PostgreSQL pgvector RAG.'
    ],
    techStack: ['Angular', 'Spring Boot 3', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'RAG'],
    technicalDecisions: [
      'Separated LLM inference in Python FastAPI behind a deterministic Java Spring Boot control plane with AST sanitization.',
      'Restricted database execution to strict read-only connections rejecting multi-statement or DDL/DML queries.'
    ],
    implementation: [
      'Indexed table metadata into pgvector embeddings and built an AST query validator prior to DB execution.'
    ],
    outcomes: [
      'Clean three-tier reference implementation demonstrating guarded Enterprise GenAI data workflows.'
    ],
    challenges:
      'Preventing subtle schema hallucinations while keeping token prompts compact.',
    lessonsLearned:
      'In enterprise AI, deterministic guardrails and separation of privileges matter more than prompt complexity alone.',
    metrics: [
      { label: 'Category', value: 'Independent' },
      { label: 'Architecture', value: '3-Tier C4' },
      { label: 'Security', value: 'Read-Only AST' }
    ],
    githubUrl: 'https://github.com/harshalraajpatnaik/QueryLens-AI'
  },
  {
    id: 'cloudscale-autoscaler',
    name: 'CloudScale — Predictive Workload Autoscaler & Telemetry Engine',
    provenance: 'INDEPENDENT',
    provenanceLabel: 'Independent Project',
    organization: 'Independent Cloud Platform',
    period: '2024 – 2025',
    tagline: 'Telemetry-driven autoscaling prototype integrating Prometheus, Grafana, and proactive workload forecasting.',
    problemStatement:
      'Reactive threshold autoscaling lags sudden load bursts, causing cold-start latency before new capacity stabilizes.',
    context:
      'Independent cloud infrastructure experiment bridging production VM autoscaling experience with time-series forecasting.',
    role: 'Creator & Engineer',
    ownership: 'Designed telemetry pipeline, forecasting integration, and scaling policy evaluation.',
    architecture: [
      'Prometheus metrics scraping & Grafana observability dashboards.',
      'Java / Spring Boot scaling control plane paired with Python forecasting service.'
    ],
    techStack: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Prometheus', 'Grafana', 'Redis'],
    technicalDecisions: [
      'Combined telemetry smoothing with policy cooldown windows to prevent rapid scale-up/down oscillation.'
    ],
    implementation: [
      'Built workload scheduling heuristics and telemetry visualization hooks.'
    ],
    outcomes: [
      'Demonstrates proactive capacity planning principles grounded in real observability telemetry.'
    ],
    challenges:
      'Avoiding noisy false-positive scale triggers during brief metric spikes.',
    lessonsLearned:
      'Cooldown hysteresis and multi-window verification keep predictive autoscaling safe under noisy signals.',
    metrics: [
      { label: 'Category', value: 'Independent' },
      { label: 'Telemetry', value: 'Prometheus' },
      { label: 'Focus', value: 'Proactive Scale' }
    ],
    githubUrl: 'https://github.com/harshalraajpatnaik/CloudScale'
  }
];
