import React from "react";
import "./styles.css";

const experiences = [
  {
    date: "2025 — Present",
    current: true,
    title: "Software Engineering Student",
    place: "Esprit Tunis · Tunis",
    text: "Building a strong foundation in software architecture, web development, and collaborative project work.",
    tags: ["Software Architecture", "Web Development", "Teamwork"],
  },
  {
    date: "2024 — 2025",
    title: "Full-stack Developer",
    place: "Independent projects",
    text: "Designed and shipped web app prototypes with React, Node.js, and database-backed APIs.",
    tags: ["React", "Node.js", "REST APIs", "Databases"],
  },
  {
    date: "2023 — 2024",
    title: "Frontend Development",
    place: "Learning & personal projects",
    text: "Developed responsive interfaces and practiced turning product ideas into accessible web experiences.",
    tags: ["Responsive UI", "Accessibility"],
  },
];

const skills = [
  "React",
  "TypeScript",
  "JavaScript",
  "HTML",
  "CSS",
  "Spring Boot",
  "Express.js",
  "Node.js",
  "MongoDB",
  "MySQL",
  "Java",
  "Python",
];

const Aboutme = () => {
  return (
    <section className="about-me-section">
      <div className="aboutme-shell">
        <div className="text-content">
          <p className="aboutme-kicker">Profile</p>
          <h1 className="aboutme-title">About me</h1>

          <p className="intro-text">
            I&apos;m <span className="highlight">Ilyes Chrif</span>, software engineer at{" "}
            <span className="highlight">Esprit Tunis</span>, focused on building clean, scalable, and impactful
            digital solutions.
          </p>

          <p className="about-description">
            I design intuitive frontend experiences and reliable backend systems, with strong attention to performance,
            maintainability, and product quality. I enjoy solving complex problems, learning fast, and turning ideas
            into polished results that create measurable value.
          </p>

        
        </div>

        <aside className="aboutme-sidebar">
          <h2 className="skills-title">Core stack</h2>
          <div className="skills-tags">
            {skills.map((skill) => (
              <span className="tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Aboutme;