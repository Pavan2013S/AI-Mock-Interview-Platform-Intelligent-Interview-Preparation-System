import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AIEvaluation() {

  const navigate = useNavigate();

  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const currentInterview = JSON.parse(
      localStorage.getItem("currentInterview")
    );

    console.log("Current Interview:", currentInterview);

    if (!currentInterview || !currentInterview.id) {

      setError("Interview information not found.");
      setLoading(false);

      return;
    }

    // Clear old result
    localStorage.removeItem("interviewResult");

    axios
      .get(
        `http://localhost:8080/api/interview/evaluate/${currentInterview.id}`
      )
      .then((response) => {

        console.log("=================================");
        console.log("AI EVALUATION RESPONSE");
        console.log("=================================");
        console.log(response.data);

        const data = response.data;

        /*
         * Handle different possible backend field names
         */

        const result = {
          score:
            data.score ??
            data.overallScore ??
            data.totalScore ??
            data.marks ??
            null,

          totalQuestions:
            data.totalQuestions ??
            data.questionCount ??
            data.total ??
            0,

          correctAnswers:
            data.correctAnswers ??
            data.correct ??
            data.correctCount ??
            0,

          feedback:
            data.feedback ??
            data.aiFeedback ??
            data.evaluation ??
            data.message ??
            ""
        };

        console.log("Formatted Evaluation:", result);

        setEvaluation(result);

        localStorage.setItem(
          "interviewEvaluation",
          JSON.stringify(result)
        );

      })
      .catch((error) => {

        console.error("Evaluation error:", error);

        if (error.response) {

          console.error(
            "Backend status:",
            error.response.status
          );

          console.error(
            "Backend response:",
            error.response.data
          );

          setError(
            error.response.data?.message ||
            "Unable to get AI evaluation."
          );

        } else {

          setError(
            "Cannot connect to the Spring Boot backend."
          );

        }

      })
      .finally(() => {

        setLoading(false);

      });

  }, []);


  const goToReport = () => {

    navigate("/report");

  };


  return (

    <div className="min-h-screen bg-slate-950 text-white">

      {/* NAVBAR */}

      <nav className="border-b border-slate-800 bg-slate-900">

        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3">

          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">
            AI
          </div>

          <div>

            <h1 className="font-bold">
              AI Mock Interview
            </h1>

            <p className="text-xs text-slate-400">
              AI Evaluation
            </p>

          </div>

        </div>

      </nav>


      {/* MAIN */}

      <main className="max-w-5xl mx-auto px-6 py-12">

        {/* HEADER */}

        <div className="text-center mb-10">

          <p className="text-indigo-400 font-medium mb-2">
            Step 4 of 4
          </p>

          <h2 className="text-4xl font-bold mb-3">
            AI Evaluation
          </h2>

          <p className="text-slate-400">
            Our AI is analyzing your interview performance.
          </p>

        </div>


        {/* LOADING */}

        {loading && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">

            <div className="w-20 h-20 mx-auto mb-6 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>

            <h3 className="text-2xl font-semibold mb-3">
              Analyzing Your Interview
            </h3>

            <p className="text-slate-400">
              Please wait while AI evaluates your answers...
            </p>

            <div className="mt-8 max-w-md mx-auto">

              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">

                <div className="h-full w-2/3 bg-indigo-600 rounded-full animate-pulse"></div>

              </div>

            </div>

          </div>

        )}


        {/* ERROR */}

        {!loading && error && (

          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 text-center">

            <div className="text-4xl mb-4">
              ⚠️
            </div>

            <h3 className="text-xl font-semibold text-red-400 mb-2">
              Evaluation Failed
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


        {/* RESULT */}

        {!loading && !error && evaluation && (

          <div>

            {/* SUCCESS */}

            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center mb-6">

              <div className="text-4xl mb-3">
                ✓
              </div>

              <h3 className="text-2xl font-bold text-green-400">
                Evaluation Completed
              </h3>

              <p className="text-slate-400 mt-2">
                Your interview has been successfully evaluated.
              </p>

            </div>


            {/* SCORE */}

            <div className="grid md:grid-cols-3 gap-6 mb-6">

              {/* OVERALL SCORE */}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">

                <p className="text-slate-400 text-sm mb-3">
                  Overall Score
                </p>

                <p className="text-5xl font-bold text-indigo-400">
                  {evaluation.score !== null
                    ? evaluation.score
                    : "--"}
                </p>

                <p className="text-slate-500 mt-2">
                  / 100
                </p>

              </div>


              {/* QUESTIONS */}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">

                <p className="text-slate-400 text-sm mb-3">
                  Questions
                </p>

                <p className="text-5xl font-bold">
                  {evaluation.totalQuestions}
                </p>

              </div>


              {/* CORRECT */}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">

                <p className="text-slate-400 text-sm mb-3">
                  Correct Answers
                </p>

                <p className="text-5xl font-bold text-green-400">
                  {evaluation.correctAnswers}
                </p>

              </div>

            </div>


            {/* AI FEEDBACK */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">

              <h3 className="text-xl font-bold mb-5">
                AI Feedback
              </h3>

              <p className="text-slate-300 leading-7 whitespace-pre-line">

                {evaluation.feedback
                  ? evaluation.feedback
                  : "No AI feedback received."}

              </p>

            </div>


            {/* ACTIONS */}

            <div className="flex flex-col sm:flex-row gap-4">

              <button
                onClick={goToReport}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl font-semibold transition"
              >
                View Full Report →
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