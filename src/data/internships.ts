import { durationOptions, trackOptions } from "@/lib/validations";

export type TrackName = (typeof trackOptions)[number];
export type Duration = (typeof durationOptions)[number];

export type Track = {
  name: TrackName;
  mode: "Online" | "Hybrid" | "Offline";
  summary: string;
  skills: string[];
  projects: string[];
};

// Sample content: replace with your real tracks.
export const internshipTracks: Track[] = [
  {
    name: "Web Development",
    mode: "Hybrid",
    summary: "Build and ship real features with React, Next.js and APIs under mentor code reviews.",
    skills: ["React", "Next.js", "Node.js", "Git"],
    projects: ["Responsive company website", "REST API with authentication", "Full-stack capstone app"],
  },
  {
    name: "Software Engineering / DSA",
    mode: "Online",
    summary: "Sharpen problem solving and learn to write clean, production-quality code.",
    skills: ["DSA", "C++ / Java", "OOP", "Debugging"],
    projects: ["Algorithm visualiser", "Library management system", "Contest-style problem sets"],
  },
  {
    name: "Data & AI",
    mode: "Online",
    summary: "Turn raw data into insights and build your first machine learning models.",
    skills: ["Python", "SQL", "Pandas", "scikit-learn"],
    projects: ["Sales analytics dashboard", "Prediction model", "Data storytelling report"],
  },
  {
    name: "DevOps & Cloud",
    mode: "Online",
    summary: "Automate builds, ship containers and learn how real teams deploy software.",
    skills: ["Linux", "Docker", "CI/CD", "Cloud basics"],
    projects: ["CI/CD pipeline", "Dockerised web app", "Monitoring setup"],
  },
  {
    name: "Digital Marketing",
    mode: "Hybrid",
    summary: "Run real campaigns and grow audiences with content, SEO and analytics.",
    skills: ["SEO", "Content", "Social media", "Analytics"],
    projects: ["Content calendar", "SEO audit report", "Campaign performance review"],
  },
];

// Sample rules: edit to match your real program.
export const durationMeta: Record<
  Duration,
  { weeks: number; projects: number; letter: boolean; capstone: boolean; ppo: boolean }
> = {
  "1 month": { weeks: 4, projects: 1, letter: false, capstone: false, ppo: false },
  "2 months": { weeks: 8, projects: 2, letter: true, capstone: false, ppo: false },
  "3 months": { weeks: 12, projects: 3, letter: true, capstone: true, ppo: true },
  "6 months": { weeks: 24, projects: 5, letter: true, capstone: true, ppo: true },
};

export const weeklyHours = "10–12";