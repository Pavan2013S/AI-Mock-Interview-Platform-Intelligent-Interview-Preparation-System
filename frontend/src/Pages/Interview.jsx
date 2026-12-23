import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Interview() {

  const navigate = useNavigate();

  // =====================================================
  // GET SELECTED COMPANY
  // =====================================================

  const storedCompany = localStorage.getItem("selectedCompany");

  let selectedCompany = "";

  try {
    const parsedCompany = JSON.parse(storedCompany);

    if (typeof parsedCompany === "string") {
      selectedCompany = parsedCompany;
    } else if (parsedCompany?.companyName) {
      selectedCompany = parsedCompany.companyName;
    } else if (parsedCompany?.name) {
      selectedCompany = parsedCompany.name;
    }
  } catch (error) {

    // If localStorage contains normal string
    selectedCompany = storedCompany || "";
  }


  // =====================================================
  // STATES
  // =====================================================

  const [interview, setInterview] = useState(null);

  const [questions, setQuestions] = useState([]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const [loading, setLoading] = useState(false);

  const [starting, setStarting] = useState(false);

  const [error, setError] = useState("");

  const [completed, setCompleted] = useState(false);


  // =====================================================
  // GET CURRENT QUESTION
  // =====================================================

  useEffect(() => {

    if (questions.length > 0) {

      setQuestion(
        questions[currentQuestionIndex]?.questionText || ""
      );

    }

  }, [questions, currentQuestionIndex]);


  // =====================================================
  // START INTERVIEW
  // =====================================================

  const startInterview = () => {

    if (!selectedCompany) {

      setError(
        "Please select a company before starting the interview."
      );

      return;
    }

    setStarting(true);
    setError("");


    // Get logged-in user
    const storedUser = localStorage.getItem("user");

    let userId = null;

    try {

      const user = JSON.parse(storedUser);

      userId = user?.id;

    } catch (error) {

      console.log("User information not available");

    }


    // Request data
    const interviewData = {

      userId: userId,

      companyName: selectedCompany,

      jobRole: "Software Developer",

      interviewType: "COMPANY"

    };


    // =================================================
    // FIRST CREATE INTERVIEW
    // =================================================

    axios
      .post(
        "http://localhost:8080/api/interview/start",
        interviewData
      )
      .then((response) => {

        console.log(
          "Interview created:",
          response.data
        );


        setInterview(response.data);


        // Save current interview
        localStorage.setItem(
          "currentInterview",
          JSON.stringify(response.data)
        );


        // =================================================
        // NOW GET COMPANY QUESTIONS FROM DATABASE
        // =================================================

        return axios.get(
          `http://localhost:8080/api/question/company/${encodeURIComponent(
            selectedCompany
          )}/random/10`
        );

      })
      .then((response) => {

        console.log(
          "Company questions:",
          response.data
        );


        if (
          !response.data ||
          response.data.length === 0
        ) {

          setError(
            `No questions found for ${selectedCompany}. Please ask the admin to add questions.`
          );

          return;

        }


        setQuestions(response.data);

        setCurrentQuestionIndex(0);

        setQuestion(
          response.data[0].questionText
        );

      })
      .catch((error) => {

        console.error(
          "Start interview error:",
          error
        );


        if (error.response) {

          console.error(
            "Backend response:",
            error.response.data
          );

          setError(
            error.response.data?.message ||
            "Unable to start interview."
          );

        } else {

          setError(
            "Unable to connect to Spring Boot backend. Make sure the backend is running."
          );

        }

      })
      .finally(() => {

        setStarting(false);

      });

  };


  // =====================================================
  // SUBMIT ANSWER
  // =====================================================

  const submitAnswer = () => {

    if (!answer.trim()) {

      setError(
        "Please enter your answer."
      );

      return;

    }


    setError("");

    setLoading(true);


    // Current question
    const currentQuestion =
      questions[currentQuestionIndex];


    // =================================================
    // SAVE ANSWER TO BACKEND
    // =================================================

    const answerData = {

      interviewId: interview?.id,

      question: currentQuestion?.questionText,

      answer: answer

    };


    axios
      .post(
        "http://localhost:8080/api/interview/answer",
        answerData
      )
      .then((response) => {

        console.log(
          "Answer submitted:",
          response.data
        );


        // Clear answer
        setAnswer("");


        // =================================================
        // CHECK NEXT QUESTION
        // =================================================

        const nextIndex =
          currentQuestionIndex + 1;


        if (
          nextIndex <
          questions.length
        ) {

          setCurrentQuestionIndex(
            nextIndex
          );

          setQuestion(
            questions[nextIndex].questionText
          );

        } else {

          // =================================================
          // INTERVIEW COMPLETED
          // =================================================

          setCompleted(true);

          localStorage.setItem(
            "interviewResult",
            JSON.stringify({
              interviewId: interview?.id,
              company: selectedCompany,
              totalQuestions: questions.length
            })
          );

        }

      })
      .catch((error) => {

        console.error(
          "Answer submission error:",
          error
        );


        if (error.response) {

          console.error(
            error.response.data
          );

          setError(
            error.response.data?.message ||
            "Unable to submit answer."
          );

        } else {

          setError(
            "Unable to connect to backend."
          );

        }

      })
      .finally(() => {

        setLoading(false);

      });

  };


  // =====================================================
  // FINISH INTERVIEW
  // =====================================================

  const finishInterview = () => {

    localStorage.setItem(
      "interviewResult",
      JSON.stringify({
        interviewId: interview?.id,
        company: selectedCompany,
        totalQuestions: questions.length,
        answeredQuestions: currentQuestionIndex
      })
    );


    navigate("/ai-evaluation");

  };


  // =====================================================
  // BACK TO COMPANY SELECTION
  // =====================================================

  const backToCompanySelection = () => {

    navigate("/company-selection");

  };


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      {/* =================================================
          NAVBAR
      ================================================= */}

      <nav className="border-b border-slate-800 bg-slate-900">

        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">

              AI

            </div>

            <div>

              <h1 className="font-bold">
                AI Mock Interview
              </h1>

              <p className="text-xs text-slate-400">
                Interview in Progress
              </p>

            </div>

          </div>


          {/* SELECTED COMPANY */}

          <div className="text-sm text-slate-400">

            Company:

            <span className="text-white font-semibold ml-2">

              {selectedCompany || "Not Selected"}

            </span>

          </div>

        </div>

      </nav>


      {/* =================================================
          MAIN
      ================================================= */}

      <main className="max-w-5xl mx-auto px-6 py-10">


        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-8">

          <p className="text-indigo-400 font-medium mb-2">

            Step 3 of 4

          </p>


          <h2 className="text-4xl font-bold mb-3">

            Mock Interview

          </h2>


          <p className="text-slate-400">

            Answer the questions as you would in a real
            interview.

          </p>

        </div>


        {/* =================================================
            ERROR
        ================================================= */}

        {error && (

          <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4">

            {error}

          </div>

        )}


        {/* =================================================
            INTERVIEW NOT STARTED
        ================================================= */}

        {!interview && !completed && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">


            <div className="w-20 h-20 mx-auto bg-indigo-500/10 rounded-2xl flex items-center justify-center text-4xl mb-6">

              🤖

            </div>


            <h3 className="text-2xl font-bold mb-3">

              Ready for your interview?

            </h3>


            <p className="text-slate-400 max-w-xl mx-auto mb-8">

              You will receive interview questions based on
              the selected company from the database.

            </p>


            {/* COMPANY */}

            <div className="mb-7 bg-slate-800 rounded-xl p-5">

              <p className="text-sm text-slate-400">

                Selected Company

              </p>


              <p className="text-xl font-semibold mt-2">

                {selectedCompany || "No company selected"}

              </p>

            </div>


            <div className="flex flex-col sm:flex-row gap-4 justify-center">


              <button
                onClick={backToCompanySelection}
                className="px-6 py-3 border border-slate-700 hover:bg-slate-800 rounded-xl font-semibold"
              >

                ← Change Company

              </button>


              <button
                onClick={startInterview}
                disabled={starting || !selectedCompany}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 rounded-xl font-semibold transition"
              >

                {starting
                  ? "Starting Interview..."
                  : "Start Interview"}

              </button>

            </div>

          </div>

        )}


        {/* =================================================
            COMPLETED SCREEN
        ================================================= */}

        {completed && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">


            <div className="w-20 h-20 mx-auto bg-green-500/10 rounded-2xl flex items-center justify-center text-4xl mb-6">

              ✅

            </div>


            <h3 className="text-3xl font-bold mb-3">

              Interview Completed

            </h3>


            <p className="text-slate-400 mb-3">

              You have completed the interview for

            </p>


            <p className="text-xl font-semibold text-indigo-400 mb-8">

              {selectedCompany}

            </p>


            <p className="text-slate-400 mb-8">

              Total Questions:{" "}

              <span className="text-white font-semibold">

                {questions.length}

              </span>

            </p>


            <button
              onClick={finishInterview}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold"
            >

              View Evaluation →

            </button>

          </div>

        )}


        {/* =================================================
            INTERVIEW SCREEN
        ================================================= */}

        {interview && !completed && questions.length > 0 && (

          <div>


            {/* =================================================
                PROGRESS
            ================================================= */}

            <div className="mb-6">

              <div className="flex justify-between text-sm mb-3">

                <span className="text-slate-400">

                  Question {currentQuestionIndex + 1}
                  {" "}of{" "}
                  {questions.length}

                </span>


                <span className="text-indigo-400">

                  {Math.round(
                    ((currentQuestionIndex + 1) /
                      questions.length) * 100
                  )}%

                </span>

              </div>


              <div className="h-2 bg-slate-800 rounded-full">

                <div
                  className="h-2 bg-indigo-600 rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      ((currentQuestionIndex + 1) /
                        questions.length) * 100
                    }%`
                  }}
                />

              </div>

            </div>


            {/* =================================================
                QUESTION
            ================================================= */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">

              <div className="flex items-start gap-4">


                <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">

                  🤖

                </div>


                <div className="flex-1">

                  <p className="text-sm text-indigo-400 font-medium mb-2">

                    AI Interviewer

                  </p>


                  <h3 className="text-2xl font-semibold leading-relaxed">

                    {question}

                  </h3>

                </div>

              </div>

            </div>


            {/* =================================================
                ANSWER
            ================================================= */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">


              <label className="block text-sm font-medium text-slate-300 mb-3">

                Your Answer

              </label>


              <textarea
                value={answer}
                onChange={(e) => {

                  setAnswer(e.target.value);

                  if (error) {
                    setError("");
                  }

                }}
                placeholder="Type your answer here..."
                rows="8"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 outline-none focus:border-indigo-500 resize-none"
              />


              {/* BUTTONS */}

              <div className="flex flex-col sm:flex-row gap-4 mt-5">


                <button
                  onClick={submitAnswer}
                  disabled={loading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 py-3 rounded-xl font-semibold transition"
                >

                  {loading
                    ? "Submitting..."
                    : currentQuestionIndex ===
                      questions.length - 1
                      ? "Submit & Finish"
                      : "Submit Answer"}

                </button>


                <button
                  onClick={finishInterview}
                  className="px-6 py-3 border border-red-500/40 text-red-400 hover:bg-red-500/10 rounded-xl font-semibold transition"
                >

                  Finish Interview

                </button>

              </div>

            </div>

          </div>

        )}


        {/* =================================================
            LOADING QUESTIONS
        ================================================= */}

        {interview &&
          !completed &&
          questions.length === 0 &&
          !error && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">

            <div className="text-4xl mb-4">

              ⏳

            </div>

            <p className="text-slate-400">

              Loading interview questions...

            </p>

          </div>

        )}


        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="mt-10 text-center">

          <p className="text-xs text-slate-600">

            AI Mock Interview • {selectedCompany}

          </p>

        </div>


      </main>

    </div>

  );

}