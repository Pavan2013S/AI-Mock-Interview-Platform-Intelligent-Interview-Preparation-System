import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {

  const navigate = useNavigate();

  // =========================
  // COMPANY INTERVIEW
  // =========================

  const startCompanyInterview = () => {

    localStorage.setItem("interviewMode", "company");

    // Remove old company selection
    localStorage.removeItem("selectedCompany");

    navigate("/company-selection");
  };


  // =========================
  // RESUME ANALYSIS INTERVIEW
  // =========================

  const startResumeInterview = () => {

    localStorage.setItem("interviewMode", "resume");

    // Resume mode does not need a company
    localStorage.removeItem("selectedCompany");

    navigate("/resume-upload");
  };


  // =========================
  // LOGOUT
  // =========================

  const logout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("userId");
    localStorage.removeItem("isLoggedIn");

    localStorage.removeItem("interviewMode");
    localStorage.removeItem("selectedCompany");
    localStorage.removeItem("uploadedResume");
    localStorage.removeItem("currentInterview");
    localStorage.removeItem("interviewResult");

    navigate("/login");
  };


  return (

    <div className="min-h-screen bg-slate-950 text-white">


      {/* ================= NAVBAR ================= */}

      <nav className="border-b border-slate-800 bg-slate-900">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">


          {/* LOGO */}

          <Link
            to="/dashboard"
            className="flex items-center gap-3"
          >

            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">
              AI
            </div>


            <div>

              <h1 className="font-bold text-lg">
                AI Mock Interview
              </h1>

              <p className="text-xs text-slate-400">
                Interview Preparation Platform
              </p>

            </div>

          </Link>


          {/* NAVIGATION */}

          <div className="flex items-center gap-4">

            <Link
              to="/profile"
              className="text-slate-300 hover:text-white transition"
            >
              Profile
            </Link>


            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition"
            >
              Logout
            </button>

          </div>

        </div>

      </nav>


      {/* ================= MAIN ================= */}

      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* ================= WELCOME ================= */}

        <div className="mb-10">

          <p className="text-indigo-400 font-medium mb-2">
            Welcome back 👋
          </p>


          <h2 className="text-4xl font-bold mb-3">
            Prepare for Your Next Interview
          </h2>


          <p className="text-slate-400 max-w-2xl">

            Practice interviews with AI, analyze your resume,
            prepare for specific companies and track your
            interview performance.

          </p>

        </div>


        {/* ================================================= */}
        {/* INTERVIEW MODE SELECTION                          */}
        {/* ================================================= */}

        <section className="mb-12">


          <div className="mb-6">

            <h3 className="text-2xl font-bold mb-2">
              Choose Your Interview Type
            </h3>


            <p className="text-slate-400">
              Select the type of interview you want to practice.
            </p>

          </div>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">


            {/* ============================= */}
            {/* COMPANY SELECTED INTERVIEW     */}
            {/* ============================= */}

            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8">


              <div className="flex items-start justify-between mb-6">

                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-3xl">
                  🏢
                </div>


                <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                  Company Based
                </span>

              </div>


              <h3 className="text-2xl font-bold mb-3">
                Company Selected Interview
              </h3>


              <p className="text-indigo-100 mb-6">

                Select a company such as Google, Amazon, Microsoft,
                TCS or Infosys and practice an interview tailored
                for that company.

              </p>


              <div className="space-y-2 mb-7 text-sm text-indigo-100">

                <p>✓ Select your target company</p>

                <p>✓ Upload your resume</p>

                <p>✓ Get company-focused questions</p>

                <p>✓ Receive AI-powered evaluation</p>

              </div>


              <button
                onClick={startCompanyInterview}
                className="w-full bg-white text-indigo-700 py-3 rounded-xl font-semibold hover:bg-slate-100 transition"
              >
                Start Company Interview →
              </button>

            </div>


            {/* ============================= */}
            {/* RESUME ANALYSIS INTERVIEW      */}
            {/* ============================= */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-indigo-500 transition">


              <div className="flex items-start justify-between mb-6">

                <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-3xl">
                  📄
                </div>


                <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-sm">
                  Resume Based
                </span>

              </div>


              <h3 className="text-2xl font-bold mb-3">
                Resume Analysis Interview
              </h3>


              <p className="text-slate-400 mb-6">

                Upload your resume and let the AI analyze your
                skills, education and experience before generating
                personalized interview questions.

              </p>


              <div className="space-y-2 mb-7 text-sm text-slate-400">

                <p>✓ Upload your resume</p>

                <p>✓ AI analyzes your skills</p>

                <p>✓ Questions based on your resume</p>

                <p>✓ Receive AI-powered evaluation</p>

              </div>


              <button
                onClick={startResumeInterview}
                className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl font-semibold transition"
              >
                Analyze Resume & Start →
              </button>

            </div>


          </div>

        </section>


        {/* ============================= */}
        {/* DASHBOARD CARDS               */}
        {/* ============================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">


          {/* RESUME */}

          <Link
            to="/resume-upload"
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition"
          >

            <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-5">
              📄
            </div>


            <h3 className="text-xl font-semibold mb-2">
              Resume
            </h3>


            <p className="text-slate-400 text-sm">
              Upload and manage your resume.
            </p>

          </Link>


          {/* INTERVIEW HISTORY */}

          <Link
            to="/interview-history"
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition"
          >

            <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-5">
              📊
            </div>


            <h3 className="text-xl font-semibold mb-2">
              Interview History
            </h3>


            <p className="text-slate-400 text-sm">
              View your previous mock interviews.
            </p>

          </Link>


          {/* REPORTS */}

          <Link
            to="/report"
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition"
          >

            <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mb-5">
              📈
            </div>


            <h3 className="text-xl font-semibold mb-2">
              Reports
            </h3>


            <p className="text-slate-400 text-sm">
              Check your interview scores and feedback.
            </p>

          </Link>


          {/* PROFILE */}

          <Link
            to="/profile"
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition"
          >

            <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-5">
              👤
            </div>


            <h3 className="text-xl font-semibold mb-2">
              Profile
            </h3>


            <p className="text-slate-400 text-sm">
              View and update your profile.
            </p>

          </Link>

        </div>


        {/* ============================= */}
        {/* HOW IT WORKS                  */}
        {/* ============================= */}

        <section>

          <h3 className="text-2xl font-bold mb-6">
            How It Works
          </h3>


          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">


            {/* STEP 01 */}

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

              <div className="text-indigo-400 text-2xl font-bold mb-3">
                01
              </div>


              <h4 className="font-semibold mb-2">
                Choose Interview Type
              </h4>


              <p className="text-sm text-slate-400">

                Choose between a company-focused interview
                or resume analysis interview.

              </p>

            </div>


            {/* STEP 02 */}

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

              <div className="text-indigo-400 text-2xl font-bold mb-3">
                02
              </div>


              <h4 className="font-semibold mb-2">
                Select Company / Upload Resume
              </h4>


              <p className="text-sm text-slate-400">

                Select your target company or upload your resume
                for AI analysis.

              </p>

            </div>


            {/* STEP 03 */}

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

              <div className="text-indigo-400 text-2xl font-bold mb-3">
                03
              </div>


              <h4 className="font-semibold mb-2">
                Take Interview
              </h4>


              <p className="text-sm text-slate-400">

                Answer AI-generated questions based on your
                selected interview mode.

              </p>

            </div>


            {/* STEP 04 */}

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

              <div className="text-indigo-400 text-2xl font-bold mb-3">
                04
              </div>


              <h4 className="font-semibold mb-2">
                Get AI Report
              </h4>


              <p className="text-sm text-slate-400">

                Receive your score, feedback and improvement
                suggestions.

              </p>

            </div>


          </div>

        </section>


      </main>

    </div>

  );

}