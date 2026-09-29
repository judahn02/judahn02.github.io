export interface ExperienceEntry {
  title: string;
  organization: string;
  period: string;
  description?: string;
}

export const education: ExperienceEntry[] = [
  {
    title: 'Ph.D. in Computer Science',
    organization: 'Tufts University',
    period: '2026 – Present',
    description: 'Distributed systems. Advised by Ankit Bhardwaj.',
  },
  {
    title: 'B.S. in Computer Science, Summa Cum Laude',
    organization: 'Minnesota State University Moorhead',
    period: 'May 2025',
  },
];

export const experience: ExperienceEntry[] = [
  {
    title: 'Co-Founder',
    organization: 'Parallel Solvit LLC',
    period: '2024 – Present',
    description: 'Consulting practice providing database-backed application deployments and technical support for local organizations, from requirements and system design through deployment.',
  },
  {
    title: 'Undergraduate Researcher',
    organization: 'Cloud Computing Lab, Minnesota State University Moorhead',
    period: '2022 – 2025',
    description: 'Serverless (FaaS) scheduling and cloud-edge runtimes with Prof. Hanku Lee. Built ComFaaS, ComFaaS-ML, mpiPython, and HPPython.',
  },
  {
    title: 'Teaching Assistant',
    organization: 'Computer Science, Minnesota State University Moorhead',
    period: '2022 – 2025',
    description: 'Assisted CS1, Data Structures, Algorithms, and Computer Networks labs, and helped develop programming labs.',
  },
  {
    title: 'Instructor, Computer Science Summer Camp',
    organization: 'Minnesota State University Moorhead',
    period: '2023 – 2025',
    description: 'Taught introductory Python to high school students in week-long camps.',
  },
  {
    title: 'President, ACM Student Chapter',
    organization: 'Minnesota State University Moorhead',
    period: 'Aug 2023 – May 2024',
    description: 'Organized technical workshops and coding competitions.',
  },
  {
    title: 'Student Advisory Board Member',
    organization: 'College of Business, Analytics, and Communication, MSUM',
    period: 'Nov 2022 – May 2025',
  },
  {
    title: 'Student Technology Committee',
    organization: 'Minnesota State University Moorhead',
    period: 'Oct 2023 – May 2025',
  },
];

export const awards: ExperienceEntry[] = [
  { title: 'Best Paper & Presentation Award', organization: 'ICICT 2024', period: '2024' },
  { title: 'Barry Goldwater Scholarship Nominee', organization: 'Minnesota State University Moorhead', period: '2022 & 2023' },
  { title: "Dean's List", organization: 'Minnesota State University Moorhead', period: 'Fall 2021 – Spring 2024' },
];
