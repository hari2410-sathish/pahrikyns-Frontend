// src/pages/dashboard/Dashboard.jsx
import React, { useState, useMemo } from "react";

import Sidebar from "../../components/dashboard/DashboardSidebar";
import TopBar from "../../components/dashboard/TopBar";
import StatCard from "../../components/dashboard/StatCard";
import CourseProgressList from "../../components/dashboard/CourseProgressList";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import UpcomingLessons from "../../components/dashboard/UpcomingLessons";
import UserProfileCard from "../../components/dashboard/UserProfileCard";
import ProgressCard from "../../components/dashboard/ProgressCard";
import NotificationCard from "../../components/dashboard/NotificationCard";

import RadialChart from "../../components/dashboard/DashboardCharts/RadialChart";
import LineChart from "../../components/dashboard/DashboardCharts/LineChart";
import DonutChart from "../../components/dashboard/DashboardCharts/DonutChart";
import Heatmap from "../../components/dashboard/DashboardCharts/Heatmap";

import Fuse from "fuse.js";

export default function Dashboard() {
  const [search, setSearch] = useState("");

  // ------------------------------------------------
  // COURSE DATA (left bottom list)
  // ------------------------------------------------
  const courses = [
    { title: "Docker & Kubernetes", status: "In progress", percent: 70 },
    { title: "AWS Cloud Practitioner", status: "In progress", percent: 30 },
    { title: "Linux Fundamentals", status: "Completed", percent: 100 },
    { title: "Jenkins CI/CD", status: "Completed", percent: 100 },
    { title: "Terraform Infra as Code", status: "Not Started", percent: 0 },
  ];

  // Notifications mock
  const notifications = [
    { title: "New lesson added: Docker Swarm", time: "10 min ago" },
    { title: "Completed: Git Branching", time: "2 days ago" },
    { title: "New badge unlocked: DevOps Starter!", time: "3 days ago" },
    { title: "AWS CloudWatch updated lessons", time: "1 week ago" },
  ];

  // ------------------------------------------------
  // Fuzzy search just for CourseProgressList
  // (TopBar has its own global search)
  // ------------------------------------------------
  const fuse = useMemo(
    () =>
      new Fuse(courses, {
        keys: ["title"],
        threshold: 0.45,
      }),
    [courses]
  );

  const filteredCourses = search
    ? fuse.search(search).map((r) => r.item)
    : courses;

  // ------------------------------------------------
  // CHART DATA (goes into chart components)
  // ------------------------------------------------

  // 1) Radial / Polar Area – Skill distribution
  const chartDataRadial = {
    labels: ["Docker", "AWS", "Linux", "Jenkins"],
    values: [70, 40, 85, 55],
  };

  // 2) Line chart – weekly study trend
  const chartDataLine = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Study minutes",
        data: [40, 55, 35, 60, 80, 45, 30],
        borderColor: "rgba(6,182,212,1)",
        backgroundColor: "rgba(6,182,212,0.2)",
        pointRadius: 3,
        tension: 0.35,
        fill: true,
      },
    ],
  };

  // 3) Donut chart – completion breakdown
  const chartDataDonut = {
    labels: ["Completed", "In progress", "Not started"],
    datasets: [
      {
        data: [12, 5, 3],
        backgroundColor: [
          "rgba(34,197,94,0.9)",   // green
          "rgba(56,189,248,0.9)",  // cyan
          "rgba(148,163,184,0.9)", // gray
        ],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="dashboard-root">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        {/* TOP BAR (search + continue learning) */}
        {/* Note: TopBar can call setSearch via props if you wire it */}
        <TopBar onSearch={setSearch} />

        {/* KPI CARDS */}
        <section className="dashboard-grid-kpi">
          <StatCard title="Courses Enrolled" value="12" />
          <StatCard title="Lessons Completed" value="87" />
          <StatCard title="Certificates" value="4" />
          <StatCard title="Study Hours" value="42h" />
        </section>

        {/* CHARTS ROW */}
        <section className="dashboard-grid-charts">
          {/* RADIAL / POLAR AREA */}
          <div className="stat-card">
            <div className="widget-header">
              <h3>Skill Distribution</h3>
            </div>
            <div style={{ height: 260 }}>
              {/* RadialChart expects: data={{ labels, values }} */}
              <RadialChart data={chartDataRadial} />
            </div>
          </div>

          {/* LINE CHART */}
          <div className="stat-card">
            <div className="widget-header">
              <h3>Weekly Study Trend</h3>
            </div>
            <div style={{ height: 260 }}>
              {/* LineChart expects: data={chartJsDataObject} */}
              <LineChart data={chartDataLine} />
            </div>
          </div>

          {/* DONUT CHART */}
          <div className="stat-card">
            <div className="widget-header">
              <h3>Course Completion</h3>
            </div>
            <div style={{ height: 260, display: "flex", alignItems: "center" }}>
              {/* DonutChart expects: data={chartJsDataObject} */}
              <DonutChart data={chartDataDonut} />
            </div>
          </div>
        </section>

        {/* HEATMAP + GOALS / PROGRESS CARD */}
        <section className="dashboard-grid-heat">
          <Heatmap />
          <ProgressCard />
        </section>

        {/* COURSE LIST + ACTIVITY + UPCOMING + PROFILE + NOTIFICATIONS */}
        <section className="dashboard-grid-bottom">
          <div className="dashboard-grid-bottom-left">
            <CourseProgressList courses={filteredCourses} />
            <ActivityFeed />
          </div>

          <div className="dashboard-grid-bottom-right">
            <UpcomingLessons />
            <UserProfileCard />
            <NotificationCard notifications={notifications} />
          </div>
        </section>
      </main>
    </div>
  );
}
