export const profile = {
  name: "Sasan Dilantha",
  role: "Software Engineer · AI / ML",
  location: "Sri Lanka",
  summary: "I build software for AI, data, and the systems that connect them.",
  about: "I’m a computer science graduate working across full-stack development, applied machine learning, and cloud infrastructure. I like taking a workflow from an idea to something people can use and operate.",
  email: "sasandilantha@gmail.com",
  github: "https://github.com/SasanDilantha",
  githubSecondary: "https://github.com/SasanDilanthaSTD",
  socialX: "https://x.com/sasan_dilantha",
  linkedin: "https://www.linkedin.com/in/sasan-dilantha/",
};

export const projects = [
  {
    id: "agent-platform",
    title: "AI Lead Engagement Platform",
    type: "AGENTIC AI",
    description: "A full-stack workspace that coordinates AI agents, business tools, live data, and human review.",
    details: "The platform brings lead engagement into one workspace, where agents can retrieve context, route work, and hand decisions back to a human reviewer.",
    stack: ["Next.js", "FastAPI", "LangGraph", "PostgreSQL", "Redis", "AWS"],
    link: null,
  },
  {
    id: "sugarcane",
    title: "UAV Sugarcane Intelligence",
    type: "APPLIED ML",
    description: "A multispectral drone imagery workflow for mapping sugarcane growth stages.",
    details: "The research workflow combines photogrammetry, vegetation indices, and model inference to produce geospatial maps from drone imagery.",
    stack: ["Python", "TensorFlow", "Scikit-learn", "OpenDroneMap", "GDAL", "QGIS"],
    link: null,
  },
  {
    id: "voltsync",
    title: "VoltSync",
    type: "PREDICTIVE SYSTEMS",
    description: "An electricity demand forecasting system that predicts shortages and supports power distribution.",
    details: "VoltSync uses LSTM and gradient boosting models to forecast demand and factor in plant availability. It placed in the top 10 at Innovate with Ballerina 2024.",
    stack: ["React", "Ballerina", "Flask", "LSTM", "MySQL"],
    link: null,
  },
  {
    id: "poultry",
    title: "Poultry Farm System",
    type: "CONNECTED DEVICES",
    description: "An operations platform that streams temperature, humidity, and ammonia readings from ESP32 sensors to a mobile control interface.",
    details: "Kafka carries sensor readings into Spring Boot services, where the data is made available to a React Native app.",
    stack: ["ESP32", "Apache Kafka", "Spring Boot", "MongoDB", "React Native"],
    link: null,
  },
  {
    id: "warehouse",
    title: "Autonomous Warehouse",
    type: "ROBOTICS",
    description: "A warehouse simulation where KUKA YouBots coordinate routes and share real-time task and position data.",
    details: "The simulation uses a semi-centralized design and passes telemetry and task information over MQTT.",
    stack: ["C++", "Webots", "ROS", "MQTT"],
    link: null,
  },
  {
    id: "voice-assistant",
    title: "AI Voice Assistant",
    type: "CONVERSATIONAL AI",
    description: "A React Native voice assistant with real-time, multi-turn conversations.",
    details: "A mobile prototype exploring structured prompts and real-time conversational AI in an Expo application.",
    stack: ["React Native", "Expo", "TypeScript", "OpenAI API"],
    link: "https://github.com/SasanDilantha/AI-Voice-Assistant-Mobile-App",
  },
];

export const experience = [
  {
    title: "Full Stack Software Engineer",
    organization: "Cogent Solutions",
    period: "From Apr 2025",
    description: "Full-stack platforms, AI-assisted workflows, and cloud infrastructure using FastAPI, PostgreSQL, Docker, and AWS.",
  },
  {
    title: "Freelance Software Engineer",
    organization: "Independent clients",
    period: "2022–2025",
    description: "Custom web applications, API integrations, and deployment automation for client workflows.",
  },
  {
    title: "BSc (Hons) Computer Science & Technology",
    organization: "Uva Wellassa University of Sri Lanka",
    period: "2021–2025",
    description: "Second Class Honours, Upper Division.",
  },
];

export const skillGroups = [
  { title: "AI & machine learning", items: ["Python", "LangGraph", "RAG", "PyTorch", "TensorFlow", "OpenCV"] },
  { title: "Product engineering", items: ["Next.js", "React", "TypeScript", "FastAPI", "Java", "Spring Boot"] },
  { title: "Data & infrastructure", items: ["PostgreSQL", "Redis", "Apache Kafka", "Docker", "Kubernetes", "AWS"] },
  { title: "Edge & robotics", items: ["C/C++", "ESP32", "MQTT", "ROS", "Webots", "GDAL"] },
];
