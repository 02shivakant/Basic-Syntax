export const departments = ["Training", "Placements", "Admissions", "Content", "Marketing", "Campus Relations"] as const;
export const jobTypes = ["Full-time", "Part-time", "Internship"] as const;
export const workplaces = ["On-site", "Hybrid", "Remote", "On-campus"] as const;

export type Job = {
  id: string;
  title: string;
  department: (typeof departments)[number];
  type: (typeof jobTypes)[number];
  workplace: (typeof workplaces)[number];
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

// Sample openings: replace with your real roles.
export const jobs: Job[] = [
  {
    id: "trainer-dsa",
    title: "Trainer – Data Structures & Algorithms",
    department: "Training",
    type: "Full-time",
    workplace: "On-campus",
    experience: "1–3 years",
    summary: "Teach DSA and problem solving to engineering students across partner colleges.",
    responsibilities: [
      "Deliver engaging DSA sessions on partner campuses",
      "Set assignments, contests and weekly assessments",
      "Mentor students through doubts and mock interviews",
      "Track and report batch progress",
    ],
    requirements: [
      "Strong command of DSA in C++, Java or Python",
      "Clear, confident communication",
      "Prior teaching or mentoring experience preferred",
      "Willingness to travel to partner colleges",
    ],
  },
  {
    id: "trainer-fullstack",
    title: "Full Stack Trainer",
    department: "Training",
    type: "Full-time",
    workplace: "Hybrid",
    experience: "2–4 years",
    summary: "Train students in React, Next.js and Node.js through live projects.",
    responsibilities: [
      "Deliver live and offline full-stack web development batches",
      "Design projects and review students' code",
      "Keep the curriculum aligned with industry tools",
      "Guide interns on live project work",
    ],
    requirements: [
      "Hands-on experience with React, Next.js and Node.js",
      "Comfortable explaining concepts to beginners",
      "Portfolio or GitHub with real projects",
      "Good command of Git and deployment workflows",
    ],
  },
  {
    id: "placement-coordinator",
    title: "Placement Coordinator",
    department: "Placements",
    type: "Full-time",
    workplace: "On-site",
    experience: "1–3 years",
    summary: "Connect students with hiring partners and run our placement drives end to end.",
    responsibilities: [
      "Build and maintain relationships with hiring companies",
      "Schedule drives, interviews and follow-ups",
      "Prepare students for company-specific rounds",
      "Maintain accurate placement records and reports",
    ],
    requirements: [
      "Experience in HR, recruitment or placements",
      "Excellent coordination and follow-up skills",
      "Strong written and verbal communication",
      "Comfortable working with deadlines",
    ],
  },
  {
    id: "student-counsellor",
    title: "Student Counsellor",
    department: "Admissions",
    type: "Full-time",
    workplace: "Hybrid",
    experience: "0–2 years",
    summary: "Guide students and parents toward the right course, with honesty and empathy.",
    responsibilities: [
      "Handle enquiries and conduct counselling calls",
      "Recommend the right program for each student's goals",
      "Follow up and support students through enrollment",
      "Share feedback to improve our programs",
    ],
    requirements: [
      "Excellent communication in English and Hindi",
      "Empathetic, patient and persuasive without being pushy",
      "Basic knowledge of tech careers is a plus",
      "Comfortable with CRM tools and calling",
    ],
  },
  {
    id: "content-developer",
    title: "Content Developer",
    department: "Content",
    type: "Part-time",
    workplace: "Remote",
    experience: "1–3 years",
    summary: "Create clear, practical learning material, from notes and assignments to quizzes.",
    responsibilities: [
      "Write course notes, assignments and assessments",
      "Turn complex topics into simple, visual explanations",
      "Review and update existing content",
      "Collaborate with trainers on curriculum updates",
    ],
    requirements: [
      "Strong technical foundation in programming or data",
      "Excellent written English",
      "An eye for structure and clarity",
      "Samples of technical writing or tutorials",
    ],
  },
  {
    id: "campus-relations",
    title: "Campus Relations Manager",
    department: "Campus Relations",
    type: "Full-time",
    workplace: "On-campus",
    experience: "2–5 years",
    summary: "Build partnerships with colleges and grow our on-campus training programs.",
    responsibilities: [
      "Meet principals, TPOs and department heads",
      "Pitch and close campus training partnerships",
      "Coordinate schedules, trainers and logistics",
      "Keep partner colleges happy and engaged",
    ],
    requirements: [
      "Experience in B2B or education sales",
      "Confident presenter and negotiator",
      "Willingness to travel frequently",
      "Understanding of the college ecosystem is a plus",
    ],
  },
  {
    id: "marketing-intern",
    title: "Marketing Intern",
    department: "Marketing",
    type: "Internship",
    workplace: "Remote",
    experience: "Student / fresher",
    summary: "Help us reach more students with content, social media and campaigns.",
    responsibilities: [
      "Create social media posts, reels and graphics",
      "Support campaigns and track performance",
      "Research trends and competitor content",
      "Assist with SEO and email campaigns",
    ],
    requirements: [
      "Creative, curious and a clear writer",
      "Familiarity with Instagram, LinkedIn and Canva",
      "Basic understanding of social media analytics",
      "Available 15–20 hours a week",
    ],
  },
];