// src/data/analyticsConfig.js

// Fake analytics source – later you can replace with API data.
export const RAW_ANALYTICS = {
  // per-day study hours (last 7 days)
  dailyStudyMinutes: [40, 55, 30, 70, 95, 60, 80],

  // per-category progress (%)
  categoryProgress: {
    devops: 72,
    aws: 54,
    os: 38,
  },

  // skill focus (%)
  skillFocus: [
    { label: "DevOps", value: 50 },
    { label: "Cloud", value: 30 },
    { label: "Linux", value: 20 },
  ],

  // heatmap: 4 weeks × 7 days (0-4 intensity)
  heatmap: Array.from({ length: 28 }, (_, i) => ({
    id: i,
    intensity: (i * 9) % 5,
  })),

  // per-tool lesson completion (for all categories)
  toolCompletion: [
    { tool: "Git", category: "DevOps", completed: 10, total: 20 },
    { tool: "Docker", category: "DevOps", completed: 8, total: 15 },
    { tool: "Jenkins", category: "DevOps", completed: 6, total: 12 },

    { tool: "EC2", category: "AWS", completed: 5, total: 10 },
    { tool: "S3", category: "AWS", completed: 4, total: 8 },
    { tool: "IAM", category: "AWS", completed: 3, total: 7 },

    { tool: "Linux Basics", category: "OS", completed: 7, total: 14 },
    { tool: "Ubuntu", category: "OS", completed: 2, total: 6 },
  ],
};

// Colors – keep in sync with your neon theme
export const CHART_COLORS = {
  devops: "#06b6d4",
  aws: "#7c3aed",
  os: "#22c55e",
  subtleGrid: "rgba(148,163,184,0.25)",
};
