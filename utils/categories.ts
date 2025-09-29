import { getTools } from './tools';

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

export async function getCategories(): Promise<Category[]> {
  const tools = await getTools();
  const categories = [
    { name: "Data Pipelines", icon: "📊", slug: "data-pipelines" },
    { name: "Microservices", icon: "🔄", slug: "microservices" },
    { name: "Machine Learning", icon: "🧠", slug: "machine-learning" },
    { name: "ETL Tools", icon: "⚙️", slug: "etl-tools" },
    { name: "Kubernetes", icon: "🚢", slug: "kubernetes" },
    { name: "Low-Code", icon: "🧩", slug: "low-code" },
    { name: "Cloud Native", icon: "☁️", slug: "cloud-native" },
    { name: "Automation", icon: "🤖", slug: "automation" },
    { name: "Real-time Processing", icon: "⚡", slug: "real-time-processing" },
    { name: "CI/CD", icon: "🔧", slug: "ci-cd" },
    { name: "Batch Processing", icon: "📦", slug: "batch-processing" },
    { name: "Event-Driven", icon: "🎯", slug: "event-driven" },
  ];

  return categories.map((category) => ({
    ...category,
    count: tools.filter((tool) => tool.category === category.slug).length,
  }));
}

export async function getAllCategories(): Promise<DetailedCategory[]> {
  const tools = await getTools();
  const categories = [
    {
      name: "Data Pipelines",
      icon: "📊",
      slug: "data-pipelines",
      description: "Tools for building, managing, and monitoring data processing workflows",
      trending: true,
      popularTools: ["Airflow", "Prefect", "Dagster"],
      tags: ["ETL", "Data Processing", "Analytics"],
    },
    {
      name: "Microservices",
      icon: "🔄",
      slug: "microservices",
      description: "Orchestration platforms for microservice architectures and distributed systems",
      trending: true,
      popularTools: ["Temporal", "Zeebe", "Conductor"],
      tags: ["Distributed Systems", "Service Mesh", "API Gateway"],
    },
    {
      name: "Machine Learning",
      icon: "🧠",
      slug: "machine-learning",
      description: "ML workflow orchestration and model deployment automation tools",
      trending: true,
      popularTools: ["Kubeflow", "MLflow", "Flyte"],
      tags: ["MLOps", "Model Training", "Feature Engineering"],
    },
    {
      name: "ETL Tools",
      icon: "⚙️",
      slug: "etl-tools",
      description: "Extract, Transform, Load tools for data integration and migration",
      trending: false,
      popularTools: ["Talend", "Pentaho", "Apache NiFi"],
      tags: ["Data Integration", "Data Migration", "Batch Processing"],
    },
    {
      name: "Kubernetes",
      icon: "🚢",
      slug: "kubernetes",
      description: "Container orchestration and Kubernetes-native workflow engines",
      trending: true,
      popularTools: ["Argo Workflows", "Tekton", "Flyte"],
      tags: ["Container Orchestration", "Cloud Native", "DevOps"],
    },
    {
      name: "Low-Code",
      icon: "🧩",
      slug: "low-code",
      description: "Visual workflow builders and no-code automation platforms",
      trending: true,
      popularTools: ["n8n", "Zapier", "Microsoft Power Automate"],
      tags: ["Visual Builder", "Drag & Drop", "Business Process"],
    },
    {
      name: "Cloud Native",
      icon: "☁️",
      slug: "cloud-native",
      description: "Cloud-first workflow orchestration and serverless automation tools",
      trending: false,
      popularTools: ["AWS Step Functions", "Azure Logic Apps", "Google Cloud Workflows"],
      tags: ["Serverless", "Cloud Functions", "Event-Driven"],
    },
    {
      name: "Automation",
      icon: "🤖",
      slug: "automation",
      description: "Business process automation and robotic process automation tools",
      trending: false,
      popularTools: ["UiPath", "Automation Anywhere", "Blue Prism"],
      tags: ["RPA", "Business Process", "Task Automation"],
    },
    {
      name: "Real-time Processing",
      icon: "⚡",
      slug: "real-time-processing",
      description: "Stream processing and real-time data workflow orchestration",
      trending: true,
      popularTools: ["Apache Kafka", "Apache Storm", "Apache Flink"],
      tags: ["Stream Processing", "Event Streaming", "Real-time Analytics"],
    },
    {
      name: "CI/CD",
      icon: "🔧",
      slug: "ci-cd",
      description: "Continuous integration and deployment workflow automation",
      trending: false,
      popularTools: ["Jenkins", "GitHub Actions", "GitLab CI"],
      tags: ["DevOps", "Deployment", "Build Automation"],
    },
    {
      name: "Batch Processing",
      icon: "📦",
      slug: "batch-processing",
      description: "Large-scale batch job processing and scheduling systems",
      trending: false,
      popularTools: ["Apache Spark", "Hadoop", "Luigi"],
      tags: ["Big Data", "Job Scheduling", "Data Processing"],
    },
    {
      name: "Event-Driven",
      icon: "🎯",
      slug: "event-driven",
      description: "Event-driven architecture and reactive workflow systems",
      trending: true,
      popularTools: ["Apache Camel", "Spring Cloud Data Flow", "EventBridge"],
      tags: ["Event Sourcing", "Reactive Systems", "Message Queues"],
    },
  ];

  return categories.map((category) => ({
    ...category,
    count: tools.filter((tool) => tool.category === category.slug).length,
  }));
}