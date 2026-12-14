export type Testimonial = {
  name: string;
  role: string;
  college: string;
  quote: string;
};

// Sample content: replace with real student stories (with permission).
export const testimonials: Testimonial[] = [
  {
    name: "Aarav Sharma",
    role: "Software Engineer, Nexora",
    college: "Greenfield University",
    quote:
      "The DSA track changed how I think about problems. The mock interviews felt so real that my actual interview was calm.",
  },
  {
    name: "Priya Nair",
    role: "Data Analyst, Datavine",
    college: "Apex Engineering College",
    quote:
      "I came in not knowing SQL. Three months later I had a portfolio project and two offers. The mentors never let me give up.",
  },
  {
    name: "Rohan Verma",
    role: "DevOps Engineer, CloudNest",
    college: "Himalaya Institute of Technology",
    quote:
      "The internship was real work with real deadlines. That experience is what got me through every technical round.",
  },
  {
    name: "Sneha Iyer",
    role: "Frontend Developer, Pixelforge",
    college: "Crestview Institute",
    quote:
      "From resume reviews to salary negotiation, the placement guidance covered everything colleges usually skip.",
  },
  {
    name: "Karan Mehta",
    role: "Associate Engineer, Stackly",
    college: "Silverline University",
    quote:
      "Their campus bootcamp got our whole batch job-ready. The trainers explain things in a way that actually sticks.",
  },
  {
    name: "Ananya Das",
    role: "Business Analyst, Brightlayer",
    college: "Meridian College of Science",
    quote:
      "My communication and GD skills improved massively. I went from avoiding the mic to leading discussions.",
  },
];