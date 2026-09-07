export const profile = {
  name: "Sasan Dilantha",
  shortName: "Sasan",
  role: "Software Engineer · AI/ML Engineer",
  location: "Sri Lanka",
  email: "sasandilantha@gmail.com",
  summary:
    "Computer Science graduate building production software where AI, data, cloud infrastructure, and connected devices meet.",
  extendedSummary:
    "I turn complex workflows into dependable products: agentic AI systems, high-throughput APIs, real-time data pipelines, and interfaces that make the underlying intelligence useful.",
  education: {
    degree: "BSc (Hons) Computer Science & Technology",
    university: "Uva Wellassa University of Sri Lanka",
    period: "2021 — 2025",
    result: "Second Class Honours (Upper Division)",
    gpa: "3.47 / 4.00",
  },
  diploma: {
    degree: "Diploma in Information Technology",
    university: "Wayamba University of Sri Lanka",
    period: "2019 — 2020",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/sasan-dilantha/",
    github: "https://github.com/SasanDilantha",
    githubLearning: "https://github.com/SasanDilanthaSTD",
    email: "mailto:sasandilantha@gmail.com",
    cv: "/Sasan_Dilantha_CV.pdf",
  },
};

export const stats = [
  { value: "3.47", label: "Degree GPA" },
  { value: "2025", label: "BSc completed" },
  { value: "Top 10", label: "Innovate with Ballerina" },
  { value: "58", label: "Public repos across profiles" },
];

export const experience = [
  {
    company: "Cogent Solutions™",
    role: "Full Stack Software Engineer",
    period: "Apr 2025 — Present",
    location: "Colombo, Sri Lanka",
    summary:
      "Building production-grade full-stack platforms, intelligent automation, and the cloud infrastructure that keeps them reliable.",
    highlights: [
      "Architected REST APIs and microservices with FastAPI and PHP, backed by PostgreSQL and MySQL.",
      "Integrated multi-agent workflows, RAG pipelines, vector retrieval, n8n, and Make into operational products.",
      "Containerized services with Docker and delivered them on AWS ECS, RDS, ALB, and Linux infrastructure with CI/CD and observability.",
      "Improved backend processing efficiency by more than 35% while reducing repetitive operational work.",
    ],
  },
  {
    company: "Independent clients",
    role: "Freelance Software Engineer",
    period: "2022 — Mar 2025",
    location: "Remote",
    summary:
      "Designed custom web applications, API integrations, and automation for real client workflows.",
    highlights: [
      "Built web systems with Python, PHP, JavaScript, and SQL.",
      "Created deployment and server automation that reduced client setup time by roughly 50%.",
    ],
  },
];

export const projects = [
  {
    id: "agent-platform",
    index: "01",
    title: "AI Lead Engagement Platform",
    type: "Production · Agentic AI",
    description:
      "A full-stack automation platform that coordinates AI agents, business tools, live data, and human review through a single operational interface.",
    stack: ["Next.js", "FastAPI", "LangGraph", "PostgreSQL", "Redis", "AWS"],
    link: null,
  },
  {
    id: "sugarcane",
    index: "02",
    title: "UAV Sugarcane Intelligence",
    type: "Research · Applied ML",
    description:
      "An end-to-end multispectral workflow for mapping sugarcane growth stages from drone imagery, from photogrammetry and vegetation indices to model inference and geospatial output.",
    stack: ["Python", "TensorFlow", "Scikit-learn", "OpenDroneMap", "GDAL", "QGIS"],
    link: "https://github.com/SasanDilanthaSTD/Research_Prepare",
  },
  {
    id: "voltsync",
    index: "03",
    title: "VoltSync",
    type: "Top 10 · Innovate with Ballerina",
    description:
      "An electricity demand system using LSTM and gradient boosting models to forecast shortages, distribute power, and adapt to real-time plant availability.",
    stack: ["React", "Ballerina", "Flask", "LSTM", "MySQL"],
    link: "https://github.com/SasanDilantha/iwb175-bytehitters",
  },
  {
    id: "poultry",
    index: "04",
    title: "Poultry Farm System",
    type: "AIoT · Event-driven systems",
    description:
      "A farm operations platform that streams temperature, humidity, and ammonia telemetry from ESP32 sensors into Spring Boot services and a mobile control surface.",
    stack: ["ESP32", "Apache Kafka", "Spring Boot", "Flask", "MongoDB", "React Native"],
    link: "https://github.com/SasanDilantha/Project_II_CST20_16_Backend",
    secondaryLink: "https://github.com/SasanDilantha/Project_II_CST20_16_Frontend",
  },
  {
    id: "warehouse",
    index: "05",
    title: "Autonomous Warehouse",
    type: "Robotics · Simulation",
    description:
      "A semi-centralized warehouse simulation where KUKA YouBots coordinate routes, odometry, and real-time tasks over an MQTT telemetry network.",
    stack: ["C++", "Webots", "ROS", "MQTT", "Computer Vision"],
    link: "https://github.com/Sanjana-Attanayake/warehouse_management",
    secondaryLink: "https://www.youtube.com/watch?v=DVtVQ9kTs1o",
  },
  {
    id: "voice-assistant",
    index: "06",
    title: "AI Voice Assistant",
    type: "Mobile · Conversational AI",
    description:
      "A real-time conversational mobile experience with structured prompting and multi-turn LLM workflows inside a React Native application.",
    stack: ["React Native", "Expo", "TypeScript", "OpenAI API"],
    link: "https://github.com/SasanDilantha/AI-Voice-Assistant-Mobile-App",
  },
];

export const skillGroups = [
  {
    title: "AI systems",
    description: "From experiments to observable, production-facing intelligence.",
    items: ["Agentic AI", "LangGraph", "LangChain", "RAG", "PyTorch", "TensorFlow", "Scikit-learn", "OpenCV"],
  },
  {
    title: "Product engineering",
    description: "Interfaces, APIs, and services shaped around real user workflows.",
    items: ["Next.js", "React", "React Native", "TypeScript", "Python", "FastAPI", "Java", "Spring Boot"],
  },
  {
    title: "Data & infrastructure",
    description: "Streaming, storage, deployment, and the telemetry needed to trust it.",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Apache Kafka", "Docker", "Kubernetes", "AWS"],
  },
  {
    title: "Edge & robotics",
    description: "Software that leaves the browser and meets the physical world.",
    items: ["C/C++", "ESP32", "MQTT", "ROS", "Webots", "UAV imagery", "GDAL", "QGIS"],
  },
];

export const recognition = [
  "Top 10 — Innovate with Ballerina 2024",
  "IEEE Xtreme — 2021, 2022, 2023",
  "Google Hash Code — 2022",
];

export const leadership = [
  "Club Lead, FOSS Community UWU — Jun 2024 to Jun 2025",
  "Chairperson, IEEE Industry Applications Society — Jan 2024 to Apr 2025",
  "University SLUG Cricket Team — 2023/24",
  "Program Team, IEEE Young Professionals LET’s Talk — 2023 to 2024",
];

export type StoryDestination = "about" | "experience" | "projects" | "skills" | "contact" | "cv";

export const destinations: Array<{
  id: StoryDestination;
  label: string;
  command: string;
  description: string;
}> = [
  { id: "about", label: "Origin", command: "travel about", description: "Degree, focus, and the person behind the systems." },
  { id: "experience", label: "Field log", command: "travel experience", description: "Production work, measurable outcomes, and roles." },
  { id: "projects", label: "Build archive", command: "travel projects", description: "AI, data, cloud, robotics, and AIoT projects." },
  { id: "skills", label: "Systems map", command: "travel skills", description: "The technical stack arranged by capability." },
  { id: "contact", label: "Comms deck", command: "travel contact", description: "Profiles and a direct line to start a conversation." },
  { id: "cv", label: "Cargo bay", command: "download cv", description: "Open or download the current graduate résumé." },
];

