import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function InterviewHistory() {

  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    /*
     * Get interview history from backend.
     *
     * Change this URL if your existing
     * InterviewController uses another endpoint.
     */
    axios
      .get("http://localhost:8080/api/interview/history")
      .then((response) => {

        console.log("Interview History:", response.data);

        setHistory(response.data);

      })
      .catch((error) => {

        console.error("History error:", error);

        if (error.response) {

          setError(
            error.response.data?.message ||
            "Unable to load interview history."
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


  const viewReport = (interviewId) => {

    localStorage.setItem(
      "selectedInterviewId",
      interviewId
    );

    navigate(`/report/${interviewId}`);

  };


  const getScoreStyle = (score) => {

    if (score >= 80) {
      return "text-green-400 bg-green-500/10";
    }

    if (score >= 60) {
      return "text-yellow-400 bg-yellow-500/10";
    }

    return "text-red-400 bg-red-500/10";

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
                Interview History
              </p>

            </div>

          </div>


          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm text-slate-400 hover:text-white"
          >
            ← Dashboard
          </button>

        </div>

      </nav>


      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

          <div>

            <p className="text-indigo-400 font-medium mb-2">
              Your Progress
            </p>

            <h2 className="text-4xl font-bold mb-3">
              Interview History
            </h2>

            <p className="text-slate-400">
              Review your previous mock interviews and performance.
            </p>

          </div>


          <button
            onClick={() => navigate("/company-selection")}
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl font-semibold transition"
          >
            + New Interview
          </button>

        </div>


        {/* LOADING */}
        {loading && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">

            <div className="w-10 h-10 mx-auto mb-5 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

            <p className="text-slate-400">
              Loading interview history...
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
              Unable to Load History
            </h3>

            <p className="text-slate-400 mb-6">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold"
            >
              Try Again
            </button>

          </div>

        )}


        {/* EMPTY HISTORY */}
        {!loading && !error && history.length === 0 && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">

            <div className="w-20 h-20 mx-auto mb-6 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-4xl">
              📊
            </div>

            <h3 className="text-2xl font-bold mb-3">
              No Interviews Yet
            </h3>

            <p className="text-slate-400 max-w-lg mx-auto mb-7">
              You haven't completed any mock interviews yet.
              Start your first interview and your results will
              appear here.
            </p>

            <button
              onClick={() => navigate("/company-selection")}
              className="bg-indigo-600 hover:bg-indigo-700 px-7 py-3 rounded-xl font-semibold"
            >
              Start Your First Interview
            </button>

          </div>

        )}


        {/* HISTORY TABLE */}
        {!loading && !error && history.length > 0 && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">

            {/* DESKTOP TABLE */}
            <div className="hidden md:block overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-800/50">

                  <tr>

                    <th className="text-left px-6 py-4 text-sm text-slate-400 font-medium">
                      #
                    </th>

                    <th className="text-left px-6 py-4 text-sm text-slate-400 font-medium">
                      Company
                    </th>

                    <th className="text-left px-6 py-4 text-sm text-slate-400 font-medium">
                      Questions
                    </th>

                    <th className="text-left px-6 py-4 text-sm text-slate-400 font-medium">
                      Correct
                    </th>

                    <th className="text-left px-6 py-4 text-sm text-slate-400 font-medium">
                      Score
                    </th>

                    <th className="text-right px-6 py-4 text-sm text-slate-400 font-medium">
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody className="divide-y divide-slate-800">

                  {history.map((item, index) => (

                    <tr
                      key={item.id || index}
                      className="hover:bg-slate-800/40 transition"
                    >

                      <td className="px-6 py-5 text-slate-400">
                        {index + 1}
                      </td>


                      <td className="px-6 py-5">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                            🏢
                          </div>

                          <div>

                            <p className="font-semibold">
                              {item.company?.name ||
                                item.companyName ||
                                "Company"}
                            </p>

                            <p className="text-xs text-slate-500">
                              Interview #{item.id}
                            </p>

                          </div>

                        </div>

                      </td>


                      <td className="px-6 py-5 text-slate-300">
                        {item.totalQuestions ?? 0}
                      </td>


                      <td className="px-6 py-5 text-green-400">
                        {item.correctAnswers ?? 0}
                      </td>


                      <td className="px-6 py-5">

                        <span
                          className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${getScoreStyle(
                            item.score || 0
                          )}`}
                        >
                          {item.score ?? 0}%
                        </span>

                      </td>


                      <td className="px-6 py-5 text-right">

                        <button
                          onClick={() =>
                            viewReport(item.id)
                          }
                          className="text-indigo-400 hover:text-indigo-300 font-medium"
                        >
                          View Report →
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>


            {/* MOBILE CARDS */}
            <div className="md:hidden divide-y divide-slate-800">

              {history.map((item, index) => (

                <div
                  key={item.id || index}
                  className="p-6"
                >

                  <div className="flex items-center justify-between mb-5">

                    <div>

                      <p className="text-xs text-slate-500 mb-1">
                        Interview #{item.id}
                      </p>

                      <h3 className="font-semibold">
                        {item.company?.name ||
                          item.companyName ||
                          "Company"}
                      </h3>

                    </div>


                    <span
                      className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${getScoreStyle(
                        item.score || 0
                      )}`}
                    >
                      {item.score ?? 0}%
                    </span>

                  </div>


                  <div className="grid grid-cols-2 gap-4 mb-5">

                    <div className="bg-slate-800 rounded-lg p-3">

                      <p className="text-xs text-slate-500">
                        Questions
                      </p>

                      <p className="font-semibold mt-1">
                        {item.totalQuestions ?? 0}
                      </p>

                    </div>


                    <div className="bg-slate-800 rounded-lg p-3">

                      <p className="text-xs text-slate-500">
                        Correct
                      </p>

                      <p className="font-semibold text-green-400 mt-1">
                        {item.correctAnswers ?? 0}
                      </p>

                    </div>

                  </div>


                  <button
                    onClick={() =>
                      viewReport(item.id)
                    }
                    className="w-full border border-slate-700 hover:bg-slate-800 py-3 rounded-lg font-medium"
                  >
                    View Report
                  </button>

                </div>

              ))}

            </div>

          </div>

        )}


        {/* SUMMARY */}
        {!loading && !error && history.length > 0 && (

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

              <p className="text-sm text-slate-400">
                Total Interviews
              </p>

              <p className="text-3xl font-bold mt-2">
                {history.length}
              </p>

            </div>


            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

              <p className="text-sm text-slate-400">
                Best Score
              </p>

              <p className="text-3xl font-bold text-green-400 mt-2">

                {Math.max(
                  ...history.map((item) =>
                    Number(item.score || 0)
                  )
                )}
                %

              </p>

            </div>


            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

              <p className="text-sm text-slate-400">
                Average Score
              </p>

              <p className="text-3xl font-bold text-indigo-400 mt-2">

                {(
                  history.reduce(
                    (total, item) =>
                      total + Number(item.score || 0),
                    0
                  ) / history.length
                ).toFixed(1)}
                %

              </p>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}