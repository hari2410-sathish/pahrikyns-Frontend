// src/App.jsx
import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import "./index.css";
import "./styles/dashboard.css";

// ------------------ LAYOUT ------------------
import NavBar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";
import ProtectedAdminRoute from "./routes/ProtectedAdminRoute";

// ------------------ HOME ------------------
import Home from "./pages/home/Home";
import Courses from "./pages/home/Courses";
import CoursesList from "./pages/home/CoursesList";
import CourseDetail from "./pages/home/CourseDetail";

// ------------------ AUTH ------------------
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// ------------------ USER DASHBOARD ------------------
import Dashboard from "./pages/dashboard/Dashboard";
import MyCourses from "./pages/dashboard/MyCourses";
import ViewProfile from "./pages/dashboard/ViewProfile";
import AccountSettings from "./pages/dashboard/AccountSettings";
import SignOut from "./pages/dashboard/SignOut";

// ------------------ LEARNING PAGES ------------------
import CourseTools from "./pages/courses/CourseTools";
import LessonList from "./pages/lessons/LessonList";
import LessonPage from "./pages/lessons/LessonPage";
import LessonViewer from "./pages/lessons/LessonViewer";
import MockTest from "./pages/lessons/MockTest";
import ProjectPage from "./pages/lessons/ProjectPage";
import ToolCourse from "./pages/lessons/ToolCourse";

// ------------------ ADMIN ------------------
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";

import ManageCourses from "./pages/admin/ManageCourses";
import AddCourse from "./pages/admin/AddCourse";
import EditCourse from "./pages/admin/EditCourse";

import ManageLessons from "./pages/admin/ManageLessons";
import AddLesson from "./pages/admin/AddLesson";
import EditLesson from "./pages/admin/EditLesson";

import ManageTests from "./pages/admin/ManageTests";
import AddTest from "./pages/admin/AddTest";
import EditTest from "./pages/admin/EditTest";
import ViewTest from "./pages/admin/ViewTest";
import TakeTest from "./pages/admin/TakeTest";
import TestResult from "./pages/admin/TestResult";
import Projects from "./pages/admin/Projects";

// 🔥 Student Profile (Admin View)
import StudentProfileAdmin from "./pages/admin/StudentProfileAdmin";

import ProfileATS from "./pages/dashboard/ProfileATS";



// ------------------ PAGE WRAPPER ------------------
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      style={{ minHeight: "calc(100vh - 160px)" }}
    >
      {children}
    </motion.div>
  );
}


// ------------------ PARTICLES ------------------
function NeonParticles({ count = 28 }) {
  const particles = React.useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 4 + Math.random() * 6,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 6,
        opacity: 0.45 + Math.random() * 0.5,
      })),
    [count]
  );

  return (
    <div className="neon-particles">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}


// ------------------ APP ------------------
export default function App() {
  const location = useLocation();

  return (
    <>
      <NeonParticles count={28} />
      <NavBar />

      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>

          {/* PUBLIC ROUTES */}
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/courses" element={<PageWrapper><Courses /></PageWrapper>} />
          <Route path="/courses/list" element={<PageWrapper><CoursesList /></PageWrapper>} />
          <Route path="/courses/detail/:id" element={<PageWrapper><CourseDetail /></PageWrapper>} />

          {/* AUTH */}
          <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />

          {/* USER DASHBOARD */}
          <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="/dashboard/profile" element={<PageWrapper><ViewProfile /></PageWrapper>} />
          <Route path="/dashboard/profile/setup" element={<PageWrapper><ViewProfile /></PageWrapper>} />
          <Route path="/dashboard/settings" element={<PageWrapper><AccountSettings /></PageWrapper>} />
          <Route path="/dashboard/signout" element={<PageWrapper><SignOut /></PageWrapper>} />

          {/* COURSE FLOW */}
          <Route path="/courses/:category" element={<PageWrapper><CourseTools /></PageWrapper>} />
          <Route path="/courses/:category/:tool" element={<PageWrapper><LessonList /></PageWrapper>} />
          <Route path="/courses/:category/:tool/:lessonId" element={<PageWrapper><LessonPage /></PageWrapper>} />
          <Route path="/viewer" element={<PageWrapper><LessonViewer /></PageWrapper>} />

          {/* ADMIN LOGIN */}
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<PageWrapper><AdminLogin /></PageWrapper>} />

          {/* 🔥 ADMIN PROTECTED ROUTES */}
          <Route
            path="/admin/*"
            element={<ProtectedAdminRoute><AdminLayout /></ProtectedAdminRoute>}
          >
            <Route path="dashboard" element={<PageWrapper><AdminDashboard /></PageWrapper>} />

            {/* COURSES */}
            <Route path="manage-courses" element={<PageWrapper><ManageCourses /></PageWrapper>} />
            <Route path="add-course" element={<PageWrapper><AddCourse /></PageWrapper>} />
            <Route path="edit-course/:id" element={<PageWrapper><EditCourse /></PageWrapper>} />

            {/* LESSONS */}
            <Route path="manage-lessons/:courseId" element={<PageWrapper><ManageLessons /></PageWrapper>} />
            <Route path="add-lesson/:courseId" element={<PageWrapper><AddLesson /></PageWrapper>} />
            <Route path="edit-lesson/:courseId/:lessonId" element={<PageWrapper><EditLesson /></PageWrapper>} />

            {/* TESTS */}
            <Route path="mcq-tests" element={<PageWrapper><ManageTests /></PageWrapper>} />
            <Route path="add-test" element={<PageWrapper><AddTest /></PageWrapper>} />
            <Route path="edit-test/:id" element={<PageWrapper><EditTest /></PageWrapper>} />
            <Route path="view-test/:id" element={<PageWrapper><ViewTest /></PageWrapper>} />
            <Route path="take-test/:id" element={<PageWrapper><TakeTest /></PageWrapper>} />
            <Route path="test-result/:resultId" element={<PageWrapper><TestResult /></PageWrapper>} />

            {/* 🔥 STUDENT PROFILE (ADMIN VIEW FIXED) */}
            <Route path="students/profile" element={<PageWrapper><StudentProfileAdmin /></PageWrapper>} />
             <Route
  path="/dashboard/profile/ats"
  element={
    <PageWrapper>
      <ProfileATS />
    </PageWrapper>
  }
/>
 
            {/* PROJECTS */}
            <Route path="projects" element={<PageWrapper><Projects /></PageWrapper>} />

          </Route>

        </Routes>
      </AnimatePresence>

      <Footer />
    </>
  );
}
