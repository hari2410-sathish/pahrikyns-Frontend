import React from "react";

export default function ResetProfileButton() {
  const resetProfile = () => {
    localStorage.removeItem("userProfile");
    window.location.reload();
  };

  return (
    <button
      className="btn-danger"
      style={{ marginLeft: "10px" }}
      onClick={resetProfile}
    >
      🔄 Reset Profile Data
    </button>
  );
}
