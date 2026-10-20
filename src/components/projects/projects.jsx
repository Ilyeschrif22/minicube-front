import React, { useState } from "react";
import "./styles.css";

const categories = [
  { key: "Web Development", label: "Web Developpement", width: "320px" },
  { key: "QA", label: "QA", width: "130px" },
  { key: "Cloud & Deployment", label: "Cloud & Deployment", width: "320px" },
  { key: "AI", label: "AI", width: "130px" },
  { key: "Design", label: "Design", width: "180px" },
  { key: "Mobile Development", label: "Mobile Developpement", width: "320px" },
];

const staticProjects = [
  {
    _id: "1",
    name: "Distributed Architecture Platform",
    description:
      "Microservices-based distributed system built with Spring Boot and secured using Keycloak for authentication and authorization.",
    category: "Web Development",
    tags: ["Spring Boot", "Microservices", "Keycloak", "Docker"],
    thumbnail: "/images/springboot-microservices.png",
  },
  {
    _id: "2",
    name: "MERN Authentication System",
    description:
      "Full-stack authentication system built with the MERN stack.",
    category: "Web Development",
    tags: ["MongoDB", "Express", "React", "Node.js", "JWT", "Google OAuth", "bcrypt"],
    thumbnail: "/images/mern-auth.png",
    github: "https://github.com/Ilyeschrif22/mern-auth-system",
  },
  {
    _id: "7",
    name: "Travel Tunisia",
    description:
      "Modern travel web application showcasing Tunisian destinations with interactive UI built in React.",
    category: "Web Development",
    tags: ["React", "JavaScript", "CSS"],
    thumbnail: "/images/traveltunisia.png",
    github: "https://github.com/Ilyeschrif22/travel-tunisia-vercel",
    live: "https://traveltunisia.vercel.app/"
  },
  {
    _id: "14",
    name: "COFISAC Tunisie Industrial Packaging Website",
    description:
      "Website for COFISAC Tunisie, leader in polypropylene woven bags production.",
    category: "Web Development",
    tags: ["React", "Javascript", "HTML", "CSS"],
    thumbnail: "/images/cofisac.png",
    github: "https://github.com/Ilyeschrif22/cofisac",
    live: "https://cofisactunisie.vercel.app/"
  },
  {
    _id: "8",
    name: "LinkPro",
    description:
      "Professional landing page built with HTML and Tailwind CSS focused on clean design and performance.",
    category: "Web Development",
    tags: ["HTML", "Tailwind CSS"],
    thumbnail: "/images/Linkpro.png",
    github: "https://github.com/Ilyeschrif22/linkpro",
    live: "https://linkpro-puce.vercel.app/index.html"
  },
  {
    _id: "10",
    name: "OCR Document Scanner",
    description:
      "Optical Character Recognition project that extracts text from documents and images using deep learning models for accurate text detection and recognition.",
    category: "AI",
    tags: ["Python", "TensorFlow", "OCR", "Deep Learning", "OpenCV"],
    thumbnail: "/images/ocr.webp",
  },
  {
    _id: "11",
    name: "YOLOv8 Object Detection",
    description:
      "Real-time object detection system using YOLOv8 architecture for identifying and locating multiple objects in images and video streams with high accuracy.",
    category: "AI",
    tags: ["YOLOv8", "Computer Vision", "Python", "PyTorch", "Real-time Detection"],
    thumbnail: "/images/yolov8.webp",
  },
  {
    _id: "12",
    name: "Price Prediction System",
    description:
      "Machine learning predictive model using Random Forest algorithm with Flask backend API for accurate price forecasting based on historical data and features.",
    category: "AI",
    tags: ["Python", "Random Forest", "Flask", "Scikit-learn", "REST API", "Machine Learning"],
    thumbnail: "/images/price-prediction.webp",
  },
  {
    _id: "13",
    name: "EasyWallet",
    description:
      "Sandbox for wallet payment testing with integration of multiple payment methods and transaction simulation.",
    category: "Web Development",
    tags: ["React", "Express", "Node.js", "Railway", "Vercel"],
    thumbnail: "/images/easywallet.png",
  },
  {
    _id: "15",
    name: "Nginx Deployment & HTTPS Configuration",
    description:
      "Production deployment setup using Nginx as a reverse proxy with DNS configuration, HTTPS, and SSL certificates through Let's Encrypt and Certbot. Includes deployment configuration for a frontend, backend, and MySQL database on Ubuntu/WSL.",
    category: "Cloud & Deployment",
    tags: [
      "Nginx",
      "Certbot",
      "HTTPS",
      "DNS",
      "Ubuntu",
      "WSL",
      "MySQL",
      "Reverse Proxy"
    ],
    thumbnail: "/images/nginx-deployment.jpg",
    github: "https://github.com/Ilyeschrif22/react-sprinboot-nginx-starter"
  },
  {
    _id: "16",
    name: "Jenkins CI/CD Pipeline",
    description:
      "Complete CI/CD pipeline using Jenkins, SonarQube, Docker, DockerHub, and Kubernetes. The project automates dependency installation, code quality analysis, Docker image builds, image publishing, and Kubernetes deployment using a Jenkinsfile and Minikube.",
    category: "Cloud & Deployment",
    tags: [
      "Jenkins",
      "CI/CD",
      "SonarQube",
      "Docker",
      "DockerHub",
      "Kubernetes",
      "Minikube",
      "GitHub",
      "Jenkinsfile"
    ],
    thumbnail: "/images/ci-cd-pipeline-jenkins-configuration.webp",
    github: "https://github.com/Ilyeschrif22/devops-pipeline-starter"
  },
  {
    _id: "17",
    name: "Enda Tamweel Microcredit Request Platform",
    description:
      "Centralized microcredit request platform.",
    category: "Web Development",
    tags: [
      "Google Forms API",
      "Google Sheets API",
      "Google Drive API",
      "Java",
      "Spring Boot",
      "React",
      "FastAPI",
      "Python",
      "Keycloak",
      "MySQL",
      "REST API",
      "Docker"
    ],
    thumbnail: "/images/enda-tamweel.png",
  },
  {
    _id: "18",
    name: "CargoLink",
    description:
      "Freight management web platform for goods transportation (transport de marchandises), connecting shippers and carriers to manage shipments and deliveries.",
    category: "Web Development",
    status: "En cours",
    tags: ["Django", "Python", "MySQL", "CSS"],
    thumbnail: "/images/cargolink.png",
  },
  {
    _id: "19",
    name: "NutriTrace",
    description:
      "Food traceability web application for managing and tracking product batches, built with Laravel and MySQL.",
    category: "Web Development",
    status: "En cours",
    tags: ["Laravel", "PHP", "MySQL", "Blade", "CSS"],
    thumbnail: "/images/nutritrace.png",
  },
  {
    _id: "20",
    name: "Selenium Automated Testing",
    description:
      "Automated end-to-end UI test suite using Selenium WebDriver to simulate real user interactions, validate web application workflows, and detect regressions across browsers.",
    category: "QA",
    tags: ["Selenium", "WebDriver", "Test Automation", "Python"],
    thumbnail: "/images/selenium.png",
  },
  {
    _id: "21",
    name: "Jira Functional Testing",
    description:
      "Functional testing of Jira features such as issue creation, workflows, boards, and status transitions, with documented test cases and bug reporting.",
    category: "QA",
    tags: ["Jira", "Functional Testing", "Test Cases", "Bug Tracking", "Agile"],
    thumbnail: "/images/jira.webp",
  },
];


const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("Web Development");
  const [searchQuery, setSearchQuery] = useState("");

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const filteredProjects = staticProjects.filter((project) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesCategory = project.category === selectedCategory;
    if (!q) return matchesCategory;

    const inName = project.name?.toLowerCase().includes(q);
    const inDescription = project.description?.toLowerCase().includes(q);
    const inTags = project.tags?.some((tag) => tag.toLowerCase().includes(q));

    return matchesCategory && (inName || inDescription || inTags);
  });

  return (
    <div className="projects-section">
      <div className="projects-header">
        <h1 className="section-title">Projects</h1>
      </div>

      <div className="projects-search-bar">
          <input
            className="projects-search-bar-input"
            placeholder="Search projects ...."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        <div className="search-bar-search-icon">
          <img src="/icons/search-icon.svg" alt="search icon" />
        </div>
      </div>

      <div className="projects-categories">
        {categories.slice(0, 4).map(({ key, label, width }) => (
          <div
            key={key}
            className={`category-item ${selectedCategory === key ? "active" : ""}`}
            style={{ width }}
            onClick={() => handleCategoryClick(key)}
          >
            {label}
          </div>
        ))}

        <div className="both-categories">
          {categories.slice(4).map(({ key, label, width }) => (
            <div
              key={key}
              className={`category-item ${selectedCategory === key ? "active" : ""}`}
              style={{ width }}
              onClick={() => handleCategoryClick(key)}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      <div className="card-container">
        {filteredProjects.map((project) => (
          <div className="card-column" key={project._id}>
            <div className="card">
              <div className="card-thumbnail">
                <img
                  className="card-image"
                  src={project.thumbnail}
                  alt="project thumbnail"
                />
              </div>

              <div className="card-content">
                <div className="card-meta">
                  <div className="card-category">
                    {project.category || "Other"}
                  </div>
                  {project.status && (
                    <div className="card-status">{project.status}</div>
                  )}
                </div>

                <h1 className="card-title">{project.name}</h1>

                <p className="card-description">{project.description}</p>

                <div className="card-technologies">
                  <ul>
                    {project.tags?.map((tag, index) => (
                      <li key={index}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <div className="external-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <img className="github-icon" src="/icons/github.png" alt="github" />
                    </a>
                  )}

                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      <img className="live-demo" src="/icons/external-link.png" alt="live demo" />
                    </a>
                  )}
                </div>


              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
