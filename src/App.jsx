import React from 'react';

// Reusable component for each job entry in the Experience section
const JobEntry = ({ dates, title, company, location, responsibilities }) => (
  <div className="job-entry">
    <div className="job-dates">{dates}</div>
    <div className="job-details">
      <h3>{title}</h3>
      <p className="company">{company}, {location}</p>
      <ul>
        {responsibilities.map((responsibility, index) => (
          <li key="index">{responsibility}</li>
        ))}
      </ul>
    </div>
  </div>
);

// Component for the Education section
const Education = () => (
  <div className="section">
    <h2>Education</h2>
    <div className="education-entry">
      <h3>Bachelor of Science: Information Technology</h3>
      <p>University of the Assumption - Pampanga</p>
      <p>2022 - Present</p> {/* Added dates here for clarity */}
    </div>
    {/* Removed the second education entry as you only provided one */}
  </div>
);

// Component for the Experience section
const Experience = () => (
  <div className="section">
    <h2>Experience</h2>
    <JobEntry
      dates="June 2024 - Present (Part-Time)"
      title="Junior Web Development Assistant (Freelance)"
      company="Apalit Digital Solutions"
      location="Remote"
      responsibilities={[
        "Collaborated on the development of responsive landing pages using React components and modern CSS practices.",
        "Implemented UI styling across projects using Bootstrap framework to ensure mobile-first compatibility and efficiency.",
        "Managed version control using Git, contributing to a clean and organized codebase for multiple client projects."
      ]}
    />
    <JobEntry
      dates="May 2023 - Dec 2023 (School Project-Based)"
      title="Database Management Assistant"
      company="Campus Technology Group"
      location="University of the Assumption, Apalit"
      responsibilities={[
        "Designed and normalized relational Database schemas (using MySQL/MariaDB) for the university's asset tracking system.",
        "Developed custom scripts in Python to automate data cleaning and migration tasks for over 500 records.",
        "Optimized existing SQL queries, resulting in a 15% reduction in data retrieval time for administrative reports.",
        "Assisted in documentation for system architecture and security protocols."
      ]}
    />
    {/* You can add more job entries here if needed */}
  </div>
);

// Main App component that structures the resume
export default function App() {
  return (
    <div className="resume-container">
      <aside className="sidebar">
        <div className="profile-image-container">
          {/* Using your profile URL as a placeholder */}
          <img src="https://drive.google.com/file/d/1S-I2jWJK-w_OLn9T3i2m40SfPblySeG7/view?usp=drive_link" alt="Keeno Quiroz" className="profile-image" />
        </div>
        <h1>Keeno Quiroz</h1>

        <div className="sidebar-section">
          <h2>Contact</h2>
          <p><strong>Address</strong><br />Apalit, Pampanga</p>
          <p><strong>Phone</strong><br />+63 949 612 2645</p>
          <p><strong>E-mail</strong><br />kmquiroz.student@ua.edu.ph</p>
        </div>

        <div className="sidebar-section">
          <h2>Skills</h2>
          <ul>
            <li>Programming: Python (Intermediate), JavaScript (ES6+), SQL</li>
            <li>Frontend: React (Component-Based), HTML5, CSS3, Bootstrap 5</li>
            <li>Database: MySQL, PostgreSQL, Relational Schema Design, Query Optimization</li>
            <li>Tools/Other: Git/GitHub, Visual Studio Code, Basic Data Analysis</li>
            <li>Soft Skills: Problem Solving, Team Collaboration, Eager to Learn</li>
          </ul>
        </div>
      </aside>

      <main className="main-content">
        <p className="summary">
          Highly motivated and aspiring IT student with a strong foundation in modern web development and data management. Eager to leverage academic knowledge and project experience to immediately contribute to a dynamic work environment and dominate the IT Industry.
        </p>
        <Education />
        <Experience />
      </main>
    </div>
  );
}