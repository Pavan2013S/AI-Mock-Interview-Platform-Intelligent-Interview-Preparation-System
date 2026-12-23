import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminQuestions() {

  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [companies, setCompanies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [companyLoading, setCompanyLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // =====================================================
  // FORM DATA
  // =====================================================

  const [formData, setFormData] = useState({
    questionText: "",
    answer: "",
    category: "",
    difficulty: "Easy",
    company: "",
    questionType: "COMPANY"
  });


  // =====================================================
  // GET ALL QUESTIONS
  // =====================================================

  const getQuestions = () => {

    setLoading(true);

    axios
      .get("http://localhost:8080/api/question")
      .then((response) => {

        console.log("Questions:", response.data);

        setQuestions(response.data);

      })
      .catch((error) => {

        console.error("Question loading error:", error);

        setError("Unable to load questions.");

      })
      .finally(() => {

        setLoading(false);

      });

  };


  // =====================================================
  // GET COMPANIES FROM DATABASE
  // =====================================================

  const getCompanies = () => {

    setCompanyLoading(true);

    axios
      .get("http://localhost:8080/api/company/all")
      .then((response) => {

        console.log("Companies:", response.data);

        /*
         Backend returns:

         [
           "Google",
           "TCS",
           "Infosys"
         ]
        */

        setCompanies(response.data);

      })
      .catch((error) => {

        console.error("Company loading error:", error);

        setError(
          "Unable to load companies. Please make sure the backend is running."
        );

      })
      .finally(() => {

        setCompanyLoading(false);

      });

  };


  // =====================================================
  // LOAD DATA
  // =====================================================

  useEffect(() => {

    getQuestions();
    getCompanies();

  }, []);


  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

  };


  // =====================================================
  // RESET FORM
  // =====================================================

  const resetForm = () => {

    setFormData({
      questionText: "",
      answer: "",
      category: "",
      difficulty: "Easy",
      company: "",
      questionType: "COMPANY"
    });

    setEditingId(null);

    setError("");
    setMessage("");

  };


  // =====================================================
  // ADD / UPDATE QUESTION
  // =====================================================

  const handleSubmit = (e) => {

    e.preventDefault();

    setError("");
    setMessage("");


    // =====================================================
    // VALIDATION
    // =====================================================

    if (!formData.questionText.trim()) {

      setError("Please enter the question.");

      return;

    }

    if (!formData.answer.trim()) {

      setError("Please enter the correct/reference answer.");

      return;

    }

    if (!formData.category) {

      setError("Please select a category.");

      return;

    }

    if (!formData.company) {

      setError("Please select a company.");

      return;

    }


    // =====================================================
    // UPDATE
    // =====================================================

    if (editingId) {

      axios
        .put(
          `http://localhost:8080/api/question/update/${editingId}`,
          formData
        )
        .then((response) => {

          console.log("Updated question:", response.data);

          setMessage("Question updated successfully.");

          resetForm();

          getQuestions();

        })
        .catch((error) => {

          console.error("Update question error:", error);

          if (error.response) {

            console.error(
              "Backend response:",
              error.response.data
            );

          }

          setError("Unable to update question.");

        });

    }


    // =====================================================
    // ADD
    // =====================================================

    else {

      axios
        .post(
          "http://localhost:8080/api/question/save",
          formData
        )
        .then((response) => {

          console.log("Saved question:", response.data);

          setMessage("Question added successfully.");

          resetForm();

          getQuestions();

        })
        .catch((error) => {

          console.error("Add question error:", error);

          if (error.response) {

            console.error(
              "Backend response:",
              error.response.data
            );

          }

          setError("Unable to add question.");

        });

    }

  };


  // =====================================================
  // EDIT QUESTION
  // =====================================================

  const editQuestion = (question) => {

    setEditingId(question.id);

    setFormData({
      questionText: question.questionText || "",
      answer: question.answer || "",
      category: question.category || "",
      difficulty: question.difficulty || "Easy",
      company: question.company || "",
      questionType: question.questionType || "COMPANY"
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };


  // =====================================================
  // DELETE QUESTION
  // =====================================================

  const deleteQuestion = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this question?"
    );

    if (!confirmDelete) {
      return;
    }


    axios
      .delete(
        `http://localhost:8080/api/question/delete/${id}`
      )
      .then((response) => {

        console.log("Delete response:", response.data);

        setMessage("Question deleted successfully.");

        getQuestions();

      })
      .catch((error) => {

        console.error("Delete question error:", error);

        setError("Unable to delete question.");

      });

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
            onClick={() => navigate("/admin-dashboard")}
          >

            <div className="w-11 h-11 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">
              AI
            </div>

            <div>

              <h1 className="font-bold text-lg">
                AI Mock Interview
              </h1>

              <p className="text-xs text-slate-400">
                Question Management
              </p>

            </div>

          </div>


          {/* NAV BUTTONS */}

          <div className="flex items-center gap-4">

            <button
              onClick={() => navigate("/admin-dashboard")}
              className="px-4 py-2 text-sm text-slate-300 hover:text-white"
            >
              ← Dashboard
            </button>


            <button
              onClick={() => {

                localStorage.removeItem("adminLoggedIn");
                localStorage.removeItem("admin");

                navigate("/admin-login");

              }}
              className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-sm hover:bg-red-500/20"
            >
              Logout
            </button>

          </div>

        </div>

      </nav>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* HEADER */}

        <div className="mb-8">

          <p className="text-indigo-400 font-medium mb-2">
            Administration
          </p>

          <h2 className="text-4xl font-bold mb-3">
            Question Management
          </h2>

          <p className="text-slate-400 max-w-2xl">
            Create and manage company interview questions
            with their correct reference answers.
          </p>

        </div>


        {/* =====================================================
            SUCCESS MESSAGE
        ===================================================== */}

        {message && (

          <div className="mb-6 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl p-4">

            {message}

          </div>

        )}


        {/* =====================================================
            ERROR MESSAGE
        ===================================================== */}

        {error && (

          <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4">

            {error}

          </div>

        )}


        {/* =====================================================
            ADD / EDIT FORM
        ===================================================== */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-10">


          <div className="mb-7">

            <h3 className="text-2xl font-bold">

              {editingId
                ? "Edit Question"
                : "Add New Question"}

            </h3>

            <p className="text-sm text-slate-400 mt-1">
              Add the question and the correct answer that
              AI will use for answer verification.
            </p>

          </div>


          <form onSubmit={handleSubmit}>


            {/* =================================================
                QUESTION
            ================================================= */}

            <div className="mb-6">

              <label className="block text-sm text-slate-300 mb-2">

                Interview Question *

              </label>

              <textarea
                name="questionText"
                value={formData.questionText}
                onChange={handleChange}
                rows="4"
                placeholder="Example: What is Java?"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 resize-none"
              />

            </div>


            {/* =================================================
                CORRECT ANSWER
            ================================================= */}

            <div className="mb-6">

              <label className="block text-sm text-slate-300 mb-2">

                Correct / Reference Answer *

              </label>

              <textarea
                name="answer"
                value={formData.answer}
                onChange={handleChange}
                rows="5"
                placeholder="Enter the correct/reference answer. AI will compare the user's answer with this answer."
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 resize-none"
              />

              <p className="text-xs text-slate-500 mt-2">
                This answer will be used as the reference answer
                during Company Interview evaluation.
              </p>

            </div>


            {/* =================================================
                GRID
            ================================================= */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">


              {/* COMPANY */}

              <div>

                <label className="block text-sm text-slate-300 mb-2">

                  Company *

                </label>

                <select
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  disabled={companyLoading}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 disabled:opacity-50"
                >

                  <option value="">

                    {companyLoading
                      ? "Loading companies..."
                      : "Select Company"}

                  </option>


                  {companies.map((company, index) => (

                    <option
                      key={index}
                      value={company}
                    >
                      {company}
                    </option>

                  ))}

                </select>


                {!companyLoading &&
                  companies.length === 0 && (

                    <p className="text-xs text-red-400 mt-2">

                      No companies available.
                      Add a company from Company Management first.

                    </p>

                  )}

              </div>


              {/* CATEGORY */}

              <div>

                <label className="block text-sm text-slate-300 mb-2">

                  Category *

                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                >

                  <option value="">
                    Select Category
                  </option>

                  <option value="Java">
                    Java
                  </option>

                  <option value="Spring Boot">
                    Spring Boot
                  </option>

                  <option value="React">
                    React
                  </option>

                  <option value="SQL">
                    SQL
                  </option>

                  <option value="DSA">
                    DSA
                  </option>

                  <option value="Database">
                    Database
                  </option>

                  <option value="HR">
                    HR
                  </option>

                </select>

              </div>


              {/* DIFFICULTY */}

              <div>

                <label className="block text-sm text-slate-300 mb-2">

                  Difficulty

                </label>

                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                >

                  <option value="Easy">
                    Easy
                  </option>

                  <option value="Medium">
                    Medium
                  </option>

                  <option value="Hard">
                    Hard
                  </option>

                </select>

              </div>


              {/* QUESTION TYPE */}

              <div>

                <label className="block text-sm text-slate-300 mb-2">

                  Question Type

                </label>

                <select
                  name="questionType"
                  value={formData.questionType}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                >

                  <option value="COMPANY">
                    Company
                  </option>

                  <option value="TECHNICAL">
                    Technical
                  </option>

                  <option value="HR">
                    HR
                  </option>

                </select>

              </div>

            </div>


            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="flex justify-end gap-4 mt-8">


              {editingId && (

                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 border border-slate-700 rounded-xl text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>

              )}


              <button
                type="submit"
                disabled={
                  companyLoading ||
                  companies.length === 0
                }
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-xl font-semibold"
              >

                {editingId
                  ? "Update Question"
                  : "Add Question"}

              </button>

            </div>

          </form>

        </div>


        {/* =====================================================
            QUESTIONS LIST
        ===================================================== */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">


          {/* HEADER */}

          <div className="p-7 border-b border-slate-800">

            <h3 className="text-2xl font-bold">
              All Questions
            </h3>

            <p className="text-sm text-slate-400 mt-1">
              {questions.length} questions available
            </p>

          </div>


          {/* LOADING */}

          {loading && (

            <div className="p-12 text-center text-slate-400">

              Loading questions...

            </div>

          )}


          {/* EMPTY */}

          {!loading && questions.length === 0 && (

            <div className="p-12 text-center">

              <div className="text-5xl mb-4">
                📝
              </div>

              <h4 className="text-xl font-semibold mb-2">
                No Questions Yet
              </h4>

              <p className="text-slate-400">
                Add your first company interview question above.
              </p>

            </div>

          )}


          {/* QUESTIONS */}

          {!loading && questions.length > 0 && (

            <div className="divide-y divide-slate-800">

              {questions.map((question, index) => (

                <div
                  key={question.id}
                  className="p-6 hover:bg-slate-800/40 transition"
                >

                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">


                    {/* QUESTION DETAILS */}

                    <div className="flex gap-4 flex-1">


                      {/* NUMBER */}

                      <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center font-bold flex-shrink-0">

                        {index + 1}

                      </div>


                      <div className="flex-1">


                        {/* QUESTION */}

                        <h4 className="font-semibold text-lg">

                          {question.questionText}

                        </h4>


                        {/* REFERENCE ANSWER */}

                        <div className="mt-4 bg-slate-950 border border-slate-800 rounded-xl p-4">

                          <p className="text-xs text-indigo-400 font-semibold mb-2">

                            ✓ CORRECT / REFERENCE ANSWER

                          </p>

                          <p className="text-sm text-slate-300 leading-relaxed">

                            {question.answer || "No reference answer available."}

                          </p>

                        </div>


                        {/* TAGS */}

                        <div className="flex flex-wrap gap-2 mt-4">


                          <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-xs">

                            🏢 {question.company || "No Company"}

                          </span>


                          <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs">

                            {question.category || "No Category"}

                          </span>


                          <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs">

                            {question.difficulty || "Unknown"}

                          </span>


                          <span className="px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full text-xs">

                            {question.questionType || "COMPANY"}

                          </span>

                        </div>

                      </div>

                    </div>


                    {/* ACTIONS */}

                    <div className="flex gap-3 flex-shrink-0">

                      <button
                        onClick={() => editQuestion(question)}
                        className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20 rounded-lg text-sm"
                      >
                        Edit
                      </button>


                      <button
                        onClick={() => deleteQuestion(question.id)}
                        className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-lg text-sm"
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>


        {/* =====================================================
            FOOTER
        ===================================================== */}

        <div className="text-center mt-8">

          <p className="text-xs text-slate-600">

            AI Mock Interview • Admin Question Management

          </p>

        </div>

      </main>

    </div>

  );

}