export type Category = {
  name: string;
  icon: string;
  count: number;
  slug: string;
};

export type DetailedCategory = {
  name: string;
  icon: string;
  count: number;
  slug: string;
  description: string;
  trending: boolean;
  popularTools: string[];
  tags: string[];
};

export function getCategories(): Category[] {
  return [
    { name: "Data Pipelines", icon: "📊", count: 3, slug: "data-pipelines" },
    { name: "Microservices", icon: "🔄", count: 1, slug: "microservices" },
    { name: "Machine Learning", icon: "🧠", count: 0, slug: "machine-learning" },
    { name: "ETL Tools", icon: "⚙️", count: 3, slug: "etl-tools" },
    { name: "Kubernetes", icon: "🚢", count: 2, slug: "kubernetes" },
    { name: "Low-Code", icon: "🧩", count: 1, slug: "low-code" },
    { name: "Cloud Native", icon: "☁️", count: 2, slug: "cloud-native" },
    { name: "AI Agents ", icon: "🤖", count: 1, slug: "agents" },
  ];
}


export function getAllCategories(): DetailedCategory[] {
  return [
    {
      name: "Data Pipelines",
      icon: "📊",
      count: 128,
      slug: "data-pipelines",
      description: "Tools for building, managing, and monitoring data processing workflows",
      trending: true,
      popularTools: ["Airflow", "Prefect", "Dagster"],
      tags: ["ETL", "Data Processing", "Analytics"],
    },
    {
      name: "Microservices",
      icon: "🔄",
      count: 95,
      slug: "microservices",
      description: "Orchestration platforms for microservice architectures and distributed systems",
      trending: true,
      popularTools: ["Temporal", "Zeebe", "Conductor"],
      tags: ["Distributed Systems", "Service Mesh", "API Gateway"],
    },
    {
      name: "Machine Learning",
      icon: "🧠",
      count: 76,
      slug: "machine-learning",
      description: "ML workflow orchestration and model deployment automation tools",
      trending: true,
      popularTools: ["Kubeflow", "MLflow", "Flyte"],
      tags: ["MLOps", "Model Training", "Feature Engineering"],
    },
    {
      name: "ETL Tools",
      icon: "⚙️",
      count: 112,
      slug: "etl-tools",
      description: "Extract, Transform, Load tools for data integration and migration",
      trending: false,
      popularTools: ["Talend", "Pentaho", "Apache NiFi"],
      tags: ["Data Integration", "Data Migration", "Batch Processing"],
    },
    {
      name: "Kubernetes",
      icon: "🚢",
      count: 84,
      slug: "kubernetes",
      description: "Container orchestration and Kubernetes-native workflow engines",
      trending: true,
      popularTools: ["Argo Workflows", "Tekton", "Flyte"],
      tags: ["Container Orchestration", "Cloud Native", "DevOps"],
    },
    {
      name: "Low-Code",
      icon: "🧩",
      count: 63,
      slug: "low-code",
      description: "Visual workflow builders and no-code automation platforms",
      trending: true,
      popularTools: ["n8n", "Zapier", "Microsoft Power Automate"],
      tags: ["Visual Builder", "Drag & Drop", "Business Process"],
    },
    {
      name: "Cloud Native",
      icon: "☁️",
      count: 91,
      slug: "cloud-native",
      description: "Cloud-first workflow orchestration and serverless automation tools",
      trending: false,
      popularTools: ["AWS Step Functions", "Azure Logic Apps", "Google Cloud Workflows"],
      tags: ["Serverless", "Cloud Functions", "Event-Driven"],
    },
    {
      name: "Automation",
      icon: "🤖",
      count: 147,
      slug: "automation",
      description: "Business process automation and robotic process automation tools",
      trending: false,
      popularTools: ["UiPath", "Automation Anywhere", "Blue Prism"],
      tags: ["RPA", "Business Process", "Task Automation"],
    },
    {
      name: "Real-time Processing",
      icon: "⚡",
      count: 52,
      slug: "real-time-processing",
      description: "Stream processing and real-time data workflow orchestration",
      trending: true,
      popularTools: ["Apache Kafka", "Apache Storm", "Apache Flink"],
      tags: ["Stream Processing", "Event Streaming", "Real-time Analytics"],
    },
    {
      name: "CI/CD",
      icon: "🔧",
      count: 89,
      slug: "ci-cd",
      description: "Continuous integration and deployment workflow automation",
      trending: false,
      popularTools: ["Jenkins", "GitHub Actions", "GitLab CI"],
      tags: ["DevOps", "Deployment", "Build Automation"],
    },
    {
      name: "Batch Processing",
      icon: "📦",
      count: 67,
      slug: "batch-processing",
      description: "Large-scale batch job processing and scheduling systems",
      trending: false,
      popularTools: ["Apache Spark", "Hadoop", "Luigi"],
      tags: ["Big Data", "Job Scheduling", "Data Processing"],
    },
    {
      name: "Event-Driven",
      icon: "🎯",
      count: 43,
      slug: "event-driven",
      description: "Event-driven architecture and reactive workflow systems",
      trending: true,
      popularTools: ["Apache Camel", "Spring Cloud Data Flow", "EventBridge"],
      tags: ["Event Sourcing", "Reactive Systems", "Message Queues"],
    },
  ];
}