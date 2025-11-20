// src/utils/analyticsEngine.js
import { RAW_ANALYTICS, CHART_COLORS } from "../data/analyticsConfig";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  RadialLinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  RadialLinearScale,
  Tooltip,
  Legend
);

// Common options for all charts (dark neon theme)
export const baseChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: "#e5f5ff",
        font: { size: 11 },
      },
    },
    tooltip: {
      backgroundColor: "rgba(15,23,42,0.95)",
      borderColor: "rgba(148,163,184,0.6)",
      borderWidth: 1,
      padding: 10,
      titleFont: { size: 12, weight: "600" },
      bodyFont: { size: 11 },
      displayColors: true,
    },
  },
  scales: {
    x: {
      grid: {
        color: "rgba(15,23,42,0.8)",
      },
      ticks: {
        color: "#94a3b8",
        font: { size: 11 },
      },
    },
    y: {
      grid: {
        color: "rgba(15,23,42,0.8)",
      },
      ticks: {
        color: "#94a3b8",
        font: { size: 11 },
      },
    },
  },
};

// ---------- LINE CHART: Study activity (7 days) ----------
export function getStudyActivityLineConfig() {
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const minutes = RAW_ANALYTICS.dailyStudyMinutes;
  return {
    data: {
      labels,
      datasets: [
        {
          label: "Study minutes",
          data: minutes,
          borderColor: CHART_COLORS.devops,
          backgroundColor: "rgba(6,182,212,0.3)",
          fill: true,
          tension: 0.35,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
      ],
    },
    options: {
      ...baseChartOptions,
      scales: {
        ...baseChartOptions.scales,
        y: {
          ...baseChartOptions.scales.y,
          beginAtZero: true,
          suggestedMax: 120,
        },
      },
    },
  };
}

// ---------- DONUT / DOUGHNUT: Skill Focus ----------
export function getSkillFocusDonutConfig() {
  const labels = RAW_ANALYTICS.skillFocus.map((s) => s.label);
  const data = RAW_ANALYTICS.skillFocus.map((s) => s.value);
  const colors = [
    CHART_COLORS.devops,
    CHART_COLORS.aws,
    CHART_COLORS.os,
    "#0ea5e9",
  ];

  return {
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: colors.slice(0, data.length),
          borderColor: "rgba(15,23,42,1)",
          borderWidth: 2,
          hoverOffset: 8,
        },
      ],
    },
    options: {
      ...baseChartOptions,
      cutout: "60%",
      plugins: {
        ...baseChartOptions.plugins,
        legend: {
          position: "right",
          labels: {
            color: "#e5f5ff",
            usePointStyle: true,
            boxWidth: 8,
          },
        },
      },
    },
  };
}

// ---------- RADIAL / POLAR CHART: Category progress ----------
export function getCategoryRadialConfig() {
  const labels = ["DevOps", "AWS", "OS"];
  const values = [
    RAW_ANALYTICS.categoryProgress.devops,
    RAW_ANALYTICS.categoryProgress.aws,
    RAW_ANALYTICS.categoryProgress.os,
  ];
  const colors = [
    CHART_COLORS.devops,
    CHART_COLORS.aws,
    CHART_COLORS.os,
  ];

  return {
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: colors.map((c) => c + "aa"),
          borderColor: colors,
          borderWidth: 2,
        },
      ],
    },
    options: {
      ...baseChartOptions,
      scales: {
        r: {
          angleLines: { color: CHART_COLORS.subtleGrid },
          grid: { color: CHART_COLORS.subtleGrid },
          ticks: {
            color: "#94a3b8",
            backdropColor: "transparent",
            showLabelBackdrop: false,
            stepSize: 20,
          },
          suggestedMin: 0,
          suggestedMax: 100,
        },
      },
    },
  };
}

// ---------- HEATMAP DATA ----------
export function getHeatmapData() {
  return RAW_ANALYTICS.heatmap;
}
