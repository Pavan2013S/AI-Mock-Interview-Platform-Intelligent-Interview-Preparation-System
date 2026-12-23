import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CompanySelection() {

  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // GET COMPANIES FROM DATABASE
  // =====================================================

  useEffect(() => {

    axios
      .get("http://localhost:8080/api/company/all")
      .then((response) => {

        console.log(
          "Companies received from backend:",
          response.data
        );

        setCompanies(response.data);

      })
      .catch((error) => {

        console.error(
          "Company API Error:",
          error
        );

        setError(
          "Unable to load companies. Please make sure the backend is running."
        );

      })
      .finally(() => {

        setLoading(false);

      });

  }, []);


  // =====================================================
  // SELECT COMPANY
  // =====================================================

  const selectCompany = (company) => {

    console.log(
      "Selected Company:",
      company
    );

    // Save selected company
    localStorage.setItem(
      "selectedCompany",
      JSON.stringify(company)
    );

    // Store interview mode
    localStorage.setItem(
      "interviewMode",
      "COMPANY"
    );

    // Go directly to interview
    navigate("/interview");

  };


  // =====================================================
  // GO BACK TO DASHBOARD
  // =====================================================

  const goToDashboard = () => {

    navigate("/dashboard");

  };


  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="border-b border-slate-800 bg-slate-900">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LOGO */}

          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={goToDashboard}
          >

            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">
              AI
            </div>

            <div>

              <h1 className="font-bold">
                AI Mock Interview
              </h1>

              <p className="text-xs text-slate-400">
                Interview Preparation Platform
              </p>

            </div>

          </div>


          {/* DASHBOARD BUTTON */}

          <button
            onClick={goToDashboard}
            className="px-4 py-2 text-sm text-slate-400 hover:text-white transition"
          >
            ← Dashboard
          </button>

        </div>

      </nav>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-10">

          <p className="text-indigo-400 font-medium mb-2">
            Company Based Interview
          </p>

          <h2 className="text-4xl font-bold mb-3">
            Select Your Company
          </h2>

          <p className="text-slate-400 max-w-2xl">

            Choose the company you want to prepare for.
            Your mock interview will use questions specifically
            added for that company.

          </p>

        </div>


        {/* =====================================================
            LOADING
        ===================================================== */}

        {loading && (

          <div className="flex justify-center py-20">

            <div className="text-center">

              <div
                className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"
              />

              <p className="text-slate-400">
                Loading companies...
              </p>

            </div>

          </div>

        )}


        {/* =====================================================
            ERROR
        ===================================================== */}

        {!loading && error && (

          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">

            <p className="font-medium">
              {error}
            </p>

            <p className="mt-2 text-sm text-red-300">
              Make sure your Spring Boot backend is running.
            </p>

            <code className="block mt-3 text-sm text-red-200">
              GET http://localhost:8080/api/company/all
            </code>

          </div>

        )}


        {/* =====================================================
            COMPANY LIST
        ===================================================== */}

        {!loading &&
          !error &&
          companies.length > 0 && (

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {companies.map((company, index) => (

                <div
                  key={index}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 hover:bg-slate-900/80 transition duration-300"
                >

                  {/* COMPANY ICON */}

                  <div className="w-14 h-14 bg-indigo-500/10 rounded-xl flex items-center justify-center text-2xl mb-5">

                    🏢

                  </div>


                  {/* COMPANY NAME */}

                  <h3 className="text-xl font-bold text-white mb-3">

                    {company}

                  </h3>


                  <p className="text-sm text-slate-400 mb-6">

                    Practice interview questions
                    specifically for {company}.

                  </p>


                  {/* START INTERVIEW */}

                  <button
                    onClick={() => selectCompany(company)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg font-semibold transition"
                  >

                    Start Interview

                  </button>

                </div>

              ))}

            </div>

          )}


        {/* =====================================================
            NO COMPANIES
        ===================================================== */}

        {!loading &&
          !error &&
          companies.length === 0 && (

            <div className="text-center py-20">

              <div className="text-5xl mb-5">
                🏢
              </div>

              <h3 className="text-xl font-semibold mb-2">
                No Companies Available
              </h3>

              <p className="text-slate-400 mb-6">

                No companies have been added yet.

              </p>


              <button
                onClick={goToDashboard}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold"
              >

                Back to Dashboard

              </button>

            </div>

          )}


        {/* =====================================================
            INFORMATION
        ===================================================== */}

        {!loading &&
          !error &&
          companies.length > 0 && (

            <div className="mt-10 bg-slate-900 border border-slate-800 rounded-2xl p-6">

              <div className="flex items-start gap-4">

                <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center flex-shrink-0">

                  💡

                </div>

                <div>

                  <h3 className="font-semibold text-white mb-1">

                    How Company Interview Works

                  </h3>

                  <p className="text-sm text-slate-400">

                    Select a company above to start your mock
                    interview. The AI interviewer will ask
                    questions that have been added for the
                    selected company.

                  </p>

                </div>

              </div>

            </div>

          )}


        {/* =====================================================
            PROGRESS
        ===================================================== */}

        <div className="mt-12">

          <div className="flex justify-between text-sm mb-3">

            <span className="text-slate-400">
              Interview Setup
            </span>

            <span className="text-indigo-400">
              25%
            </span>

          </div>


          <div className="h-2 bg-slate-800 rounded-full">

            <div className="h-2 w-1/4 bg-indigo-600 rounded-full" />

          </div>

        </div>

      </main>

    </div>

  );

}