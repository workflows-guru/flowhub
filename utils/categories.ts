export type Category = {
  name: string;
  icon: string;
  count: number;
  slug: string;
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
