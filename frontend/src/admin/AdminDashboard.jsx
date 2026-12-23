import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {

  const navigate = useNavigate();

  const [adminMessage, setAdminMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Dashboard statistics
  const [stats, setStats] = useState({
    users: 0,
    companies: 0,
    interviews: 0,
    resumes: 0,
  });


  // ================= LOAD DASHBOARD =================

  useEffect(() => {

    // Get admin status
    axios
      .get("http://localhost:8080/api/admin/dashboard")
      .then((response) => {

        console.log("Admin response:", response.data);

        setAdminMessage(response.data);

      })
      .catch((error) => {

        console.error("Admin dashboard error:", error);

        setError("Unable to connect to admin backend.");

      });


    // Get statistics
    axios
      .get("http://localhost:8080/api/admin/stats")
      .then((response) => {

        console.log("Admin stats:", response.data);

        setStats({
          users: response.data.users || 0,
          companies: response.data.companies || 0,
          interviews: response.data.interviews || 0,
          resumes: response.data.resumes || 0,
        });

      })
      .catch((error) => {

        console.error("Stats error:", error);

        setError("Unable to load dashboard statistics.");

      })
      .finally(() => {

        setLoading(false);

      });

  }, []);


  // ================= LOGOUT =================

  const logout = () => {

    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("admin");

    navigate("/admin-login");

  };


  return (

    <div className="min-h-screen bg-slate-950 text-white">


      {/* ================= NAVBAR ================= */}

      <nav className="border-b border-slate-800 bg-slate-900">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">


          {/* LOGO */}

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">
              AI
            </div>

            <div>

              <h1 className="font-bold text-lg">
                AI Mock Interview
              </h1>

              <p className="text-xs text-slate-400">
                Admin Panel
              </p>

            </div>

          </div>


          {/* ADMIN */}

          <div className="flex items-center gap-5">

            <div className="hidden sm:block text-right">

              <p className="text-sm font-semibold">
                Administrator
              </p>

              <p className="text-xs text-slate-400">
                System Admin
              </p>

            </div>


            <div className="w-10 h-10 bg-indigo-500/20 border border-indigo-500/30 rounded-full flex items-center justify-center">
              👤
            </div>


            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-lg text-sm font-medium transition"
            >
              Logout
            </button>

          </div>

        </div>

      </nav>


      {/* ================= MAIN ================= */}

      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* HEADER */}

        <div className="mb-10">

          <p className="text-indigo-400 font-medium mb-2">
            Administration
          </p>

          <h2 className="text-4xl font-bold mb-3">
            Admin Dashboard
          </h2>

          <p className="text-slate-400 max-w-2xl">
            Manage users, companies, interviews, questions and
            the AI Mock Interview platform from one place.
          </p>

        </div>


        {/* ================= BACKEND STATUS ================= */}

        <div className="mb-8">

          {loading && (

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">

              <p className="text-slate-400">
                Connecting to backend...
              </p>

            </div>

          )}


          {!loading && !error && (

            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">

              <div className="flex items-center gap-3">

                <div className="w-3 h-3 bg-green-500 rounded-full"></div>

                <div>

                  <p className="text-green-400 font-medium">
                    Backend Connected
                  </p>

                  <p className="text-sm text-slate-400">
                    {adminMessage || "Admin backend is working."}
                  </p>

                </div>

              </div>

            </div>

          )}


          {!loading && error && (

            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">

              <p className="text-red-400">
                {error}
              </p>

            </div>

          )}

        </div>


        {/* ================= STATISTICS ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">


          {/* USERS */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between mb-5">

              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-2xl">
                👥
              </div>

              <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                Users
              </span>

            </div>

            <p className="text-slate-400 text-sm mb-1">
              Total Users
            </p>

            <h3 className="text-3xl font-bold">
              {stats.users}
            </h3>

            <p className="text-xs text-slate-500 mt-2">
              Registered users
            </p>

          </div>


          {/* COMPANIES */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between mb-5">

              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-2xl">
                🏢
              </div>

              <span className="text-xs text-purple-400 bg-purple-500/10 px-2 py-1 rounded-full">
                Companies
              </span>

            </div>

            <p className="text-slate-400 text-sm mb-1">
              Total Companies
            </p>

            <h3 className="text-3xl font-bold">
              {stats.companies}
            </h3>

            <p className="text-xs text-slate-500 mt-2">
              Available companies
            </p>

          </div>


          {/* INTERVIEWS */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between mb-5">

              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-2xl">
                🎯
              </div>

              <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                Interviews
              </span>

            </div>

            <p className="text-slate-400 text-sm mb-1">
              Total Interviews
            </p>

            <h3 className="text-3xl font-bold">
              {stats.interviews}
            </h3>

            <p className="text-xs text-slate-500 mt-2">
              Created interviews
            </p>

          </div>


          {/* RESUMES */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between mb-5">

              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-2xl">
                📄
              </div>

              <span className="text-xs text-orange-400 bg-orange-500/10 px-2 py-1 rounded-full">
                Resumes
              </span>

            </div>

            <p className="text-slate-400 text-sm mb-1">
              Uploaded Resumes
            </p>

            <h3 className="text-3xl font-bold">
              {stats.resumes}
            </h3>

            <p className="text-xs text-slate-500 mt-2">
              Resume documents
            </p>

          </div>

        </div>


        {/* ================= MANAGEMENT ================= */}

        <div className="mb-10">

          <h3 className="text-2xl font-bold mb-6">
            Management
          </h3>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


            {/* USERS */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 hover:border-indigo-500 transition">

              <div className="w-14 h-14 bg-indigo-500/10 rounded-xl flex items-center justify-center text-2xl mb-5">
                👥
              </div>

              <h4 className="text-xl font-bold mb-2">
                Manage Users
              </h4>

              <p className="text-slate-400 text-sm mb-6">
                View registered users and manage their accounts.
              </p>

              <button
                onClick={() => navigate("/admin/users")}
                className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl font-semibold transition"
              >
                Manage Users →
              </button>

            </div>


            {/* COMPANIES */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 hover:border-purple-500 transition">

              <div className="w-14 h-14 bg-purple-500/10 rounded-xl flex items-center justify-center text-2xl mb-5">
                🏢
              </div>

              <h4 className="text-xl font-bold mb-2">
                Manage Companies
              </h4>

              <p className="text-slate-400 text-sm mb-6">
                Add, update or remove companies available
                for interviews.
              </p>

              <button
                onClick={() => navigate("/admin/companies")}
                className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition"
              >
                Manage Companies →
              </button>

            </div>


            {/* QUESTIONS */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 hover:border-yellow-500 transition">

              <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center text-2xl mb-5">
                ❓
              </div>

              <h4 className="text-xl font-bold mb-2">
                Question Management
              </h4>

              <p className="text-slate-400 text-sm mb-6">
                Add, update and delete questions used for
                company-based interviews.
              </p>

              <button
                onClick={() => navigate("/admin/questions")}
                className="w-full bg-yellow-600 hover:bg-yellow-700 py-3 rounded-xl font-semibold transition"
              >
                Manage Questions →
              </button>

            </div>


            {/* INTERVIEWS */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 hover:border-green-500 transition">

              <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center text-2xl mb-5">
                🎯
              </div>

              <h4 className="text-xl font-bold mb-2">
                Interview Management
              </h4>

              <p className="text-slate-400 text-sm mb-6">
                Monitor interview activity and performance
                across the platform.
              </p>

              <button
                onClick={() => navigate("/admin/interviews")}
                className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold transition"
              >
                View Interviews →
              </button>

            </div>


            {/* RESUMES */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 hover:border-orange-500 transition">

              <div className="w-14 h-14 bg-orange-500/10 rounded-xl flex items-center justify-center text-2xl mb-5">
                📄
              </div>

              <h4 className="text-xl font-bold mb-2">
                Resume Management
              </h4>

              <p className="text-slate-400 text-sm mb-6">
                View uploaded resumes and manage resume
                information.
              </p>

              <button
                onClick={() => navigate("/admin/resumes")}
                className="w-full bg-orange-600 hover:bg-orange-700 py-3 rounded-xl font-semibold transition"
              >
                Manage Resumes →
              </button>

            </div>

          </div>

        </div>


        {/* ================= QUICK ACTIONS ================= */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mb-10">

          <h3 className="text-xl font-bold mb-6">
            Quick Actions
          </h3>

          <div className="flex flex-wrap gap-4">

            <button
              onClick={() => navigate("/admin/questions")}
              className="bg-yellow-600 hover:bg-yellow-700 px-5 py-3 rounded-xl font-semibold"
            >
              + Add Question
            </button>

            <button
              onClick={() => navigate("/admin/companies")}
              className="bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-xl font-semibold"
            >
              + Add Company
            </button>

            <button
              onClick={() => navigate("/admin/users")}
              className="bg-indigo-600 hover:bg-indigo-700 px-5 py-3 rounded-xl font-semibold"
            >
              View Users
            </button>

          </div>

        </div>


        {/* ================= RECENT ACTIVITY ================= */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

          <div className="flex items-center justify-between mb-6">

            <div>

              <h3 className="text-xl font-bold">
                Recent Activity
              </h3>

              <p className="text-sm text-slate-400 mt-1">
                Latest activity on the platform
              </p>

            </div>

            <span className="text-xs text-slate-500">
              Database
            </span>

          </div>


          <div className="space-y-4">

            <div className="flex items-center gap-4 bg-slate-950 rounded-xl p-4">

              <div className="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center">
                👤
              </div>

              <div className="flex-1">

                <p className="text-sm font-medium">
                  User registrations
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Total registered users: {stats.users}
                </p>

              </div>

            </div>


            <div className="flex items-center gap-4 bg-slate-950 rounded-xl p-4">

              <div className="w-10 h-10 bg-purple-500/10 rounded-full flex items-center justify-center">
                🏢
              </div>

              <div className="flex-1">

                <p className="text-sm font-medium">
                  Companies
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Total companies: {stats.companies}
                </p>

              </div>

            </div>


            <div className="flex items-center gap-4 bg-slate-950 rounded-xl p-4">

              <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center">
                🎯
              </div>

              <div className="flex-1">

                <p className="text-sm font-medium">
                  Interviews
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Total interviews: {stats.interviews}
                </p>

              </div>

            </div>


            <div className="flex items-center gap-4 bg-slate-950 rounded-xl p-4">

              <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center">
                ❓
              </div>

              <div className="flex-1">

                <p className="text-sm font-medium">
                  Question Bank
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Manage questions for company-based interviews.
                </p>

              </div>

              <button
                onClick={() => navigate("/admin/questions")}
                className="text-yellow-400 text-sm hover:text-yellow-300"
              >
                Manage →
              </button>

            </div>

          </div>

        </div>


        {/* FOOTER */}

        <div className="mt-10 text-center">

          <p className="text-xs text-slate-600">
            AI Mock Interview • Administrator Panel
          </p>

        </div>

      </main>

    </div>
  );
}