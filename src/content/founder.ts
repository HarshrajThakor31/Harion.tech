export interface Contact {
  email: string;
  linkedin: string;
  portfolio: string;
  github?: string;
}

export interface Experience {
  company: string;
  title: string;
  startDate: string; // Prefer ISO-like or human-readable month-year
  endDate: string;   // "Present" allowed
  duration: string;  // Precomputed for display
  description?: string;
}

export interface Education {
  institution: string;
  degree?: string;
  fieldOfStudy?: string;
  board?: string;
  startDate: string;
  endDate: string;
}

export interface Certification {
  name: string;
  issuer?: string;
}

export interface Profile {
  name: string;
  headline: string;
  location: string;
  summary: string[]; // Paragraph fragments
  contact: Contact;
  topSkills: string[];
  languages: Record<string, string>; // Language -> proficiency
  certifications: Certification[];
  experience: Experience[];
  education: Education[];
}

export const harshrajThakorProfile: Profile = {
  name: "Harshraj Thakor",
  headline: "BTech IT Student | Software Developer | Aspiring Full Stack Developer",
  location: "Vadodara, Gujarat, India",
  summary: [
    "Hi, I'm Harshraj Thakor, a BTech IT Engineering student at Parul University and an aspiring Software Developer with a passion for building innovative and scalable solutions.",
    "Skilled in Full Stack Web Development (HTML, CSS, JavaScript, React, Node.js) with a strong foundation in Java, Data Structures & Algorithms.",
    "I've gained hands-on experience through internships at SkillCraft Technology and Future Interns, where I worked on real-world projects, debugging, and end-to-end development.",
    "Certified Full Stack Development (Apna College), I'm eager to explore new technologies and contribute to impactful projects.",
    "Open to opportunities in Full Stack Development, Frontend Development, and Software Engineering. Let's connect!"
  ],
  contact: {
    email: "harshrajthakor31@gmail.com",
    linkedin: "https://www.linkedin.com/in/harshraj-thakor-a7b7b4271",
    portfolio: "https://thakorharshraj.netlify.app",
    github: "https://github.com/HarshrajThakor31"
  },
  topSkills: [
    "Software Development",
    "Front-End Development",
    "Back-End Web Development"
  ],
  languages: {
    Gujarati: "Native or Bilingual",
    Hindi: "Full Professional",
    English: "Professional Working"
  },
  certifications: [
    { name: "Generative AI" },
    { name: "Delta (Full Stack Web Development)" },
    { name: "Full Stack Web Development" }
  ],
  experience: [
    {
      company: "Internship Studio",
      title: "Web design and development internship",
      startDate: "March 2025",
      endDate: "September 2025",
      duration: "7 months"
    },
    {
      company: "SkillCraft Technology",
      title: "Software Developer Internship",
      startDate: "August 2025",
      endDate: "August 2025",
      duration: "1 month",
      description: "Gaining hands-on experience in coding, debugging, and project workflows through real-world software development tasks and collaboration with the team."
    },
    {
      company: "Future Interns",
      title: "Full Stack Developer internship",
      startDate: "June 2025",
      endDate: "June 2025",
      duration: "1 month"
    }
  ],
  education: [
    {
      institution: "Parul University, Vadodara",
      degree: "Bachelor of Technology - BTech",
      fieldOfStudy: "Information Technology",
      startDate: "June 2023",
      endDate: "June 2027"
    },
    {
      institution: "Vidyamangal Residential School",
      degree: "XII",
      board: "GSEB",
      startDate: "2023",
      endDate: "2023"
    }
  ]
};

export type { Profile as FounderProfile };
