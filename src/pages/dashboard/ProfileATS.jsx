// src/pages/dashboard/ProfileATS.jsx
import React, { useState } from "react";
import { useProfile } from "../../contexts/UserProfileContext";
import "../../styles/profile.css"; // we’ll add ATS styles here

export default function ProfileATS() {
  const { profile } = useProfile();

  const p = {
    ...profile,
    skills: profile.skills || [],
    experience: profile.experience || [],
    projects: profile.projects || [],
    hobbies: profile.hobbies || [],
  };

  const initials =
    p.name && p.name.trim()
      ? p.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
      : "ST";

  // which sections to show – student/admin can toggle
  const [sections, setSections] = useState({
    objective: true,
    skills: true,
    experience: true,
    projects: true,
    hobbies: true,
  });

  const toggleSection = (key) =>
    setSections((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div className="ats-page">
      {/* small controls – not printed if you want */}
      <div className="ats-toolbar">
        <span>Sections:</span>
        <label>
          <input
            type="checkbox"
            checked={sections.objective}
            onChange={() => toggleSection("objective")}
          />
          Objective
        </label>
        <label>
          <input
            type="checkbox"
            checked={sections.skills}
            onChange={() => toggleSection("skills")}
          />
          Skills
        </label>
        <label>
          <input
            type="checkbox"
            checked={sections.experience}
            onChange={() => toggleSection("experience")}
          />
          Experience
        </label>
        <label>
          <input
            type="checkbox"
            checked={sections.projects}
            onChange={() => toggleSection("projects")}
          />
          Projects
        </label>
        <label>
          <input
            type="checkbox"
            checked={sections.hobbies}
            onChange={() => toggleSection("hobbies")}
          />
          Hobbies
        </label>
      </div>

      {/* A4 resume root – use this for PDF */}
      <div id="ats-resume-root" className="ats-wrapper">
        {/* HEADER */}
        <header className="ats-header">
          <div className="ats-avatar">{initials}</div>

          <div className="ats-header-main">
            <h1 className="ats-name">
              {p.name || "YOUR FULL NAME"}
            </h1>
            <div className="ats-title">
              {p.title || "PROFESSIONAL TITLE / DEVOPS ENGINEER"}
            </div>
            <div className="ats-contact">
              {/* you can replace with real fields later */}
              <span>{p.email || "youremail@example.com"}</span>
              <span>·</span>
              <span>{p.phone || "+91-XXXXXXXXXX"}</span>
              {p.social.linkedin && (
                <>
                  <span>·</span>
                  <span>{p.social.linkedin}</span>
                </>
              )}
            </div>
          </div>
        </header>

        <hr className="ats-divider" />

        {/* CAREER OBJECTIVE */}
        {sections.objective && (
          <section className="ats-section">
            <h2 className="ats-section-title">CAREER OBJECTIVE</h2>
            <p className="ats-text">
              {p.careerObjective ||
                p.about ||
                "Short, clear statement about your career goal and what value you bring."}
            </p>
          </section>
        )}

        {/* SKILLS */}
        {sections.skills && (
          <section className="ats-section">
            <h2 className="ats-section-title">TECHNICAL SKILLS</h2>
            {p.skills.length ? (
              <p className="ats-text">
                {p.skills.join(" · ")}
              </p>
            ) : (
              <p className="ats-muted">No skills added yet.</p>
            )}
          </section>
        )}

        {/* EXPERIENCE */}
        {sections.experience && (
          <section className="ats-section">
            <h2 className="ats-section-title">EXPERIENCE</h2>
            {p.experience.length ? (
              p.experience.map((exp, idx) => (
                <div className="ats-item" key={idx}>
                  <div className="ats-item-line">
                    <span className="ats-item-role">
                      {exp.role || "Your Job Position"}
                    </span>
                    <span className="ats-item-company">
                      {exp.company || "Company, Location"}
                    </span>
                    <span className="ats-item-dates">
                      {exp.period || "Date – Date"}
                    </span>
                  </div>
                  {exp.description && (
                    <ul className="ats-bullets">
                      {exp.description
                        .split("\n")
                        .filter((l) => l.trim().length)
                        .map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                    </ul>
                  )}
                </div>
              ))
            ) : (
              <p className="ats-muted">No experience added yet.</p>
            )}
          </section>
        )}

        {/* PROJECTS */}
        {sections.projects && (
          <section className="ats-section">
            <h2 className="ats-section-title">PROJECTS</h2>
            {p.projects.length ? (
              p.projects.map((proj, idx) => (
                <div className="ats-item" key={idx}>
                  <div className="ats-item-line">
                    <span className="ats-item-role">
                      {proj.name || "Project Title"}
                    </span>
                    {proj.stack && (
                      <span className="ats-item-company">
                        {proj.stack}
                      </span>
                    )}
                  </div>
                  {proj.description && (
                    <p className="ats-text">{proj.description}</p>
                  )}
                </div>
              ))
            ) : (
              <p className="ats-muted">No projects added yet.</p>
            )}
          </section>
        )}

        {/* HOBBIES */}
        {sections.hobbies && (
          <section className="ats-section">
            <h2 className="ats-section-title">HOBBIES & INTERESTS</h2>
            {p.hobbies.length ? (
              <p className="ats-text">
                {p.hobbies.join(" · ")}
              </p>
            ) : (
              <p className="ats-muted">No hobbies added yet.</p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
