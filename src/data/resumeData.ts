export interface TechCategory {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  environment: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
}

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  summary: string;
  techStack: TechCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

const resumeData: ResumeData = {
  name: 'Syed Umair Bin Qaisar',
  title: 'Senior Backend & Cloud Engineer',
  location: 'Stuttgart, Germany',
  phone: '+49 174 249 0244',
  email: 'umairbinqaisar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/umair-bin-qaisar',
  summary:
    'Senior Backend & Cloud Engineer with 8+ years of end-to-end experience building and shipping production microservices — from API design and event-driven architecture to Kubernetes deployment, GitOps pipelines, and full observability. Delivered a real-time EV charge monitoring platform on Azure/AKS that cut downtime by 30% and cloud costs by 25%. Previously scaled a fintech platform to 20M+ active users at Jazz Cash using Kafka, OpenShift, and IBM API Connect. Comfortable owning the full backend lifecycle across cloud-native, distributed, and high-traffic systems.',

  techStack: [
    {
      category: 'Backend',
      items: ['Node.js', 'NestJS', 'Express.js', 'Fastify', 'Python FastAPI', 'REST', 'GraphQL', 'tRPC'],
    },
    {
      category: 'Gateway & Proxy',
      items: ['Apache APISIX', 'KrakenD', 'IBM API Connect', 'NGINX', 'Ingress Controller'],
    },
    {
      category: 'Cloud & DevOps',
      items: ['Kubernetes (AKS)', 'Docker', 'Helm', 'Flux CD (GitOps)', 'Istio', 'OpenShift', 'GitLab CI/CD'],
    },
    {
      category: 'Messaging & Caching',
      items: ['Apache Kafka', 'Redis'],
    },
    {
      category: 'Observability',
      items: ['Prometheus', 'Grafana', 'OpenTelemetry', 'Loki', 'Tempo', 'Elasticsearch', 'Kibana'],
    },
    {
      category: 'Databases',
      items: ['MongoDB', 'PostgreSQL', 'Firebase', 'MySQL', 'MS SQL', 'IBM DB'],
    },
    {
      category: 'Cloud Platforms',
      items: ['Azure', 'AWS'],
    },
    {
      category: 'Testing',
      items: ['Jest', 'Mocha', 'Supertest', 'k6', 'Artillery'],
    },
    {
      category: 'Frontend',
      items: ['React.js', 'Next.js', 'Vue.js', 'React Native', 'TypeScript', 'JavaScript (ES6)', 'HTML', 'CSS'],
    },
  ],

  experience: [
    {
      company: 'ADS-TEC Energy GmbH',
      role: 'Backend Cloud Engineer',
      period: 'Sept 2023 – Present',
      location: 'Germany',
      highlights: [
        'Designed and implemented a microservices-based platform for real-time EV charge point monitoring, reducing system downtime by 30% and improving operational visibility.',
        'Built a time-series data pipeline with automated incident logging in MongoDB, leveraging cron jobs and Azure Functions for scheduled and event-driven analysis.',
        'Developed interactive dashboards (heatmaps, Gantt charts) to visualize system performance and operational trends for stakeholders.',
        'Designed a distributed authentication and authorization system with encrypted token management and RBAC, ensuring secure, scalable access control across services.',
        'Automated end-to-end deployments to AKS using GitLab CI/CD, Helm charts, Flux CD (GitOps), Istio service mesh, autoscaling, and Spot node pools, cutting cloud costs 25% and ensuring high availability.',
        'Drove system reliability and faster incident response through collaboration with data, infrastructure, and service teams, implementing full observability (Prometheus, Loki, Tempo, OpenTelemetry).',
      ],
      environment: [
        'Kubernetes (AKS)', 'Helm', 'Flux CD', 'GitLab CI/CD', 'Istio', 'Docker', 'Redis', 'MongoDB',
        'PostgreSQL', 'NestJS', 'Fastify', 'Python FastAPI', 'Express.js', 'Prometheus', 'Grafana',
        'OpenTelemetry', 'Azure', 'Keycloak',
      ],
    },
    {
      company: 'Neura Robotics GmbH',
      role: 'Software Engineer',
      period: 'July 2022 – Aug 2023',
      location: 'Germany',
      highlights: [
        'Engineered a unified multi-robot control codebase reducing duplicated development effort by ~15%, enabling faster cross-team feature delivery.',
        'Developed MEVN stack APIs/UI with JWT/Redis auth for robot control.',
        'Strengthened system reliability through structured integration testing with AI and Control teams, identifying and resolving cross-system failure points before production deployment.',
      ],
      environment: ['Node.js', 'Express', 'Swagger.io', 'MongoDB', 'Socket.IO', 'JWT', 'Redis', 'Vue.js'],
    },
    {
      company: 'Systems Ltd',
      role: 'Software Consultant / Senior Software Engineer',
      period: 'May 2021 – July 2022',
      location: 'Pakistan',
      highlights: [
        'Architected a scalable microservices feature increasing platform (Jazz Cash) reliability by 35% and supporting 20M+ customers.',
        'Developed and deployed RESTful APIs across multiple environments (dev, QA, staging, pre-prod and prod).',
        'Designed and delivered MERN stack application for enterprise financial platform (Jazz Cash).',
        'Implemented event-driven architecture using Kafka; enhanced observability with Elasticsearch & Kibana.',
        'Containerized services using Docker and orchestrated deployments via Kubernetes/OpenShift, improving scalability and release consistency.',
        'Managed API lifecycle using IBM API Connect and Swagger, ensuring governance and security compliance.',
        'Maintained system reliability across platform by coordinating incident response with IBM, DevOps, and operations teams, achieving 99.9% uptime SLA.',
        'Recognized for reducing production issue resolution time by 20% through efficient debugging and root cause analysis.',
      ],
      environment: [
        'Node.js', 'Express', 'React.js', 'MongoDB', 'Redis', 'Kafka', 'Docker', 'Kubernetes',
        'OpenShift', 'Elasticsearch', 'Kibana', 'IBM Cloud', 'IBM API Connect', 'Swagger', 'App Connect',
      ],
    },
    {
      company: 'DPL Pvt Ltd',
      role: 'Software Engineer',
      period: 'Mar 2020 – April 2021',
      location: 'Pakistan',
      highlights: [
        'Built a custom video conversion pipeline using Azure Blob Storage, serving as an alternative to Azure FFmpeg service with cost reduction of almost 30%.',
        'Built web and mobile app using Node.js, React.js and React Native with GitLab CI/CD pipelines.',
        'Integrated REST APIs, Headless service and optimized video streaming for mobile.',
        'Published builds to Google Play & App Store, ensuring high code quality.',
        'Mentored junior engineers and led weekly peer code reviews, improving team code quality and reducing PR review cycles.',
      ],
      environment: ['Node.js', 'Express', 'MySQL', 'MongoDB', 'Azure Blob Storage', 'Firebase', 'Sentry', 'TFS'],
    },
    {
      company: 'Stack Intel.IO GmbH',
      role: 'Software Engineer',
      period: 'Aug 2018 – Feb 2020',
      location: 'Pakistan',
      highlights: [
        'Delivered modular applications using Node.js, React.js and React Native.',
        'Integrated BrainTree payment gateway and live-streaming APIs for high traffic apps.',
        'Optimised app performance and UX in collaboration with design team, improving load time by 10% on PSL B-Alive (10K+ downloads).',
        'Oz-fit — React + BrainTree integration for secure payment flow.',
        'PSL B-Alive — React Native app (10K+ downloads) with live cricket streaming.',
      ],
      environment: ['React.js', 'React Native', 'Node.js', 'MySQL', 'Firebase', 'Firebase Cloud Functions'],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Science in Computer Science (BSCS)',
      institution: 'National University of Computer & Emerging Sciences',
      location: 'Karachi, Pakistan',
    },
  ],
};

export default resumeData;
