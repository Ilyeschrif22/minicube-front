
import React from "react";
import "./styles.css";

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
