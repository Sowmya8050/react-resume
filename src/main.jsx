import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skills = ["MS Excel", "SQL", "Power BI", "R", "Python"];

function Section({ title, children }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

class ProfileHeader extends React.Component {
  render() {
    const { name, role, email, phone, location } = this.props;
    return (
      <header className="hero">
        <div>
          <p className="eyebrow">JOB ASPIRANT • MCA</p>
          <h1>{name}</h1>
          <h3>{role}</h3>
          <div className="contact">
            <span>✉ {email}</span>
            <span>☎ {phone}</span>
            <span>⌖ {location}</span>
          </div>
        </div>
      </header>
    );
  }
}

function Skills() {
  return (
    <div className="skill-grid">
      {skills.map((skill) => <span className="skill" key={skill}>{skill}</span>)}
    </div>
  );
}

function Education() {
  const items = [
    ["MCA – Data Science and Analytics", "Nitte Meenakshi Institute", "Pursuing"],
    ["Bachelor of Computer Application (B.C.A)", "NSAM First Grade College (BCU)", "2025 • 82.93%"],
    ["Pre-University", "EBACs BGS PU College, Agalagurki, Chikkaballapura", "2022 • 85%"],
    ["SSLC", "Sri Guru Raghavendra Vidyaniketana, Lakkasandra", "2020 • 77.28%"]
  ];
  return (
    <div className="timeline">
      {items.map(([degree, school, year]) => (
        <div className="edu" key={degree}>
          <div><strong>{degree}</strong><p>{school}</p></div>
          <span>{year}</span>
        </div>
      ))}
    </div>
  );
}

function Project() {
  return (
    <article className="project">
      <div className="project-top">
        <h3>Tourism Management System</h3>
        <span className="tag">PHP • SQL • HTML • CSS</span>
      </div>
      <p>
        Created a web platform where users can view, book, and manage tour
        subscriptions, with package updates and booking reports.
      </p>
    </article>
  );
}

function App() {
  return (
    <main className="page">
      <div className="resume">
        <ProfileHeader
          name="Sowmya S B"
          role="MCA Student • Data Science & Analytics"
          email="Sowmyasbreddy2005@gmail.com"
          phone="8050757826"
          location="Bengaluru"
        />

        <div className="content">
          <div className="primary">
            <Section title="Professional Summary">
              <p>
                Motivated MCA student specializing in Data Science and Analytics,
                with knowledge of Python, Advanced Excel, and SQL. Strong
                understanding of data analytics, visualization, database concepts,
                and problem-solving. Interested in transforming data into
                meaningful insights and seeking an entry-level Data Analytics /
                Business Intelligence role.
              </p>
            </Section>

            <Section title="Education">
              <Education />
            </Section>

            <Section title="Projects">
              <Project />
            </Section>

            <Section title="Certificates">
              <ul className="clean-list">
                <li>AI Fundamentals – IBM SkillsBuild</li>
                <li>TCS (TATA iON) Career Edge</li>
                <li>Cyber Security Workshop – Robert University</li>
                <li>Smart India Hackathon – Participation Certificate</li>
              </ul>
            </Section>
          </div>

          <aside className="sidebar">
            <Section title="Key Skills"><Skills /></Section>

            <Section title="Soft Skills">
              <ul className="clean-list">
                <li>Leadership & Team Management</li>
                <li>Data-driven Decision Making</li>
                <li>Process Improvement</li>
                <li>Root Cause Analysis</li>
                <li>Stakeholder Communication</li>
                <li>Time Management & Prioritization</li>
              </ul>
            </Section>

            <Section title="Languages">
              <p><strong>Fluent:</strong> English, Kannada, Telugu</p>
              <p><strong>Basic:</strong> Hindi</p>
            </Section>

            <Section title="Interests">
              <p>Drawing, Painting, Anime Art, Cooking, Handmade Gifts & Crafts</p>
            </Section>
          </aside>
        </div>

        <footer>
          Built with <strong>React</strong> using functional and class components.
        </footer>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
