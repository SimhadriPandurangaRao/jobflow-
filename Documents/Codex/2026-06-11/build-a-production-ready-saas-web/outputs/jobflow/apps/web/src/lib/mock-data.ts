export const metrics = [
  { label: "Matched jobs", value: "248", delta: "+32 this week" },
  { label: "Applications", value: "41", delta: "9 active interviews" },
  { label: "Avg. match score", value: "86%", delta: "+7% after optimization" },
  { label: "AI requests", value: "12/20", delta: "Free plan usage" },
];

export const jobs = [
  {
    id: "senior-full-stack-engineer",
    title: "Senior Full-Stack Engineer",
    company: "Northstar Labs",
    source: "Greenhouse",
    location: "Remote - US / India",
    workMode: "Remote",
    salary: "$130k - $190k",
    posted: "Today",
    matchScore: 92,
    skills: ["React", "Node.js", "PostgreSQL", "System Design"],
    summary: "Own AI workflow surfaces across a high-scale TypeScript stack with measurable product impact.",
  },
  {
    id: "product-data-analyst",
    title: "Product Data Analyst",
    company: "OrbitWorks",
    source: "Lever",
    location: "Bengaluru, India",
    workMode: "Hybrid",
    salary: "₹28L - ₹42L",
    posted: "2 days ago",
    matchScore: 84,
    skills: ["SQL", "Python", "Product Analytics", "Experimentation"],
    summary: "Partner with product teams to model funnels, define metrics, and improve activation loops.",
  },
  {
    id: "ai-platform-engineer",
    title: "AI Platform Engineer",
    company: "Meridian Health",
    source: "Ashby",
    location: "New York, NY",
    workMode: "On-site",
    salary: "$150k - $210k",
    posted: "4 days ago",
    matchScore: 79,
    skills: ["LLM Ops", "Python", "Kubernetes", "Security"],
    summary: "Build compliant AI services for clinical operations with a security-first platform team.",
  },
  {
    id: "frontend-architect",
    title: "Frontend Architect",
    company: "CloudKite",
    source: "LinkedIn",
    location: "Remote",
    workMode: "Remote",
    salary: "$145k - $205k",
    posted: "1 week ago",
    matchScore: 88,
    skills: ["Next.js", "Design Systems", "Performance", "Accessibility"],
    summary: "Lead interface architecture for a multi-product SaaS suite used by global operations teams.",
  },
];

export const pipeline = [
  { stage: "Saved", count: 18, color: "bg-slate-400" },
  { stage: "Applied", count: 11, color: "bg-teal-500" },
  { stage: "Screening", count: 5, color: "bg-cyan-500" },
  { stage: "Interview", count: 4, color: "bg-amber-500" },
  { stage: "Final Round", count: 2, color: "bg-fuchsia-500" },
  { stage: "Offer", count: 1, color: "bg-emerald-500" },
  { stage: "Rejected", count: 7, color: "bg-rose-500" },
];

export const notifications = [
  "Follow up with OrbitWorks by Friday",
  "3 new jobs above 90% match",
  "Resume ATS score improved by 14 points",
];

export const interviewQuestions = [
  "Design a job ingestion pipeline that deduplicates multiple boards.",
  "Tell me about a time you improved a slow user workflow.",
  "How would you measure quality for semantic job matching?",
];

export const adminRows = [
  { label: "Total users", value: "128,440", trend: "+6.8%" },
  { label: "Premium MRR", value: "$418,320", trend: "+11.2%" },
  { label: "AI cost / user", value: "$0.41", trend: "-3.4%" },
  { label: "Ingestion uptime", value: "99.96%", trend: "stable" },
];
