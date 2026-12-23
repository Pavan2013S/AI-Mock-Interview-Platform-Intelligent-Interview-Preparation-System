import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    education: "",
    skill: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // Password validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 5) {
      setError("Password must contain at least 5 characters.");
      return;
    }

    setLoading(true);

    // Data sent to Spring Boot
    const registerData = {
      fullName: formData.fullName,
      email: formData.email,
      mobile: formData.mobile,
      education: formData.education,
      skill: formData.skill,
      password: formData.password,
    };

    axios
      .post(
        "http://localhost:8080/api/auth/register",
        registerData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("Register response:", response.data);

        setMessage("Account created successfully!");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      })
      .catch((error) => {
        console.error("Registration error:", error);

        if (error.response) {
          setError(
            error.response.data?.message ||
            "Registration failed. Please check your details."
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
      <nav className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <div
            className="flex cursor-pointer items-center gap-3"
            onClick={() => navigate("/")}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
              <BrainCircuit size={23} />
            </div>

            <div>
              <h1 className="font-bold">
                InterviewAI
              </h1>

              <p className="text-xs text-slate-400">
                AI Mock Interview Platform
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/login")}
            className="text-sm text-slate-300 hover:text-white"
          >
            Already have an account?
            <span className="ml-1 text-blue-500">
              Sign In
            </span>
          </button>

        </div>
      </nav>


      {/* MAIN */}
      <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden items-center justify-center px-10 lg:flex">

          <div className="max-w-lg">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <BrainCircuit size={16} />
              AI-Powered Interview Preparation
            </div>

            <h1 className="text-5xl font-bold leading-tight">
              Start Your
              <span className="block text-blue-500">
                AI Interview Journey
              </span>
            </h1>

            <p className="mt-6 leading-7 text-slate-400">
              Create your account and prepare for company-specific
              mock interviews powered by AI. Build confidence,
              improve your skills, and get ready for your dream role.
            </p>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-slate-300">
                  AI-generated interview questions
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-slate-300">
                  Company-specific interview preparation
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-slate-300">
                  Detailed performance evaluation
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-slate-300">
                  Personalized interview reports
                </span>
              </div>

            </div>

          </div>

        </div>


        {/* RIGHT SIDE - REGISTER FORM */}
        <div className="flex items-center justify-center px-5 py-10">

          <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-7 shadow-2xl">

            <button
              onClick={() => navigate("/")}
              className="mb-5 flex items-center gap-2 text-sm text-slate-400 hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to Home
            </button>

            <h2 className="text-2xl font-bold">
              Create Account
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Fill in your details to get started with your professional
              AI coaching.
            </p>


            {/* SUCCESS MESSAGE */}
            {message && (
              <div className="mt-5 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
                {message}
              </div>
            )}


            {/* ERROR MESSAGE */}
            {error && (
              <div className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}


            <form
              onSubmit={handleRegister}
              className="mt-6 space-y-5"
            >

              {/* NAME + EMAIL */}
              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>

              </div>


              {/* MOBILE + EDUCATION */}
              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Education
                  </label>

                  <select
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="">
                      Select level
                    </option>

                    <option value="Diploma">
                      Diploma
                    </option>

                    <option value="BE Computer">
                      BE Computer
                    </option>

                    <option value="BTech Computer">
                      BTech Computer
                    </option>

                    <option value="MCA">
                      MCA
                    </option>

                    <option value="MTech">
                      MTech
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>
                </div>

              </div>


              {/* SKILL */}
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Primary Skill / Domain
                </label>

                <select
                  name="skill"
                  value={formData.skill}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                >

                  <option value="">
                    Select your domain
                  </option>

                  <option value="Java Spring Boot">
                    Java / Spring Boot
                  </option>

                  <option value="React JS">
                    React JS
                  </option>

                  <option value="Python">
                    Python
                  </option>

                  <option value="Data Science">
                    Data Science
                  </option>

                  <option value="Data Analytics">
                    Data Analytics
                  </option>

                  <option value="Cybersecurity">
                    Cybersecurity
                  </option>

                  <option value="Cloud Computing">
                    Cloud Computing
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>


              {/* PASSWORD */}
              <div>

                <label className="mb-2 block text-sm text-slate-300">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 pr-12 text-sm outline-none placeholder:text-slate-600 focus:border-blue-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

                <p className="mt-1 text-xs text-slate-600">
                  Use at least 5 characters.
                </p>

              </div>


              {/* CONFIRM PASSWORD */}
              <div>

                <label className="mb-2 block text-sm text-slate-300">
                  Confirm Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 pr-12 text-sm outline-none placeholder:text-slate-600 focus:border-blue-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>


              {/* TERMS */}
              <div className="flex items-start gap-2">

                <input
                  type="checkbox"
                  required
                  className="mt-1"
                />

                <p className="text-xs leading-5 text-slate-500">
                  I agree to the Terms & Conditions and
                  Privacy Policy.
                </p>

              </div>


              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 py-3.5 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Creating Account..."
                  : "Create Account"}
              </button>

            </form>


            {/* LOGIN */}
            <div className="mt-6 text-center text-sm text-slate-500">

              Already have an account?

              <button
                onClick={() => navigate("/login")}
                className="ml-1 font-medium text-blue-500 hover:text-blue-400"
              >
                Sign In
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}