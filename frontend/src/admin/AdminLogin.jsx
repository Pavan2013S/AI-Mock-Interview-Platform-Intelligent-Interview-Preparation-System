import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleLogin = (e) => {

    e.preventDefault();

    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);

    axios
      .post(
        "http://localhost:8080/api/admin/login",
        formData
      )
      .then((response) => {

        console.log("Admin Login:", response.data);

        // Save admin login status
        localStorage.setItem("isAdminLoggedIn", "true");

        // Go to admin dashboard
        navigate("/admin/dashboard");

      })
      .catch((error) => {

        console.error("Admin Login Error:", error);

        if (error.response) {

          setError(
            typeof error.response.data === "string"
              ? error.response.data
              : error.response.data?.message ||
                "Invalid admin credentials."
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

  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md">

        {/* LOGO */}

        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto bg-indigo-600 rounded-2xl flex items-center justify-center text-xl font-bold mb-5">
            AI
          </div>

          <h1 className="text-3xl font-bold">
            Admin Login
          </h1>

          <p className="text-slate-400 mt-2">
            AI Mock Interview Administration
          </p>

        </div>


        {/* LOGIN CARD */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

          <form onSubmit={handleLogin}>

            {/* EMAIL */}

            <div className="mb-5">

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Admin Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter admin email"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              />

            </div>


            {/* PASSWORD */}

            <div className="mb-6">

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Admin Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter admin password"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              />

            </div>


            {/* ERROR */}

            {error && (

              <div className="mb-5 bg-red-500/10 border border-red-500/30 rounded-xl p-4">

                <p className="text-sm text-red-400">
                  {error}
                </p>

              </div>

            )}


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:text-slate-400 py-3.5 rounded-xl font-semibold transition"
            >

              {loading
                ? "Signing In..."
                : "Admin Sign In"}

            </button>

          </form>


          {/* BACK */}

          <button
            onClick={() => navigate("/")}
            className="w-full mt-6 text-sm text-slate-500 hover:text-slate-300"
          >
            ← Back to Home
          </button>

        </div>


        {/* FOOTER */}

        <p className="text-center text-xs text-slate-600 mt-8">
          Admin access only
        </p>

      </div>

    </div>
  );
}