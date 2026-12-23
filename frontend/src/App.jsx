import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// ================= USER PAGES =================

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import CompanySelection from "./Pages/CompanySelection";
import ResumeUpload from "./Pages/ResumeUpload";
import Interview from "./Pages/Interview";
import AIEvaluation from "./Pages/AIEvaluation";
import Report from "./Pages/Report";
import InterviewHistory from "./Pages/InterviewHistory";
import Profile from "./Pages/Profile";

// ================= ADMIN PAGES =================

import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import AdminUsers from "./admin/AdminUsers";
import AdminCompanies from "./admin/AdminCompanies";
import AdminInterviews from "./admin/AdminInterviews";
import AdminResumes from "./admin/AdminResumes";
import AdminQuestions from "./admin/AdminQuestions";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* ================= USER PAGES ================= */}

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />


        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* User Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />


        {/* ================= INTERVIEW FLOW ================= */}

        <Route
          path="/company-selection"
          element={<CompanySelection />}
        />

        <Route
          path="/resume-upload"
          element={<ResumeUpload />}
        />

        <Route
          path="/interview"
          element={<Interview />}
        />

        <Route
          path="/ai-evaluation"
          element={<AIEvaluation />}
        />


        {/* ================= REPORTS ================= */}

        <Route
          path="/report/:interviewId"
          element={<Report />}
        />

        <Route
          path="/interview-history"
          element={<InterviewHistory />}
        />


        {/* ================= PROFILE ================= */}

        <Route
          path="/profile"
          element={<Profile />}
        />


        {/* ================= ADMIN PAGES ================= */}

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
  path="/admin/dashboard"
  element={<AdminDashboard />}
/>
<Route
  path="/admin/users"
  element={<AdminUsers />}
/>

<Route
  path="/admin/companies"
  element={<AdminCompanies />}
/>

<Route
  path="/admin/interviews"
  element={<AdminInterviews />}
/>

<Route
  path="/admin/resumes"
  element={<AdminResumes />}
/>
<Route
  path="/admin/questions"
  element={<AdminQuestions />}
/>


        {/* ================= 404 ================= */}

        <Route
          path="*"
          element={

            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">

              <div className="text-center">

                <h1 className="text-6xl font-bold mb-4">
                  404
                </h1>

                <p className="text-slate-400 mb-6">
                  Page not found
                </p>

                <a
                  href="/"
                  className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl font-semibold"
                >
                  Go Home
                </a>

              </div>

            </div>

          }
        />

      </Routes>

    </BrowserRouter>

  );
}


export default App;