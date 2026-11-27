export type Project = {
  slug: string; name: string; category: string; summary: string;
  description: string; features: string[]; stack: string[]; status: string;
};

export const projects: Project[] = [
  {
    slug: "aurex-technologies", name: "AUREX Technologies", category: "Corporate website",
    summary: "A premium digital presence for a modern technology consultancy.",
    description: "A concept corporate website exploring a clear service structure, confident visual hierarchy and a conversion-focused contact journey. This is a self-initiated demonstration concept.",
    features: ["Responsive multi-page experience", "Service and company information architecture", "Accessible contact journey", "Search-friendly page structure"],
    stack: ["Next.js", "TypeScript", "CSS"], status: "Concept project"
  },
  {
    slug: "veltron-commerce", name: "VELTRON Commerce", category: "E-commerce platform",
    summary: "A storefront concept with a connected product and order management experience.",
    description: "A proposed commerce application demonstrating how customer-facing shopping flows and operational tools can work together. Checkout and payment integrations would be configured for the client's chosen provider.",
    features: ["Product catalog and filtering", "Cart and checkout flow", "Customer accounts", "Order management interface"],
    stack: ["React", "FastAPI", "PostgreSQL"], status: "Planned demonstration"
  },
  {
    slug: "nexus-control", name: "NEXUS Control", category: "Admin dashboard",
    summary: "A data-rich control center for teams that need operational clarity.",
    description: "A dashboard concept focused on role-aware administration, reporting and activity visibility. The production implementation would connect to a secured API and a client's business data.",
    features: ["Role-based access design", "User management", "Analytics and reporting", "Audit and activity history"],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"], status: "Planned demonstration"
  },
  {
    slug: "appointly", name: "APPOINTLY", category: "Booking application",
    summary: "An appointment scheduling experience for service-based businesses.",
    description: "A booking platform concept with customer scheduling and an administrative view of availability. Notification and calendar integrations can be selected to fit the business workflow.",
    features: ["Customer booking flow", "Availability management", "Booking administration", "Notification integration plan"],
    stack: ["Next.js", "FastAPI", "PostgreSQL"], status: "Planned demonstration"
  }
];
