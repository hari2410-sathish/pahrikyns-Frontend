// src/pages/dashboard/ViewProfile.jsx
import React, { useState } from "react";
import { useProfile } from "../../contexts/UserProfileContext";
import { useUI } from "../../contexts/UIContext";
import DownloadResumeButton from "../../components/profile/DownloadResumeButton";
import ResetProfileButton from "../../components/profile/ResetProfileButton";
import "../../styles/profile.css";

export default function ViewProfile() {
  const { profile, setProfile } = useProfile();
  const { uiMode, setUiMode, theme, setTheme } = useUI();
  const [editMode, setEditMode] = useState(false);

  // safe profile shape (avoid undefined errors)
  const safeProfile = {
    ...profile,
    skills: profile.skills || [],
    badges: profile.badges || [],
    projects: profile.projects || [],
    education: profile.education || [],
    experience: profile.experience || [],
    social: {
      linkedin: "",
      github: "",
      portfolio: "",
      githubUsername: "",
      leetcodeUsername: "",
      ...(profile.social || {}),
    },
  };

  const p = safeProfile;

  const initials =
    p.name && p.name.trim().length
      ? p.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
      : "ST";

  const updateField = (field, value) => {
    setProfile({ ...p, [field]: value });
  };

  const updateSocial = (field, value) => {
    setProfile({
      ...p,
      social: { ...p.social, [field]: value },
    });
  };

  const toggleEdit = () => setEditMode((e) => !e);

  const addSkill = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      setProfile({
        ...p,
        skills: [...p.skills, e.target.value.trim()],
      });
      e.target.value = "";
    }
  };

  const removeSkill = (index) => {
    const updated = [...p.skills];
    updated.splice(index, 1);
    setProfile({ ...p, skills: updated });
  };

  const addProject = () => {
    setProfile({
      ...p,
      projects: [
        ...p.projects,
        { name: "", stack: "", description: "", link: "" },
      ],
    });
  };

  const updateProject = (idx, field, value) => {
    const updated = [...p.projects];
    updated[idx] = { ...updated[idx], [field]: value };
    setProfile({ ...p, projects: updated });
  };

  const addBadge = () => {
    setProfile({
      ...p,
      badges: [...p.badges, { title: "", issuer: "" }],
    });
  };

  const updateBadge = (idx, field, value) => {
    const updated = [...p.badges];
    updated[idx] = { ...updated[idx], [field]: value };
    setProfile({ ...p, badges: updated });
  };

  const wrapperClass = `profile-wrapper ui-${uiMode} theme-${theme}`;

  return (
    <div className={wrapperClass}>
      {/* Toolbar */}
      <div className="profile-toolbar">
        <div>
          <h2 className="profile-title-label">My Professional Profile</h2>
          <p className="profile-sub-label">
            Resume-style profile. Switch Neon / Corporate + Dark / Light.
          </p>
        </div>

        <div className="profile-toolbar-actions">
          {/* UI MODE TOGGLE */}
          <div className="toggle-group">
            <button
              className={`toggle-btn ${uiMode === "neon" ? "active" : ""}`}
              onClick={() => setUiMode("neon")}
            >
              🔮 Neon
            </button>
            <button
              className={`toggle-btn ${uiMode === "ats" ? "active" : ""}`}
              onClick={() => setUiMode("ats")}
            >
              🧾 Corporate
            </button>
          </div>

          {/* THEME TOGGLE */}
          <div className="toggle-group">
            <button
              className={`toggle-btn ${theme === "dark" ? "active" : ""}`}
              onClick={() => setTheme("dark")}
            >
              🌙 Dark
            </button>
            <button
              className={`toggle-btn ${theme === "light" ? "active" : ""}`}
              onClick={() => setTheme("light")}
            >
              ☀ Light
            </button>
          </div>

          <button
            className={`btn-outline ${editMode ? "btn-danger" : ""}`}
            onClick={toggleEdit}
          >
            {editMode ? "Save Changes" : "Edit Profile"}
          </button>

          <DownloadResumeButton />
          <ResetProfileButton />
        </div>
      </div>

      <div id="profile-print-root">
        {/* HEADER */}
        <div className="profile-banner">
          <div className="profile-avatar-wrapper">
            {p.avatar ? (
              <img src={p.avatar} alt="Avatar" className="profile-avatar" />
            ) : (
              <div className="profile-avatar-placeholder">{initials}</div>
            )}
          </div>

          <div className="profile-basic-info">
            {editMode ? (
              <>
                <input
                  className="input-lg"
                  value={p.name}
                  placeholder="Your full name"
                  onChange={(e) => updateField("name", e.target.value)}
                />
                <input
                  className="input-md"
                  value={p.title}
                  placeholder="Role / Title"
                  onChange={(e) => updateField("title", e.target.value)}
                />
                <textarea
                  className="textarea-md"
                  value={p.about}
                  placeholder="Write a short professional summary…"
                  onChange={(e) => updateField("about", e.target.value)}
                />
              </>
            ) : (
              <>
                <h1>{p.name || "Your Name"}</h1>
                <h3>{p.title || "Your Role / Title"}</h3>
                <p className="profile-about">
                  {p.about || "Write a clean professional summary here."}
                </p>
              </>
            )}
          </div>
        </div>

        {/* GRID */}
        <div className="profile-grid">
          {/* LEFT SIDE */}
          <div className="profile-left">
            {/* Skills */}
            <div className="profile-card">
              <h2>Skills</h2>
              <div className="skills-chips">
                {p.skills.length > 0 ? (
                  p.skills.map((s, i) => (
                    <span key={i} className="skill-chip">
                      {s}
                      {editMode && (
                        <button
                          type="button"
                          className="chip-remove"
                          onClick={() => removeSkill(i)}
                        >
                          ×
                        </button>
                      )}
                    </span>
                  ))
                ) : (
                  <p className="muted">No skills added yet.</p>
                )}
              </div>
              {editMode && (
                <input
                  className="input-sm"
                  placeholder="Type skill and press Enter"
                  onKeyDown={addSkill}
                />
              )}
            </div>

            {/* Social */}
            <div className="profile-card">
              <h2>Social & Handles</h2>
              {editMode ? (
                <>
                  <input
                    className="input-sm"
                    placeholder="LinkedIn URL"
                    value={p.social.linkedin}
                    onChange={(e) => updateSocial("linkedin", e.target.value)}
                  />
                  <input
                    className="input-sm"
                    placeholder="GitHub URL"
                    value={p.social.github}
                    onChange={(e) => updateSocial("github", e.target.value)}
                  />
                  <input
                    className="input-sm"
                    placeholder="Portfolio URL"
                    value={p.social.portfolio}
                    onChange={(e) =>
                      updateSocial("portfolio", e.target.value)
                    }
                  />
                  <input
                    className="input-sm"
                    placeholder="GitHub username"
                    value={p.social.githubUsername || ""}
                    onChange={(e) =>
                      updateSocial("githubUsername", e.target.value)
                    }
                  />
                  <input
                    className="input-sm"
                    placeholder="LeetCode username"
                    value={p.social.leetcodeUsername || ""}
                    onChange={(e) =>
                      updateSocial("leetcodeUsername", e.target.value)
                    }
                  />
                </>
              ) : (
                <ul className="social-links">
                  {p.social.linkedin && (
                    <li>
                      <a href={p.social.linkedin} target="_blank">
                        🔗 LinkedIn
                      </a>
                    </li>
                  )}
                  {p.social.github && (
                    <li>
                      <a href={p.social.github} target="_blank">
                        🐙 GitHub
                      </a>
                    </li>
                  )}
                  {p.social.portfolio && (
                    <li>
                      <a href={p.social.portfolio} target="_blank">
                        🌐 Portfolio
                      </a>
                    </li>
                  )}
                  {p.social.githubUsername && (
                    <li className="muted">
                      GitHub: {p.social.githubUsername}
                    </li>
                  )}
                  {p.social.leetcodeUsername && (
                    <li className="muted">
                      LeetCode: {p.social.leetcodeUsername}
                    </li>
                  )}
                </ul>
              )}
            </div>

            {/* Badges */}
            <div className="profile-card">
              <h2>Badges</h2>
              {p.badges.length === 0 && !editMode && (
                <p className="muted">No badges added yet.</p>
              )}
              <div className="badge-grid">
                {p.badges.map((b, idx) => (
                  <div key={idx} className="badge-pill">
                    {editMode ? (
                      <>
                        <input
                          className="input-xs"
                          placeholder="Badge title"
                          value={b.title}
                          onChange={(e) =>
                            updateBadge(idx, "title", e.target.value)
                          }
                        />
                        <input
                          className="input-xs"
                          placeholder="Issuer"
                          value={b.issuer}
                          onChange={(e) =>
                            updateBadge(idx, "issuer", e.target.value)
                          }
                        />
                      </>
                    ) : (
                      <>
                        <span className="badge-title">{b.title}</span>
                        <span className="badge-issuer">{b.issuer}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>
              {editMode && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={addBadge}
                >
                  + Add Badge
                </button>
              )}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="profile-right">
            {/* Education */}
            <div className="profile-card">
              <h2>Education</h2>
              {p.education.length === 0 && !editMode && (
                <p className="muted">No education added yet.</p>
              )}
              {p.education.map((edu, idx) => (
                <div key={idx} className="timeline-item">
                  {editMode ? (
                    <>
                      <input
                        className="input-sm"
                        placeholder="School / University"
                        value={edu.school}
                        onChange={(e) => {
                          const updated = [...p.education];
                          updated[idx] = {
                            ...updated[idx],
                            school: e.target.value,
                          };
                          setProfile({ ...p, education: updated });
                        }}
                      />
                      <input
                        className="input-sm"
                        placeholder="Degree / Program"
                        value={edu.degree}
                        onChange={(e) => {
                          const updated = [...p.education];
                          updated[idx] = {
                            ...updated[idx],
                            degree: e.target.value,
                          };
                          setProfile({ ...p, education: updated });
                        }}
                      />
                      <input
                        className="input-xs"
                        placeholder="Year"
                        value={edu.year}
                        onChange={(e) => {
                          const updated = [...p.education];
                          updated[idx] = {
                            ...updated[idx],
                            year: e.target.value,
                          };
                          setProfile({ ...p, education: updated });
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <h4>{edu.school}</h4>
                      <p>{edu.degree}</p>
                      <span>{edu.year}</span>
                    </>
                  )}
                </div>
              ))}
              {editMode && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() =>
                    setProfile({
                      ...p,
                      education: [
                        ...p.education,
                        { school: "", degree: "", year: "" },
                      ],
                    })
                  }
                >
                  + Add Education
                </button>
              )}
            </div>

            {/* Projects */}
            <div className="profile-card">
              <h2>Projects</h2>
              {p.projects.length === 0 && !editMode && (
                <p className="muted">No projects added yet.</p>
              )}
              <div className="projects-grid">
                {p.projects.map((proj, idx) => (
                  <div key={idx} className="project-card">
                    {editMode ? (
                      <>
                        <input
                          className="input-sm"
                          placeholder="Project name"
                          value={proj.name}
                          onChange={(e) =>
                            updateProject(idx, "name", e.target.value)
                          }
                        />
                        <input
                          className="input-sm"
                          placeholder="Tech stack"
                          value={proj.stack}
                          onChange={(e) =>
                            updateProject(idx, "stack", e.target.value)
                          }
                        />
                        <textarea
                          className="textarea-xs"
                          placeholder="Short description"
                          value={proj.description}
                          onChange={(e) =>
                            updateProject(
                              idx,
                              "description",
                              e.target.value
                            )
                          }
                        />
                        <input
                          className="input-sm"
                          placeholder="Project link (GitHub / Demo)"
                          value={proj.link}
                          onChange={(e) =>
                            updateProject(idx, "link", e.target.value)
                          }
                        />
                      </>
                    ) : (
                      <>
                        <h4>{proj.name}</h4>
                        <p className="project-stack">{proj.stack}</p>
                        <p className="project-desc">{proj.description}</p>
                        {proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            className="project-link"
                          >
                            View project →
                          </a>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
              {editMode && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={addProject}
                >
                  + Add Project
                </button>
              )}
            </div>

            {/* Simple Dev Profiles */}
            {(p.social.githubUsername || p.social.leetcodeUsername) && (
              <div className="profile-card">
                <h2>Dev Profiles</h2>
                <div className="stats-row">
                  {p.social.githubUsername && (
                    <div className="stat-card">
                      <div className="stat-label">GitHub</div>
                      <div className="stat-value">
                        @{p.social.githubUsername}
                      </div>
                      <p className="muted">
                        (Later: show real stats from API)
                      </p>
                    </div>
                  )}
                  {p.social.leetcodeUsername && (
                    <div className="stat-card">
                      <div className="stat-label">LeetCode</div>
                      <div className="stat-value">
                        @{p.social.leetcodeUsername}
                      </div>
                      <p className="muted">
                        (Later: solved count & ranking here)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
