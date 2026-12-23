import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ResumeUpload() {

  const navigate = useNavigate();

  const selectedCompany = JSON.parse(
    localStorage.getItem("selectedCompany")
  );

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Handle file selection
  const handleFileChange = (e) => {

    const selectedFile = e.target.files[0];

    setMessage("");
    setError("");

    if (!selectedFile) {
      return;
    }

    // Allowed file types
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {

      setError("Please upload a PDF, DOC or DOCX file.");
      setFile(null);

      return;
    }

    setFile(selectedFile);
  };


  // Upload resume
  const handleUpload = () => {

    if (!file) {

      setError("Please select your resume first.");

      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    const formData = new FormData();

    formData.append("file", file);

    axios
      .post(
        "http://localhost:8080/api/resume/upload",
        formData
      )
      .then((response) => {

        console.log("Resume upload response:", response.data);

        setMessage("Resume uploaded successfully!");

        // Save resume response
        if (response.data) {

          localStorage.setItem(
            "uploadedResume",
            JSON.stringify(response.data)
          );

        }

        // Go to interview page
        setTimeout(() => {

          navigate("/interview");

        }, 1000);

      })
      .catch((error) => {

        console.error("Resume upload error:", error);

        if (error.response) {

          setError(
            error.response.data?.message ||
            "Resume upload failed."
          );

        } else {

          setError(
            "Cannot connect to the backend. Make sure Spring Boot is running."
          );

        }

      })
      .finally(() => {

        setLoading(false);

      });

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
                Interview Preparation Platform
              </p>

            </div>

          </div>


          <button
            onClick={() => navigate("/company-selection")}
            className="text-sm text-slate-400 hover:text-white"
          >
            ← Back
          </button>

        </div>

      </nav>


      {/* MAIN */}

      <main className="max-w-4xl mx-auto px-6 py-12">

        {/* STEP */}

        <div className="mb-10">

          <p className="text-indigo-400 font-medium mb-2">
            Step 2 of 4
          </p>

          <h2 className="text-4xl font-bold mb-3">
            Upload Your Resume
          </h2>

          <p className="text-slate-400">
            Upload your latest resume so the AI can prepare an
            interview based on your skills and experience.
          </p>

        </div>


        {/* SELECTED COMPANY */}

        {selectedCompany && (

          <div className="mb-6 bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-5">

            <p className="text-sm text-slate-400">
              Selected Company
            </p>

            <h3 className="text-xl font-semibold text-indigo-400 mt-1">
              {selectedCompany}
            </h3>

          </div>

        )}


        {/* UPLOAD CARD */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

          <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-2xl p-12 text-center transition">

            <div className="w-16 h-16 mx-auto mb-5 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-3xl">
              📄
            </div>


            <h3 className="text-xl font-semibold mb-2">
              Upload your resume
            </h3>


            <p className="text-slate-400 text-sm mb-6">
              PDF, DOC or DOCX files are supported
            </p>


            {/* FILE INPUT */}

            <label className="inline-block">

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />

              <span className="cursor-pointer inline-block bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-semibold transition">
                Choose Resume
              </span>

            </label>


            {/* SELECTED FILE */}

            {file && (

              <div className="mt-6 bg-slate-800 rounded-xl p-4 text-left">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="font-medium">
                      {file.name}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                  </div>

                  <span className="text-green-400">
                    ✓
                  </span>

                </div>

              </div>

            )}

          </div>


          {/* SUCCESS */}

          {message && (

            <div className="mt-6 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg p-4 text-sm">
              {message}
            </div>

          )}


          {/* ERROR */}

          {error && (

            <div className="mt-6 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-4 text-sm">
              {error}
            </div>

          )}


          {/* UPLOAD BUTTON */}

          <button
            onClick={handleUpload}
            disabled={loading || !file}
            className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:text-slate-500 py-3.5 rounded-lg font-semibold transition"
          >

            {loading
              ? "Uploading Resume..."
              : "Upload & Continue"}

          </button>

        </div>


        {/* INFORMATION */}

        <div className="grid md:grid-cols-3 gap-4 mt-8">

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

            <div className="text-xl mb-3">
              🔒
            </div>

            <h4 className="font-semibold mb-2">
              Secure
            </h4>

            <p className="text-sm text-slate-400">
              Your resume is processed securely by the application.
            </p>

          </div>


          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

            <div className="text-xl mb-3">
              🤖
            </div>

            <h4 className="font-semibold mb-2">
              AI Analysis
            </h4>

            <p className="text-sm text-slate-400">
              Your skills and experience can be used for interview preparation.
            </p>

          </div>


          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

            <div className="text-xl mb-3">
              🎯
            </div>

            <h4 className="font-semibold mb-2">
              Personalized
            </h4>

            <p className="text-sm text-slate-400">
              Interview questions can be tailored to your profile.
            </p>

          </div>

        </div>


        {/* PROGRESS */}

        <div className="mt-10">

          <div className="flex justify-between text-sm mb-3">

            <span className="text-slate-400">
              Interview Setup
            </span>

            <span className="text-indigo-400">
              50%
            </span>

          </div>


          <div className="h-2 bg-slate-800 rounded-full">

            <div className="h-2 w-1/2 bg-indigo-600 rounded-full">
            </div>

          </div>

        </div>

      </main>

    </div>

  );
}