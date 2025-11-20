// src/components/profile/ProfileAvatarUpload.jsx
import React, { useRef } from "react";
import { useProfile } from "../../contexts/UserProfileContext";

export default function ProfileAvatarUpload() {
  const { profile, setProfile } = useProfile();
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile({ ...profile, avatar: reader.result }); // base64 string
    };
    reader.readAsDataURL(file);
  };

  const initials =
    profile.name && profile.name.trim().length
      ? profile.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
      : "ST";

  return (
    <div className="avatar-upload">
      <div
        className="avatar-circle"
        onClick={() => inputRef.current?.click()}
      >
        {profile.avatar ? (
          <img src={profile.avatar} alt="Avatar" className="avatar-img" />
        ) : (
          <span className="avatar-initials">{initials}</span>
        )}
      </div>
      <button
        type="button"
        className="avatar-upload-btn"
        onClick={() => inputRef.current?.click()}
      >
        Upload Photo
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </div>
  );
}
