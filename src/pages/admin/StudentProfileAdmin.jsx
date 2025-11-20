// src/pages/admin/StudentProfileAdmin.jsx
import React, { useState } from "react";
import { useProfile } from "../../contexts/UserProfileContext";
import ProfileAvatarUpload from "../../components/profile/ProfileAvatarUpload";
import "../../styles/profile.css";

export default function StudentProfileAdmin() {
  const { profile, setProfile } = useProfile();
  const [changed, setChanged] = useState(false);

  // Ensure safe fallbacks
  const safeProfile = {
    ...profile,
    skills: profile.skills || [],
    education: profile.education || [],
    social: profile.social || {
      linkedin: "",
      github: "",
      portfolio: "",
    },
  };

  const updateField = (field, value) => {
    setProfile({ ...safeProfile, [field]: value });
    setChanged(true);
  };

  const updateSocial = (field, value) => {
    setProfile({
      ...safeProfile,
      social: { ...safeProfile.social, [field]: value },
    });
    setChanged(true);
  };

  const updateEducation = (idx, field, value) => {
    const updated = [...safeProfile.education];
    updated[idx] = { ...updated[idx], [field]: value };
    setProfile({ ...safeProfile, education: updated });
    setChanged(true);
  };

  const removeSkill = (idx) => {
    const updated = [...safeProfile.skills];
    updated.splice(idx, 1);
    setProfile({ ...safeProfile, skills: updated });
    setChanged(true);
  };

  const addSkill = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      setProfile({
        ...safeProfile,
        skills: [...safeProfile.skills, e.target.value.trim()],
      });
      e.target.value = "";
      setChanged(true);
    }
  };

  const saveChanges = () => {
    // 🔥 Later: send to backend
    alert("Profile updated successfully (Admin mode saved locally)");
    setChanged(false);
  };

  return (
    <div className="profile-wrapper">
      <h2 className="profile-title-label">🎓 Admin — Manage Student Profile</h2>
      <p className="profile-sub-label">
        Admin can edit student info globally (resume-style).
      </p>

      <div className="profile-grid">
        {/* LEFT SIDE */}
        <div className="profile-left">
          <div className="profile-card neon-border-animated">
            <h2>Student Identity</h2>

            <ProfileAvatarUpload />

            <input
              className="input-lg"
              placeholder="Student Full Name"
              value={safeProfile.name}
              onChange={(e) => updateField("name", e.target.value)}
            />

            <input
              className="input-md"
              placeholder="Role (e.g. DevOps Engineer)"
              value={safeProfile.title}
              onChange={(e) => updateField("title", e.target.value)}
            />

            <textarea
              className="textarea-md"
              placeholder="Professional summary"
              value={safeProfile.about}
              onChange={(e) => updateField("about", e.target.value)}
            />
          </div>

          {/* Social links */}
          <div className="profile-card">
            <h2>Social Links</h2>
            <input
              className="input-sm"
              placeholder="LinkedIn URL"
              value={safeProfile.social.linkedin}
              onChange={(e) => updateSocial("linkedin", e.target.value)}
            />
            <input
              className="input-sm"
              placeholder="GitHub URL"
              value={safeProfile.social.github}
              onChange={(e) => updateSocial("github", e.target.value)}
            />
            <input
              className="input-sm"
              placeholder="Portfolio URL"
              value={safeProfile.social.portfolio}
              onChange={(e) => updateSocial("portfolio", e.target.value)}
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="profile-right">
          {/* Skills Section */}
          <div className="profile-card neon-border-animated">
            <h2>Skills</h2>

            <div className="skills-chips">
              {safeProfile.skills.map((s, i) => (
                <span key={i} className="skill-chip">
                  {s}
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => removeSkill(i)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <input
              className="input-sm"
              placeholder="Add skill and press Enter"
              onKeyDown={addSkill}
            />
          </div>

          {/* Education */}
          <div className="profile-card neon-border-animated">
            <h2>Education</h2>
            {safeProfile.education.map((edu, idx) => (
              <div key={idx} className="timeline-item">
                <input
                  className="input-sm"
                  placeholder="School"
                  value={edu.school}
                  onChange={(e) => updateEducation(idx, "school", e.target.value)}
                />
                <input
                  className="input-sm"
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) =>
                    updateEducation(idx, "degree", e.target.value)
                  }
                />
                <input
                  className="input-xs"
                  placeholder="Year"
                  value={edu.year}
                  onChange={(e) => updateEducation(idx, "year", e.target.value)}
                />
              </div>
            ))}
            <button
              className="btn-ghost"
              onClick={() =>
                setProfile({
                  ...safeProfile,
                  education: [
                    ...safeProfile.education,
                    { school: "", degree: "", year: "" },
                  ],
                })
              }
            >
              + Add Education
            </button>
          </div>
        </div>
      </div>

      {/* SAVE BUTTON */}
      {changed && (
        <button className="btn-primary" style={{ marginTop: 20 }} onClick={saveChanges}>
          💾 Save Changes (Admin)
        </button>
      )}
    </div>
  );
}
