import { useNavigate } from "react-router-dom";

import {
  BrainCircuit,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Target,
  BarChart3,
  Users,
} from "lucide-react";


export default function Home() {

  const navigate = useNavigate();


  return (

    <div className="min-h-screen bg-slate-950 text-white">


      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="border-b border-slate-800 bg-slate-950/95">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">


          {/* LOGO */}

          <div
            className="flex cursor-pointer items-center gap-3"
            onClick={() => navigate("/")}
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">

              <BrainCircuit size={23} />

            </div>


            <div>

              <h1 className="text-lg font-bold">
                InterviewAI
              </h1>

              <p className="text-xs text-slate-400">
                AI Mock Interview Platform
              </p>

            </div>

          </div>


          {/* NAVIGATION */}

          <div className="hidden items-center gap-8 md:flex">

            <button
              onClick={() => navigate("/")}
              className="text-sm text-slate-300 hover:text-white"
            >
              Home
            </button>


            <button
              onClick={() => navigate("/login")}
              className="text-sm text-slate-300 hover:text-white"
            >
              Login
            </button>


            <button
              onClick={() => navigate("/register")}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium hover:bg-blue-700"
            >
              Get Started
            </button>

          </div>

        </div>

      </nav>



      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid items-center gap-14 lg:grid-cols-2">


          {/* LEFT */}

          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">

              <Sparkles size={16} />

              AI-Powered Interview Preparation

            </div>


            <h1 className="text-5xl font-bold leading-tight md:text-6xl">

              Prepare Smarter.

              <span className="block text-blue-500">
                Interview Better.
              </span>

            </h1>


            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">

              Practice realistic mock interviews with AI, receive
              intelligent feedback, and improve your technical and
              communication skills before the real interview.

            </p>


            {/* BUTTONS */}

            <div className="mt-8 flex flex-wrap gap-4">


              <button
                onClick={() => navigate("/register")}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold transition hover:bg-blue-700"
              >

                Start Your Journey

                <ArrowRight size={18} />

              </button>


              <button
                onClick={() => navigate("/login")}
                className="rounded-xl border border-slate-700 px-7 py-3.5 font-semibold text-slate-200 hover:bg-slate-900"
              >
                Sign In
              </button>

            </div>


            {/* TRUST */}

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">


              <div className="flex items-center gap-2">

                <CheckCircle
                  size={17}
                  className="text-green-500"
                />

                AI-Powered Evaluation

              </div>


              <div className="flex items-center gap-2">

                <CheckCircle
                  size={17}
                  className="text-green-500"
                />

                Company-Specific Interviews

              </div>


              <div className="flex items-center gap-2">

                <CheckCircle
                  size={17}
                  className="text-green-500"
                />

                Detailed Reports

              </div>

            </div>

          </div>



          {/* =====================================================
              RIGHT DASHBOARD PREVIEW
          ===================================================== */}

          <div className="relative">

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl">


              {/* BROWSER HEADER */}

              <div className="mb-5 flex items-center gap-2 border-b border-slate-800 pb-4">

                <div className="h-3 w-3 rounded-full bg-red-500"></div>

                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>

                <div className="h-3 w-3 rounded-full bg-green-500"></div>

                <span className="ml-3 text-xs text-slate-500">
                  InterviewAI Dashboard
                </span>

              </div>



              {/* DASHBOARD PREVIEW */}

              <div className="rounded-2xl bg-slate-950 p-6">


                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-slate-400">
                      Welcome back
                    </p>

                    <h2 className="mt-1 text-xl font-bold">
                      Ready for your next interview?
                    </h2>

                  </div>


                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600">

                    <BrainCircuit size={20} />

                  </div>

                </div>



                {/* STATS */}

                <div className="mt-6 grid grid-cols-3 gap-3">


                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">

                    <BarChart3
                      className="mb-2 text-blue-500"
                      size={20}
                    />

                    <p className="text-xl font-bold">
                      82%
                    </p>

                    <p className="text-xs text-slate-500">
                      Avg. Score
                    </p>

                  </div>


                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">

                    <Target
                      className="mb-2 text-green-500"
                      size={20}
                    />

                    <p className="text-xl font-bold">
                      12
                    </p>

                    <p className="text-xs text-slate-500">
                      Interviews
                    </p>

                  </div>


                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">

                    <Users
                      className="mb-2 text-purple-500"
                      size={20}
                    />

                    <p className="text-xl font-bold">
                      5
                    </p>

                    <p className="text-xs text-slate-500">
                      Companies
                    </p>

                  </div>

                </div>



                {/* INTERVIEW CARD */}

                <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900 p-5">

                  <div className="flex items-center justify-between">


                    <div>

                      <p className="text-sm font-semibold">
                        Java Spring Boot Interview
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Technical Interview
                      </p>

                    </div>


                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                      Ready
                    </span>

                  </div>


                  <button
                    onClick={() => navigate("/register")}
                    className="mt-4 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium hover:bg-blue-700"
                  >
                    Start Mock Interview
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section className="border-t border-slate-800 bg-slate-900/40">

        <div className="mx-auto max-w-7xl px-6 py-16">


          <div className="mb-12 text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-500">
              Why InterviewAI?
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Everything you need to prepare
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-400">

              Practice, analyze your performance, and build confidence
              with an AI-powered interview experience.

            </p>

          </div>



          <div className="grid gap-6 md:grid-cols-3">


            {/* FEATURE 1 */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">

                <BrainCircuit size={24} />

              </div>

              <h3 className="text-lg font-semibold">
                AI-Powered Interviews
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">

                Experience realistic mock interviews with AI-generated
                questions based on your selected role and skills.

              </p>

            </div>



            {/* FEATURE 2 */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-500">

                <Target size={24} />

              </div>

              <h3 className="text-lg font-semibold">
                Personalized Feedback
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">

                Understand your strengths and weaknesses with detailed
                AI-generated feedback after every interview.

              </p>

            </div>



            {/* FEATURE 3 */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">

                <BarChart3 size={24} />

              </div>

              <h3 className="text-lg font-semibold">
                Performance Reports
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">

                Track your interview scores and monitor your progress
                over time with detailed reports.

              </p>

            </div>

          </div>

        </div>

      </section>



      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="border-t border-slate-800">

        <div className="mx-auto max-w-7xl px-6 py-7">

          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">


            {/* COPYRIGHT */}

            <p className="text-sm text-slate-500">

              © 2026 InterviewAI.
              AI Mock Interview Platform.

            </p>



            {/* RIGHT SIDE */}

            <div className="flex items-center gap-6">


              <p className="text-sm text-slate-500">

                Practice • Improve • Succeed

              </p>


              {/* ADMIN LOGIN */}

              <button
                onClick={() => navigate("/admin-login")}
                className="text-sm text-slate-500 hover:text-blue-400 transition"
              >

                Admin Login

              </button>

            </div>

          </div>

        </div>

      </footer>

    </div>
  );
}