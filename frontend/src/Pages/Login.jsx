import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {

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

    /*
     * Connect to Spring Boot backend
     *
     * Existing backend:
     * POST /api/auth/login
     */

    axios
      .post(
        "http://localhost:8080/api/auth/login",
        formData
      )
      .then((response) => {

        console.log("Login response:", response.data);

        /*
         * If backend returns the complete user
         */
        const user = response.data;

        /*
         * Save user ID for Profile/Dashboard
         */
        if (user?.id) {
          localStorage.setItem(
            "userId",
            user.id
          );
        }

        /*
         * Save user information
         */
        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );

        /*
         * Login status
         */
        localStorage.setItem(
          "isLoggedIn",
          "true"
        );

        /*
         * Go to Dashboard
         */
        navigate("/dashboard");

      })
      .catch((error) => {

    console.error("Login error:", error);

    if (error.response) {

        setError(
            error.response.data?.message ||
            error.response.data ||
            "Invalid email or password."
        );

    } else {

        setError(
            "Unable to connect to the backend. Make sure Spring Boot is running."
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
            Welcome Back
          </h1>

          <p className="text-slate-400 mt-2">
            Sign in to continue your AI interview preparation
          </p>

        </div>


        {/* LOGIN CARD */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

          <form onSubmit={handleLogin}>

            {/* EMAIL */}

            <div className="mb-5">

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              />

            </div>


            {/* PASSWORD */}

            <div className="mb-6">

              <div className="flex justify-between items-center mb-2">

                <label className="block text-sm font-medium text-slate-300">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs text-indigo-400 hover:text-indigo-300"
                >
                  Forgot Password?
                </button>

              </div>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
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
                : "Sign In"}

            </button>

          </form>


          {/* REGISTER */}

          <div className="flex items-center gap-3 my-7">

            <div className="flex-1 h-px bg-slate-800"></div>

            <span className="text-xs text-slate-500">
              OR
            </span>

            <div className="flex-1 h-px bg-slate-800"></div>

          </div>


          <p className="text-center text-sm text-slate-400">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              Create Account
            </Link>

          </p>

        </div>


        {/* BACK HOME */}

        <div className="text-center mt-6">

          <Link
            to="/"
            className="text-sm text-slate-500 hover:text-slate-300"
          >
            ← Back to Home
          </Link>

        </div>


        {/* FOOTER */}

        <p className="text-center text-xs text-slate-600 mt-8">
          AI Mock Interview Platform
        </p>

      </div>

    </div>
  );
}