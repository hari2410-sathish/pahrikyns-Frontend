// src/components/dashboard/DashboardCharts/RadialChart.jsx

import React from "react";
import { PolarArea } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export default function RadialChart({ labels = [], values = [] }) {
  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "rgba(59,130,246,0.7)",   // Blue
          "rgba(16,185,129,0.7)",   // Green
          "rgba(244,63,94,0.7)",    // Red
          "rgba(249,115,22,0.7)"    // Orange
        ],
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.2)",
        hoverBorderColor: "#fff",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: { color: "#fff" },
      },
    },
    scales: {
      r: {
        ticks: { display: false },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
    animation: {
      duration: 900,
      easing: "easeOutQuart",
    },
  };

  return <PolarArea data={chartData} options={options} />;
}
