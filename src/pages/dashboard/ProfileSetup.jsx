// src/pages/dashboard/ProfileSetup.jsx
import React, { useState } from "react";
import { useProfile } from "../../contexts/UserProfileContext";
import ProfileAvatarUpload from "../../components/profile/ProfileAvatarUpload";
import "../../styles/profile.css";

export default function ProfileSetup() {
  const { profile, setProfile } = useProfile();
  const [step, setStep] = useState(1);

  const updateField = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  return (
    <div className="setup-container">
      {step === 1 && (
        <div className="setup-card">
          <h2>👤 Basic Information</h2>

          <ProfileAvatarUpload />

          <input
            className="input"
            placeholder="Your Name"
            value={profile.name}
            onChange={(e) => updateField("name", e.target.value)}
          />
          <input
            className="input"
            placeholder="Profession / Title"
            value={profile.title}
            onChange={(e) => updateField("title", e.target.value)}
          />
          <textarea
            className="textarea"
            placeholder="Short bio..."
            value={profile.about}
            onChange={(e) => updateField("about", e.target.value)}
          />

          <button className="btn-primary" onClick={() => setStep(2)}>
            Next →
          </button>
        </div>
      )}

      {/* keep your other steps (skills, education, etc.) same as before */}
    </div>
  );
}
