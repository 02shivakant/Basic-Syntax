export type Story = {
  name: string;
  role: string;
  company: string;
  college: string;
  pkg: string;
  before: string;
  quote: string;
};

export type RecentPlacement = { name: string; role: string; company: string; when: string };

// Sample content: replace with real, consented student stories.
export const stories: Story[] = [
  {
    name: "Aarav Sharma",
    role: "Software Engineer",
    company: "Nexora",
    college: "Greenfield University",
    pkg: "[X LPA]",
    before: "Struggled with DSA basics",
    quote: "The mock interviews felt so real that my actual interview was calm.",
  },
  {
    name: "Priya Nair",
    role: "Data Analyst",
    company: "Datavine",
    college: "Apex Engineering College",
    pkg: "[X LPA]",
    before: "Had never written a SQL query",
    quote: "Three months, one portfolio project, two offers. The mentors never let me quit.",
  },
  {
    name: "Rohan Verma",
    role: "DevOps Engineer",
    company: "CloudNest",
    college: "Himalaya Institute of Technology",
    pkg: "[X LPA]",
    before: "No hands-on project experience",
    quote: "The internship was real work with real deadlines. It carried me through every round.",
  },
  {
    name: "Sneha Iyer",
    role: "Frontend Developer",
    company: "Pixelforge",
    college: "Crestview Institute",
    pkg: "[X LPA]",
    before: "Rejected in three resume screenings",
    quote: "My resume rewrite alone changed my shortlist rate. Then the interview prep did the rest.",
  },
  {
    name: "Karan Mehta",
    role: "Associate Engineer",
    company: "Stackly",
    college: "Silverline University",
    pkg: "[X LPA]",
    before: "Froze in group discussions",
    quote: "I went from avoiding GDs to leading them. That confidence showed up in every round.",
  },
];

export const recentPlacements: RecentPlacement[] = [
  { name: "Ishita R.", role: "Software Engineer", company: "Nexora", when: "Today" },
  { name: "Mohit K.", role: "QA Engineer", company: "Quantix", when: "Today" },
  { name: "Neha S.", role: "Data Analyst", company: "Datavine", when: "Yesterday" },
  { name: "Arjun P.", role: "Backend Developer", company: "Bytewave", when: "Yesterday" },
  { name: "Divya M.", role: "Frontend Developer", company: "Pixelforge", when: "2 days ago" },
  { name: "Sahil T.", role: "DevOps Engineer", company: "CloudNest", when: "3 days ago" },
  { name: "Tanvi B.", role: "Business Analyst", company: "Brightlayer", when: "3 days ago" },
  { name: "Vikram J.", role: "Associate Engineer", company: "Stackly", when: "4 days ago" },
  { name: "Pooja L.", role: "Support Engineer", company: "Infranova", when: "5 days ago" },
  { name: "Rahul D.", role: "Full Stack Developer", company: "Codecraft", when: "6 days ago" },
];

export const readinessItems = [
  "My resume is one page and ATS-friendly",
  "My LinkedIn and GitHub profiles are updated",
  "I have 2+ projects I can explain in depth",
  "I can solve easy and medium DSA problems",
  "I've attempted at least 5 full aptitude mock tests",
  "I can introduce myself clearly in under a minute",
  "I've taken part in a mock group discussion",
  "I've done a mock technical interview",
  "I can answer common HR and behavioural questions",
  "I know the companies and roles I'm targeting",
];