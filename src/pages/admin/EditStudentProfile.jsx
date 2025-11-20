import React, { useEffect, useState } from "react";
import "../../styles/profile.css";

export default function EditStudentProfile({ student, onSave }) {
  const [data, setData] = useState(student);

  useEffect(() => {
    setData(student);
  }, [student]);

  const update = (field, value) => {
    setData({ ...data, [field]: value });
  };

  const save = () => {
    onSave(data);
    alert("Profile updated successfully");
  };

  return (
    <div className="profile-wrapper">
      <h2 className="profile-title-label">Edit Student Profile</h2>

      <div className="profile-card neon-border-animated">
        <h2>Basic Info</h2>
        <input
          className="input-lg"
          placeholder="Full Name"
          value={data.name}
          onChange={(e) => update("name", e.target.value)}
        />
        <input
          className="input-md"
          placeholder="Role / Title"
          value={data.title}
          onChange={(e) => update("title", e.target.value)}
        />
        <textarea
          className="textarea-md"
          placeholder="About"
          value={data.about}
          onChange={(e) => update("about", e.target.value)}
        />

        <button className="btn-primary" onClick={save}>
          Save Changes (Admin)
        </button>
      </div>
    </div>
  );
}
