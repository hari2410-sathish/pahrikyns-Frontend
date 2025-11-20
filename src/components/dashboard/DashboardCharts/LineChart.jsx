// src/components/dashboard/DashboardCharts/LineChart.jsx
import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function LineChart({ data }) {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: { color: "#fff" },
      },
    },
    scales: {
      x: {
        ticks: { color: "#e5e7eb" },
        grid: { color: "rgba(148,163,184,0.25)" },
      },
      y: {
        ticks: { color: "#e5e7eb" },
        grid: { color: "rgba(148,163,184,0.18)" },
      },
    },
  };

  return <Line data={data} options={options} />;
}
