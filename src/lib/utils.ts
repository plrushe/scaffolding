import type { Job } from "@/types";
export function formatSalary(job: Job) { if (!job.salaryMin && !job.salaryMax) return "Salary on application"; const currency = job.currency ?? "USD"; return `${currency} ${job.salaryMin?.toLocaleString() ?? ""}${job.salaryMax ? `–${job.salaryMax.toLocaleString()}` : ""}`; }
export function titleCase(value: string) { return value.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()); }
