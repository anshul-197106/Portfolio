// Portfolio Data for Anshul Bhuria

export const personalInfo = {
  name: "Anshul Bhuria",
  title: "AI/ML Developer & Full Stack Engineer",
  email: "anshulbhuria2006@gmail.com",
  phone: "+91-8628840708",
  location: "Phagwara, Punjab, India",
  linkedin: "https://www.linkedin.com/in/anshul-bhuria/",
  github: "https://github.com/anshul-197106",
  bio: "Passionate B.Tech student specializing in Artificial Intelligence and Machine Learning at Lovely Professional University. I build intelligent systems and full-stack applications that solve real-world problems. With experience in AI-driven optimization, healthcare management systems, and competitive hackathons, I bring both technical expertise and creative problem-solving to every project.",
  resumeUrl: "/resume.pdf",
  avatar: "/avatar.jpg",
};

export const skills = {
  languages: [
    { name: "Python", level: 90 },
    { name: "C++", level: 75 },
    { name: "Kotlin", level: 65 },
    { name: "HTML/CSS", level: 90 },
    { name: "SQL", level: 80 },
  ],
  frameworks: [
    { name: "Scikit-Learn", level: 85 },
    { name: "PyTorch", level: 80 },
    { name: "TensorFlow", level: 85 },
    { name: "Flask", level: 80 },
    { name: "Django", level: 70 },
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "VS Code", level: 95 },
    { name: "Google Cloud Platform", level: 70 },
    { name: "RESTful APIs", level: 85 },
    { name: "SQL & NoSQL Databases", level: 75 },
  ],
  softSkills: [
    "Team Collaboration",
    "Problem-Solving",
    "Adaptability",
    "Communication",
    "Project Management",
  ],
};

export const projects = [
  {
    id: 1,
    title: "AI-Enhanced System Call Optimization",
    description: "An AI-driven system to monitor and analyze OS system call patterns, identifying redundant calls and improving kernel-level efficiency.",
    longDescription: "Designed an AI-driven system to monitor and analyze operating system call patterns, identifying redundant calls and improving kernel-level efficiency. Trained a Random Forest model on system call sequences to predict optimized execution paths, improving average system call latency and overall process throughput. Implemented real-time system call logging and feature extraction pipelines, enabling adaptive optimization decisions and demonstrating measurable performance gains under high process loads.",
    image: "/projects/system-call.png",
    tags: ["Python", "Machine Learning", "Random Forest", "System Optimization", "AI"],
    github: "https://github.com/anshul-197106",
    live: null,
    featured: true,
    date: "Oct 2025",
  },
  {
    id: 2,
    title: "Hospital Management System",
    description: "A full-stack hospital management web application to manage patient records, doctor schedules, appointments, and billing with role-based access control.",
    longDescription: "Developed a full-stack hospital management web application to manage patient records, doctor schedules, appointments, and billing with role-based access control. Implemented secure CRUD operations and REST APIs for real-time data updates, ensuring data consistency and smooth workflow across patient registration, appointment booking, and discharge modules. Designed an intuitive admin and staff dashboard using Flask templates, improving operational efficiency and reducing manual record-keeping through centralized digital management.",
    image: "/projects/hospital.png",
    tags: ["Flask", "Python", "REST API", "Full Stack", "Web Development"],
    github: "https://github.com/anshul-197106",
    live: null,
    featured: true,
    date: "May 2025",
  },
  {
    id: 3,
    title: "PlayMorph AI",
    description: "An adaptive AI-driven game where the enemy evolves based on player behavior using real-time learning techniques.",
    longDescription: "Developed an adaptive AI-driven game where the enemy evolves based on player behavior using real-time learning techniques. The game features intelligent NPCs that analyze player strategies and dynamically adjust their difficulty, attack patterns, and behavior to provide a uniquely challenging experience every playthrough. Built with reinforcement learning concepts to create enemies that learn and adapt in real-time.",
    image: "/projects/playmorph.png",
    tags: ["Python", "AI", "Reinforcement Learning", "Game Dev", "Real-Time ML"],
    github: "https://github.com/anshul-197106",
    live: null,
    featured: true,
    date: "Ongoing",
  },
];

export const certifications = [
  {
    id: 1,
    title: "Python for Data Science",
    issuer: "Board",
    date: "Feb 2024",
    icon: "🐍",
  },
  {
    id: 2,
    title: "Front End Development - HTML",
    issuer: "Great Learning",
    date: "Apr 2024",
    icon: "🌐",
  },
  {
    id: 3,
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Google",
    date: "Sep 2024",
    icon: "🔗",
  },
  {
    id: 4,
    title: "Python Development",
    issuer: "Cipher Schools",
    date: "Jul 2025",
    icon: "💻",
  },
  {
    id: 5,
    title: "Data Structures and Algorithm",
    issuer: "iamneo Platform (LPU)",
    date: "2025",
    icon: "🧮",
  },
];

export const achievements = [
  {
    id: 1,
    title: "AI/ML End-to-End Pipelines",
    description: "Designed and deployed AI/ML applications using supervised learning techniques, implementing end-to-end pipelines including data preprocessing, feature engineering, model training, and evaluation for real-world problem-solving.",
    icon: "🤖",
  },
  {
    id: 2,
    title: "ML-Driven Optimization",
    description: "Applied classification and regression algorithms to automate data analysis, improve prediction accuracy, and optimize system performance through model tuning and validation strategies.",
    icon: "📊",
  },
  {
    id: 3,
    title: "Top 5 in Web Hackathon",
    description: "Secured Top 5 position in a Web Hackathon (22-23 March 2024) organized by Lovely Professional University by developing an innovative, scalable web-based solution under competitive time constraints.",
    icon: "🏆",
  },
  {
    id: 4,
    title: "RC Xtreme 3.0 Workshop",
    description: "Gained practical exposure to modern development tools and collaborative workflows through the RC Xtreme 3.0 Technical Workshop, enhancing problem-solving, system design, and real-world implementation skills.",
    icon: "🔧",
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology",
    specialization: "Computer Science and Engineering",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    duration: "Since August 2023",
    grade: "CGPA: 7.1",
    icon: "🎓",
  },
  {
    id: 2,
    degree: "Higher Secondary",
    specialization: "Science Stream",
    institution: "A.B.M Sr Sec School",
    location: "Palampur, Himachal Pradesh",
    duration: "Aug 2022 - Mar 2023",
    grade: "76%",
    icon: "📚",
  },
];

export const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
