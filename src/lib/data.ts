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
    { name: "Java", level: 75 },
    { name: "C++", level: 70 },
    { name: "JavaScript", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "HTML/CSS", level: 90 },
    { name: "Kotlin", level: 60 },
  ],
  frameworks: [
    { name: "TensorFlow", level: 85 },
    { name: "PyTorch", level: 80 },
    { name: "Scikit-Learn", level: 85 },
    { name: "Flask", level: 80 },
    { name: "Matplotlib", level: 75 },
    { name: "Jetpack Compose", level: 65 },
    { name: "Material Design 3", level: 70 },
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "REST API", level: 85 },
    { name: "VS Code", level: 95 },
    { name: "PyCharm", level: 80 },
    { name: "Google Cloud", level: 70 },
  ],
  softSkills: [
    "Problem Solving",
    "Team Collaboration",
    "Communication",
    "Adaptability",
    "Critical Thinking",
    "Time Management",
  ],
};

export const projects = [
  {
    id: 1,
    title: "AI-Enhanced System Call Optimization",
    description: "An AI-driven system to monitor and analyze OS system call patterns, identifying frequent and redundant calls to reduce kernel-user mode transition overhead.",
    longDescription: "Designed an AI-driven system to monitor and analyze OS system call patterns, identifying frequent and redundant calls to reduce kernel-user mode transition overhead. Trained a Random Forest model on system call sequences to predict optimized execution paths, improving average system call latency and overall process throughput. Implemented real-time system call logging and feature extraction pipelines, enabling adaptive optimization decisions and demonstrating measurable performance gains under high process loads.",
    image: "/projects/system-call.png",
    tags: ["Python", "Machine Learning", "Random Forest", "System Optimization", "AI"],
    github: "https://github.com/anshul-197106",
    live: null,
    featured: true,
    date: "Jan 2025",
  },
  {
    id: 2,
    title: "Hospital Management System",
    description: "A full-stack hospital management web application to manage patient records, doctor schedules, appointments, and billing with role-based access control.",
    longDescription: "Developed a full-stack hospital management web application to manage patient records, doctor schedules, appointments, and billing with role-based access control. Implemented secure CRUD operations and RESTful APIs for real-time data updates, ensuring data consistency and smooth workflow across patient registration, appointment booking, and discharge modules. Designed an intuitive admin and staff dashboard using Flask templates, improving operational efficiency and reducing manual record-keeping through centralized digital management.",
    image: "/projects/hospital.png",
    tags: ["Flask", "Python", "REST API", "Full Stack", "Web Development"],
    github: "https://github.com/anshul-197106",
    live: null,
    featured: true,
    date: "Aug 2025",
  },
  {
    id: 3,
    title: "Smart Task Manager",
    description: "An intelligent task management app with AI-powered priority suggestions and deadline predictions based on user behavior patterns.",
    longDescription: "Built a smart task manager that uses machine learning to analyze user productivity patterns and suggest optimal task scheduling. Features include natural language task input, automatic categorization, and integration with calendar services.",
    image: "/projects/task-manager.png",
    tags: ["React", "Node.js", "Machine Learning", "TypeScript"],
    github: "https://github.com/anshul-197106",
    live: null,
    featured: false,
    date: "2024",
  },
  {
    id: 4,
    title: "Weather Prediction Model",
    description: "A machine learning model for accurate weather forecasting using historical data and ensemble methods.",
    longDescription: "Developed a comprehensive weather prediction system using ensemble machine learning techniques. Integrated multiple data sources and achieved high accuracy in short-term weather forecasting.",
    image: "/projects/weather.png",
    tags: ["Python", "Scikit-Learn", "Data Analysis", "API Integration"],
    github: "https://github.com/anshul-197106",
    live: null,
    featured: false,
    date: "2024",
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
    title: "Front End Development - HTML & CSS",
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
];

export const achievements = [
  {
    id: 1,
    title: "Top 5 in Web Hackathon",
    description: "Secured Top 5 position in a Web Hackathon (22-23 March 2024) organized by Lovely Professional University, competing with multiple teams.",
    icon: "🏆",
  },
  {
    id: 2,
    title: "AI/ML Application Development",
    description: "Built and worked on several real-world AI/ML and Android applications, gaining hands-on experience in problem-solving, application flow, and system design.",
    icon: "🤖",
  },
  {
    id: 3,
    title: "RC Xtreme 3.0 Workshop",
    description: "Attended the RC Xtreme 3.0 technical workshop, gaining practical exposure to modern development tools, real-world workflows, and problem-solving techniques.",
    icon: "🔧",
  },
  {
    id: 4,
    title: "Machine Learning Practitioner",
    description: "Used machine learning techniques to automate data analysis, improve system performance, and support better decision-making in practical use cases.",
    icon: "📊",
  },
];

export const education = [
  {
    id: 1,
    degree: "B.Tech in Computer Science",
    specialization: "Artificial Intelligence and Machine Learning",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    duration: "August 2023 - Present",
    grade: "CGPA: 6.9",
    icon: "🎓",
  },
  {
    id: 2,
    degree: "Higher Secondary",
    specialization: "Science Stream",
    institution: "A.B.M Sr Sec School",
    location: "Palampur, Himachal Pradesh",
    duration: "Aug 2022 - Mar 2023",
    grade: "370/500",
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
