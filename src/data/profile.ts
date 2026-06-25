const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const profile = {
  name: "Rajat Porwal",
  title: "SRE · DevOps · Platform Engineering",
  tagline:
    "Building resilient cloud-native platforms with Kubernetes, GitOps, and automation.",
  location: "Bengaluru, India",
  email: "rajatporwal5@gmail.com",
  phone: "+91 8800173343",
  linkedin: "https://linkedin.com/in/rporwal5/",
  medium: "https://medium.com/@rajatporwal5",
  avatarImage: `${basePath}/images/rajat-porwal.jpg`,
  resumePath: `${basePath}/resume/RajatP_Devops.pdf`, // light theme (public download)
  summary:
    "10+ years experienced DevOps and Site Reliability Engineer proficient in containerization, Kubernetes, AWS cloud, monitoring, and infrastructure provisioning. CNCF speaker at KubeCon, with deep expertise in multi-cluster GitOps, progressive delivery, cloud cost optimization, and AI-augmented platform engineering. Passionate about driving automation, improving system reliability, and sharing knowledge through talks and technical writing.",
};

export const skillGroups = [
  {
    category: "Platform & Cloud",
    skills: ["Linux", "AWS", "Kubernetes", "Docker", "Mac & Windows"],
  },
  {
    category: "GitOps & CI/CD",
    skills: ["ArgoCD", "FluxCD", "Spinnaker", "Jenkins", "GitHub Actions", "GitLab CI"],
  },
  {
    category: "Infrastructure as Code",
    skills: ["Terraform", "Crossplane", "OpenTofu", "Ansible", "Helm", "Kustomize"],
  },
  {
    category: "Observability & Security",
    skills: ["Datadog", "Splunk", "Prometheus", "Kibana", "Prisma", "Falco", "Snyk"],
  },
  {
    category: "Platform Engineering",
    skills: ["Istio", "Karpenter", "Keda", "Kyverno", "OPA", "Kubefed", "Kargo", "Velero"],
  },
  {
    category: "Scripting & SCM",
    skills: ["Python", "Bash", "GitHub", "GitLab", "SVN"],
  },
  {
    category: "AI & Platform Automation",
    skills: ["Cursor", "GitHub Copilot", "LLM Integration", "Agentic AI", "AI-Assisted CI/CD"],
  },
];

export const experiences = [
  {
    company: "Cloudera",
    role: "Staff Site Reliability Engineer",
    period: "Jul 2024 — Present",
    location: "Bengaluru, India",
    current: true,
    highlights: [
      "Own reliability and operational excellence for Cloudera's hybrid cloud-native compute platform, maintaining 99.9%+ availability for secure data management and analytics workloads at scale.",
      "Manage and optimize internal Kubernetes clusters and cloud infrastructure, automating 80%+ of provisioning, upgrades, and day-2 operations through GitOps and IaC.",
      "Integrate LLM and agentic AI workflows into CI/CD pipelines — intelligent validation, automated remediation, and AI-assisted release automation — reducing pipeline validation time by 35%.",
      "Leverage AI-powered developer tools including Cursor and GitHub Copilot to accelerate IaC, pipeline development, and SRE runbooks while maintaining code quality, security, and review standards.",
      "Build Infrastructure as Code workflows with Crossplane and GitHub Actions (GHA), enabling declarative cloud resource provisioning and automated CI/CD pipelines for platform and infrastructure delivery.",
      "Deliver automated self-serve service deployment for developers, reducing manual platform intervention and increasing deployment productivity by 5x through standardized templates, guardrails, and GitOps workflows.",
      "Implement ArgoCD notifications and observability integrations for real-time deployment visibility, sync status alerts, and GitOps-driven release tracking across environments.",
      "Design and operationalize an automated CVE remediation framework, reducing critical vulnerability remediation time by 60% across the software supply chain.",
      "Partner with platform and product teams to improve service resiliency, incident response, and SLO-driven observability across distributed systems.",
      "Contribute to cloud cost management through right-sizing, autoscaling policies, and resource optimization on Kubernetes.",
    ],
    environment:
      "Kubernetes, AWS, Crossplane, GitHub Actions, ArgoCD, Python, GitOps, Terraform, CI/CD, Self-Serve Deployment, Cursor, GitHub Copilot, LLM, Agentic AI, CVE Remediation, Observability, Cloud Cost Optimization",
  },
  {
    company: "Expedia Group",
    role: "SDE III — Cloud & DevOps",
    period: "Sep 2021 — Aug 2024",
    location: "Gurgaon, India",
    current: false,
    highlights: [
      "Led provisioning and optimization of 50+ Kubernetes clusters across dev, staging, and production environments, ensuring scalability, reliability, and performance.",
      "Pioneered multi-cluster deployment strategies using ArgoCD, Helm, and Kustomize for consistent rollouts across diverse K8s environments.",
      "Designed progressive deployment strategies including canary, blue-green, and A/B testing for safe feature rollouts with minimal user impact.",
      "Reduced overall infrastructure cost by 40% using Kubecost and Karpenter in Kubernetes-based environments.",
      "Achieved 40% decrease in CI/CD pipeline execution times through build optimization, parallelization, and caching strategies.",
      "Engineered AWS infrastructure provisioning, reducing costs via efficient resource allocation and reserved instance management.",
      "Implemented disaster recovery with Velero and end-to-end observability (logging, monitoring, tracing) for proactive issue detection and resolution.",
    ],
    environment:
      "AWS, Kubernetes, Docker, FluxCD, ArgoCD, Jenkins, Spinnaker, GitHub Actions, Helm, Terraform, Crossplane, Datadog, Splunk, Kubefed, Istio, Karpenter, Keda, Vault, Velero, Prisma Cloud, Kubecost",
  },
  {
    company: "Ericsson India Global Services",
    role: "Senior DevOps Engineer",
    period: "May 2020 — Sep 2021",
    location: "Gurgaon, India",
    current: false,
    highlights: [
      "Created Kubernetes clusters using Kubeadm on-premises and EKS on AWS, managing pods, deployments, services, ingress, and health checks.",
      "Built and deployed Docker containers with deep knowledge of networking drivers and container lifecycle management.",
      "Automated configuration management with Ansible for application deployment, updates, and repetitive operational tasks, reducing manual deployment time by 50%.",
      "Provisioned and maintained AWS infrastructure including VPC, EC2, ASG, RDS, S3, EBS, Route53, ELB, IAM, and EKS.",
      "Built Jenkins CI/CD pipelines for 10+ applications, reducing release lead time from 2 days to 4 hours.",
    ],
    environment:
      "Docker, Kubernetes, Helm, Git, Ansible, OpenStack, Jenkins, Prometheus, Kibana, ESXi, AWS, Terraform",
  },
  {
    company: "Tata Consultancy Services",
    role: "DevOps Engineer",
    period: "Mar 2016 — Apr 2020",
    location: "Gurgaon, India",
    current: false,
    highlights: [
      "Built enterprise-grade Jenkins CI/CD pipelines (master-slave architecture), automating 40+ application builds and releases and reducing manual deployment effort by 70%.",
      "Containerized Java applications with Docker, managing images and application lifecycle.",
      "Integrated SonarQube in Jenkins pipelines for automated code quality checks during builds.",
      "Configured Nexus Artifactory for centralized artifact and Docker image repository management.",
      "Managed build and release baselines, code merges, and branching in Subversion and Git.",
      "Implemented monitoring with Zabbix and Prometheus; automated tasks with Bash scripting and CRON jobs.",
    ],
    environment:
      "Jenkins, Ansible, Docker, WebLogic, Maven, ANT, Linux, SonarQube, Nexus, Git, SVN, Zabbix",
  },
];

/** Career milestones — oldest to newest, shown as a DevOps-style rollout timeline */
export const careerRollout = [
  {
    version: "v1.0",
    year: "2016",
    company: "TCS",
    role: "DevOps Engineer",
  },
  {
    version: "v2.0",
    year: "2020",
    company: "Ericsson",
    role: "Senior DevOps Engineer",
  },
  {
    version: "v3.0",
    year: "2021",
    company: "Expedia",
    role: "SDE III · Cloud & DevOps",
  },
  {
    version: "v4.0",
    year: "2024",
    company: "Cloudera",
    role: "SRE · Cloud Platform & AI-Augmented Ops",
    current: true,
  },
];

export const talks = [
  {
    title: "Multi-tenancy with ArgoCD",
    event: "KubeCon Europe '24",
    org: "CNCF",
    year: "2024",
  },
  {
    title: "Navigating Cloud Scaling and Service Mesh Bottlenecks",
    event: "DevOpsDays Bengaluru '23",
    org: "DevOpsDays",
    year: "2023",
  },
];

export const blogs = [
  {
    title: "Navigating Kubernetes Multi-Tenancy: Best Practices and Considerations",
    excerpt:
      "Exploring patterns and trade-offs for running multiple teams safely on shared Kubernetes clusters.",
    url: "https://rporwal.hashnode.dev/navigating-kubernetes-multi-tenancy-best-practices-and-considerations",
    date: "2024",
    external: true,
    platform: "hashnode",
  },
  {
    title: "Network Policies with Calico for Kubernetes Networking",
    excerpt:
      "Kubernetes network policies for pod isolation — a practical guide to securing east-west traffic.",
    url: "https://medium.com/expedia-group-tech/network-policies-with-calico-for-kubernetes-networking-875c0ebbcfb3",
    date: "Nov 2022",
    external: true,
    platform: "medium",
  },
  {
    title: "Karmada: Multi-Cloud, Multi-Cluster Kubernetes Orchestration — Part 1",
    excerpt:
      "Introduction to managing multi-cloud, multi-cluster Kubernetes environments with Karmada.",
    url: "https://medium.com/expedia-group-tech/karmada-a-multi-cloud-multi-cluster-kubernetes-orchestration-part-1-c53f13c263e5",
    date: "Jun 2023",
    external: true,
    platform: "medium",
  },
  {
    title: "Karmada: Multi-Cloud, Multi-Cluster Kubernetes Orchestration — Part 2",
    excerpt:
      "Deep dive into federated scheduling, propagation policies, and operational workflows with Karmada.",
    url: "https://medium.com/expedia-group-tech/karmada-a-multi-cloud-multi-cluster-kubernetes-orchestration-part-2-1a55f9c22cf5",
    date: "Jun 2023",
    external: true,
    platform: "medium",
  },
];

export const certifications = [
  {
    name: "Microsoft Certified: Azure Fundamentals AZ-900",
    issuer: "Microsoft",
    date: "Apr 2021",
    url: "https://credly.com/badges/e8108c21-a31e-4746-997a-349c1071edc3",
  },
  {
    name: "DevOps Certification Training",
    issuer: "Edureka",
    date: "Oct 2019",
  },
  {
    name: "Git & GitHub Professional",
    issuer: "Edureka",
    date: "Oct 2019",
  },
];

export const education = [
  {
    degree: "B.Tech — Mechanical Engineering",
    institution: "Raj Kumar Goel Institute of Technology",
    period: "2011 — 2015",
    score: "75.6%",
  },
  {
    degree: "XII — State Board",
    institution: "SVM Inter College",
    period: "2011",
    score: "89.4%",
  },
  {
    degree: "X — State Board",
    period: "2009",
    score: "78.2%",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#talks", label: "Talks" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];
