import React, { createContext, useContext, useState, useEffect } from "react";

const UserProfileContext = createContext();

export function UserProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("userProfile");

    return saved
      ? JSON.parse(saved)
      : {
          name: "",
          title: "",
          about: "",
          avatar: "",

          // REQUIRED ARRAYS — prevent undefined errors
          skills: [],
          badges: [],
          projects: [],
          education: [],
          experience: [],

          social: {
            linkedin: "",
            github: "",
            portfolio: "",
            githubUsername: "",
            leetcodeUsername: "",
          },
        };
  });

  // 🔥 Auto save to localStorage
  useEffect(() => {
    localStorage.setItem("userProfile", JSON.stringify(profile));
  }, [profile]);

  return (
    <UserProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(UserProfileContext);
}
