import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Report() {

  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const currentInterview = JSON.parse(
      localStorage.getItem("currentInterview")
    );

    /*
     * If the evaluation page already stored the result,
     * use that data first.
     */
    const storedEvaluation = JSON.parse(
      localStorage.getItem("interviewEvaluation")
    );

    if (storedEvaluation) {
      setReport(storedEvaluation);
      setLoading(false);
      return;
    }

    /*
     * Get interview ID
     */
    const interviewId = currentInterview?.id;

    if (!interviewId) {
      setError("Interview information not found.");
      setLoading(false);
      return;
    }

    /*
     * Get report from Spring Boot backend.
     *
     * Change this URL if your ReportController
     * uses a different endpoint.
     */
    axios
      .get(
        `http://localhost:8080/api/report/${interviewId}`
      )
      .then((response) => {

        console.log("Report:", response.data);

        setReport(response.data);

        localStorage.setItem(
          "interviewReport",
          JSON.stringify(response.data)
        );

      })
      .catch((error) => {

        console.error("Report error:", error);

        if (error.response) {

          setError(
            error.response.data?.message ||
            "Unable to load interview report."
          );

        } else {

          setError(
            "Cannot connect to Spring Boot backend."
          );

        }

      })
      .finally(() => {

        setLoading(false);

      });

  }, []);


  const score = report?.score ?? 0;

  const getScoreMessage = () => {

    if (score >= 80) {
      return "Excellent Performance";
    }

    if (score >= 60) {
      return "Good Performance";
    }

    if (score >= 40) {
      return "Needs Improvement";
    }

    return "Keep Practicing";
  };


  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* NAVBAR */}
      <nav className="border-b border-slate-800 bg-slate-900">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate("/dashboard")}
          >

            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">
              AI
            </div>

            <div>
              <h1 className="font-bold">
                AI Mock Interview
              </h1>

              <p className="text-xs text-slate-400">
                Interview Report
              </p>
            </div>

          </div>


          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm text-slate-400 hover:text-white"
          >
            Dashboard
          </button>

        </div>

      </nav>


      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* HEADER */}
        <div className="mb-10">

          <p className="text-indigo-400 font-medium mb-2">
            Interview Completed
          </p>

          <h2 className="text-4xl font-bold mb-3">
            Interview Report
          </h2>

          <p className="text-slate-400">
            Here is your AI-generated interview performance report.
          </p>

        </div>


        {/* LOADING */}
        {loading && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">

            <div className="w-10 h-10 mx-auto mb-5 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

            <p className="text-slate-400">
              Loading your report...
            </p>

          </div>

        )}


        {/* ERROR */}
        {!loading && error && (

          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 text-center">

            <div className="text-4xl mb-4">
              ⚠️
            </div>

            <h3 className="text-xl font-semibold text-red-400 mb-2">
              Report Not Available
            </h3>

            <p className="text-slate-400 mb-6">
              {error}
            </p>

            <button
              onClick={() => navigate("/dashboard")}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold"
            >
              Back to Dashboard
            </button>

          </div>

        )}


        {/* REPORT */}
        {!loading && !error && report && (

          <div>

            {/* SCORE SECTION */}
            <div className="bg-gradient-to-r from-indigo-700 to-purple-700 rounded-2xl p-8 mb-8">

              <div className="grid md:grid-cols-2 gap-8 items-center">

                <div>

                  <p className="text-indigo-100 mb-2">
                    Overall Performance
                  </p>

                  <h3 className="text-3xl font-bold mb-3">
                    {getScoreMessage()}
                  </h3>

                  <p className="text-indigo-100">
                    Keep practicing to improve your interview
                    performance and technical skills.
                  </p>

                </div>


                <div className="flex justify-center">

                  <div className="w-44 h-44 rounded-full border-8 border-white/20 flex flex-col items-center justify-center">

                    <span className="text-5xl font-bold">
                      {score}
                    </span>

                    <span className="text-indigo-100">
                      / 100
                    </span>

                  </div>

                </div>

              </div>

            </div>


            {/* STATISTICS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

              {/* Total Questions */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                <p className="text-slate-400 text-sm mb-3">
                  Total Questions
                </p>

                <p className="text-4xl font-bold">
                  {report.totalQuestions ?? 0}
                </p>

              </div>


              {/* Correct Answers */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                <p className="text-slate-400 text-sm mb-3">
                  Correct Answers
                </p>

                <p className="text-4xl font-bold text-green-400">
                  {report.correctAnswers ?? 0}
                </p>

              </div>


              {/* Score */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                <p className="text-slate-400 text-sm mb-3">
                  Final Score
                </p>

                <p className="text-4xl font-bold text-indigo-400">
                  {score}%
                </p>

              </div>

            </div>


            {/* FEEDBACK */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-8">

              <div className="flex items-center gap-3 mb-6">

                <div className="w-11 h-11 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                  🤖
                </div>

                <div>

                  <h3 className="text-xl font-bold">
                    AI Feedback
                  </h3>

                  <p className="text-sm text-slate-400">
                    Personalized feedback based on your interview
                  </p>

                </div>

              </div>


              <div className="bg-slate-950 rounded-xl p-6">

                <p className="text-slate-300 leading-7 whitespace-pre-line">
                  {report.feedback ||
                    "No feedback is available for this interview."}
                </p>

              </div>

            </div>


            {/* PERFORMANCE */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-8">

              <h3 className="text-xl font-bold mb-6">
                Performance Summary
              </h3>

              <div className="space-y-5">

                <div>

                  <div className="flex justify-between text-sm mb-2">

                    <span className="text-slate-400">
                      Overall Score
                    </span>

                    <span>
                      {score}%
                    </span>

                  </div>

                  <div className="h-3 bg-slate-800 rounded-full">

                    <div
                      className="h-3 bg-indigo-600 rounded-full"
                      style={{
                        width: `${Math.min(score, 100)}%`
                      }}
                    ></div>

                  </div>

                </div>


                <div>

                  <div className="flex justify-between text-sm mb-2">

                    <span className="text-slate-400">
                      Correct Answers
                    </span>

                    <span>
                      {report.correctAnswers ?? 0} /{" "}
                      {report.totalQuestions ?? 0}
                    </span>

                  </div>

                  <div className="h-3 bg-slate-800 rounded-full">

                    <div
                      className="h-3 bg-green-500 rounded-full"
                      style={{
                        width:
                          report.totalQuestions > 0
                            ? `${(
                                (report.correctAnswers /
                                  report.totalQuestions) *
                                100
                              )}%`
                            : "0%"
                      }}
                    ></div>

                  </div>

                </div>

              </div>

            </div>


            {/* ACTIONS */}
            <div className="flex flex-col sm:flex-row gap-4">

              <button
                onClick={() => navigate("/interview-history")}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl font-semibold transition"
              >
                View Interview History
              </button>

              <button
                onClick={() => navigate("/company-selection")}
                className="flex-1 border border-slate-700 hover:bg-slate-900 py-3 rounded-xl font-semibold transition"
              >
                Take Another Interview
              </button>

              <button
                onClick={() => navigate("/dashboard")}
                className="px-6 py-3 border border-slate-700 hover:bg-slate-900 rounded-xl font-semibold transition"
              >
                Dashboard
              </button>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}