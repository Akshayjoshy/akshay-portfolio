import type { Job } from "@/types/portfolio";

export const jobs: Job[] = [
  {
    company: "Abdias Healthcare",
    role: "Freelance Software Developer",
    period: "Jul 2025 – Nov 2026",
    summary:
      "Built frontend features for a healthcare management platform spanning patient and operational workflows.",
    points: [
      "Created responsive dashboards and reusable interfaces for patient, employee, lead, and billing workflows.",
      "Implemented role-based access, protected routes, and permission-aware navigation.",
      "Integrated REST APIs with reusable forms and centralized validation in collaboration with the backend developer.",
    ],
    tech: ["React.js", "Tailwind CSS", "RBAC", "Protected Routes", "REST APIs"],
  },
  {
    company: "SAM Corporate",
    role: "Software Developer",
    period: "Aug 2023 – Jun 2025",
    summary:
      "Contributed to an enterprise ESG platform for sustainability data, assessments, and reporting.",
    points: [
      "Built features with React, Remix, TypeScript, and MongoDB, including materiality assessments and ESG reporting.",
      "Implemented server-side data loading, form actions, validation, and API integrations with reusable responsive UI.",
      "Collaborated with a Dubai-based Agile team through requirements, testing, and delivery.",
    ],
    tech: [
      "React",
      "Remix",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "Git",
      "Agile",
    ],
  },
];
