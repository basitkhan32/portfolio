export const links = {
  github: "https://github.com/basitkhan32",
  linkedin: "https://www.linkedin.com/in/basit-cloud/",
  credly: "https://www.credly.com/users/abdulbasitkhan/badges#credly",
  email: "mailto:work.basitkhan@gmail.com",
  whatsapp: "https://wa.me/923000032320",
};

export const impact = [
  { value: "17", label: "Services on AWS EKS" },
  { value: "26", label: "Services on ECS Fargate" },
  { value: "⅓", label: "Reduction in AWS spend" },
  { value: "s → ms", label: "Service latency improvement" },
];

export const experience = [
  {
    role: "Site Reliability Engineer",
    company: "X-42",
    period: "Jul 2026 – Present",
    location: "United States (Remote)",
    stack: ["AWS EKS", "ECS Fargate", "Terraform", "Argo CD", "CloudWatch"],
    highlights: [
      "Operate 17 Node.js, Next.js, and React services on EKS with gRPC, Kafka, and MongoDB Atlas over PrivateLink. Manage infrastructure with Terraform and releases with Argo CD.",
      "Run a 26-service content management platform on ECS Fargate with Terraform-managed infrastructure and private MongoDB Atlas connectivity.",
      "Built CloudWatch alerts and latency tracking with Grafana dashboards and Slack routing. Reduced service latency from seconds to milliseconds and cut AWS costs by one third.",
      "Built a serverless video pipeline with Lambda, Step Functions, EventBridge, and S3. Operate AI microservices using OpenAI and Gemini for conversational assistance, media analysis, transcription, and image generation.",
      "Automated Android and iOS builds through store submission, as well as Windows and macOS desktop builds.",
    ],
  },
  {
    role: "DevOps & Cloud Engineer",
    company: "NETS International Communications",
    period: "Jul 2023 – Jun 2026",
    location: "Islamabad, Pakistan",
    stack: ["AWS", "Google Cloud", "Azure", "Kubernetes", "GitHub Actions"],
    highlights: [
      "Architected a 12+ service MERN commerce platform on EKS with modular Terraform, Karpenter, and WAF. Built GitHub Actions pipelines with Trivy scanning, Helmfile, and automated rollback.",
      "Ran Node.js and Laravel on multi-AZ EC2 with zero-downtime SSM deployments and automated AMI patching. Operated Java/Tomcat on Elastic Beanstalk with immutable and blue-green releases.",
      "Migrated MERN and Go services to Cloud Run and operated .NET microservices on GKE with rolling, blue-green, and canary releases.",
      "Deployed six services to Azure AKS across CPU and GPU node pools. Set up distributed tracing, monitoring, and SLO-driven alerting across platforms.",
    ],
  },
  {
    role: "DevOps Engineer",
    company: "Gubloo Technologies",
    period: "Sep 2022 – Jun 2023",
    location: "Islamabad, Pakistan",
    stack: ["AWS", "Google Cloud", "GitLab CI", "Docker"],
    highlights: [
      "Supported AWS and GCP environments for internal and client applications and automated Docker builds and deployments with GitLab CI.",
      "Contributed to monitoring and alerting with Cloud Monitoring and CloudWatch, and automated recurring infrastructure tasks.",
    ],
  },
];

export const projects = [
  {
    name: "terraform-aws-blueprints",
    title: "AWS infrastructure blueprints",
    category: "Infrastructure as Code",
    description: "Reusable Terraform modules for VPC, EKS, RDS, and encrypted remote state across development, test, and production.",
    stack: ["Terraform", "AWS", "EKS", "RDS"],
  },
  {
    name: "observability-stack-k8s",
    title: "Kubernetes observability stack",
    category: "Observability",
    description: "A Kubernetes observability stack with centralized logs, metrics, and distributed traces, including trace-to-log correlation.",
    stack: ["Prometheus", "Grafana", "Loki", "Tempo", "OpenTelemetry"],
  },
  {
    name: "chaos-engineering-lab",
    title: "Chaos engineering lab",
    category: "Reliability",
    description: "Kubernetes failure experiments with an SLO-gated CI workflow that aborts on availability breaches and a playbook for running game days.",
    stack: ["Chaos Mesh", "Litmus Chaos", "GitHub Actions"],
  },
  {
    name: "internal-developer-platform",
    title: "Internal developer platform",
    category: "Platform Engineering",
    description: "A Backstage service catalog, TechDocs, and a template that scaffolds a microservice with a CI pipeline, Helm chart, and Argo CD application.",
    stack: ["Backstage", "Kubernetes", "Argo CD", "Helm"],
  },
];

export const skills = [
  { title: "Cloud & Kubernetes", tools: ["AWS EKS", "ECS Fargate", "Lambda", "Step Functions", "GCP", "Azure", "Docker", "Helm", "Karpenter", "Canary", "Blue-green"] },
  { title: "Infrastructure & Delivery", tools: ["Terraform", "Ansible", "GitHub Actions", "GitLab CI", "Jenkins", "Argo CD", "Flux CD", "Bash", "Python"] },
  { title: "Reliability & Observability", tools: ["SLOs", "Prometheus", "Grafana", "CloudWatch", "Loki", "ELK", "CloudWatch Synthetics"] },
  { title: "Security & Cost", tools: ["IAM", "WAF", "KMS", "Secrets Manager", "Trivy", "SonarQube", "SAST / SCA", "AWS Budgets", "Cost Anomaly Detection", "SOC 2", "ISO 27001"] },
  { title: "Data & Messaging", tools: ["Kafka", "gRPC", "MongoDB Atlas", "Redis", "DynamoDB", "SQS", "EventBridge"] },
  { title: "AI Infrastructure", tools: ["OpenAI API", "Gemini API", "Whisper", "Multimodal workloads", "Async job processing", "Token usage monitoring"] },
];

export const certifications = [
  { name: "Certified Kubernetes Administrator", issuer: "The Linux Foundation", code: "CKA" },
  { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", code: "SAA-C03" },
  { name: "AWS Certified AI Practitioner", issuer: "Amazon Web Services", code: "AIF-C01" },
];
