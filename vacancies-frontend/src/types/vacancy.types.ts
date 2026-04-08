export interface Vacancy {
  id: string;
  title: string;
  department?: string;
  location?: string;
  salaryMin?: number;
  salaryMax?: number;
  status: "Draft" | "Open" | "Paused" | "Closed";
  description?: string;
  createdAt: string;
}
export const DEPARTMENTS = [
  "Engineering",
  "Design",
  "Marketing",
  "HR & Recruiting",
  "Sales",
  "Management",
];
