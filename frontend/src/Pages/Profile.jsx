import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Profile() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    education: "",
    skill: ""
  });


  useEffect(() => {

    /*
     * Get user ID.
     *
     * This assumes your login/register flow stores
     * the user ID in localStorage.
     */
    const userId = localStorage.getItem("userId");

    if (!userId) {
      setError("User information not found. Please login again.");
      setLoading(false);
      return;
    }


    /*
     * Get user from Spring Boot backend.
     *
     * Change the URL if your UserController uses
     * a different endpoint.
     */
    axios
      .get(`http://localhost:8080/api/users/${userId}`)
      .then((response) => {

        console.log("User profile:", response.data);

        setUser(response.data);

        setFormData({
          fullName: response.data.fullName || "",
          email: response.data.email || "",
          mobile: response.data.mobile || "",
          education: response.data.education || "",
          skill: response.data.skill || ""
        });

      })
      .catch((error) => {

        console.error("Profile error:", error);

        if (error.response) {

          setError(
            error.response.data?.message ||
            "Unable to load profile."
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


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  const updateProfile = () => {

    const userId = localStorage.getItem("userId");

    setSaving(true);
    setError("");
    setMessage("");

    axios
      .put(
        `http://localhost:8080/api/users/${userId}`,
        formData
      )
      .then((response) => {

        console.log("Profile updated:", response.data);

        setUser(response.data);

        setFormData({
          fullName: response.data.fullName || "",
          email: response.data.email || "",
          mobile: response.data.mobile || "",
          education: response.data.education || "",
          skill: response.data.skill || ""
        });

        setEditing(false);

        setMessage("Profile updated successfully.");

      })
      .catch((error) => {

        console.error("Update profile error:", error);

        if (error.response) {

          setError(
            error.response.data?.message ||
            "Unable to update profile."
          );

        } else {

          setError(
            "Cannot connect to Spring Boot backend."
          );

        }

      })
      .finally(() => {

        setSaving(false);

      });

  };


  const logout = () => {

    localStorage.removeItem("userId");
    localStorage.removeItem("selectedCompany");
    localStorage.removeItem("uploadedResume");
    localStorage.removeItem("currentInterview");
    localStorage.removeItem("interviewResult");
    localStorage.removeItem("interviewEvaluation");
    localStorage.removeItem("interviewReport");

    navigate("/login");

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
                Profile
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
      <main className="max-w-5xl mx-auto px-6 py-10">

        {/* HEADER */}
        <div className="mb-10">

          <p className="text-indigo-400 font-medium mb-2">
            Account
          </p>

          <h2 className="text-4xl font-bold mb-3">
            My Profile
          </h2>

          <p className="text-slate-400">
            View and manage your personal information.
          </p>

        </div>


        {/* LOADING */}
        {loading && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">

            <div className="w-10 h-10 mx-auto mb-5 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

            <p className="text-slate-400">
              Loading profile...
            </p>

          </div>

        )}


        {/* ERROR */}
        {!loading && error && (

          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 mb-6">

            <p className="text-red-400">
              {error}
            </p>

          </div>

        )}


        {/* PROFILE */}
        {!loading && user && (

          <div>

            {/* PROFILE HEADER */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                <div className="flex items-center gap-5">

                  <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center text-3xl font-bold">

                    {(user.fullName || "U")
                      .charAt(0)
                      .toUpperCase()}

                  </div>


                  <div>

                    <h3 className="text-2xl font-bold">
                      {user.fullName || "User"}
                    </h3>

                    <p className="text-slate-400 mt-1">
                      {user.email}
                    </p>

                  </div>

                </div>


                <button
                  onClick={() => {
                    setEditing(!editing);
                    setMessage("");
                    setError("");
                  }}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold transition"
                >
                  {editing ? "Cancel" : "Edit Profile"}
                </button>

              </div>

            </div>


            {/* SUCCESS MESSAGE */}
            {message && (

              <div className="bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl p-4 mb-6">
                {message}
              </div>

            )}


            {/* INFORMATION */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

              <h3 className="text-xl font-bold mb-7">
                Personal Information
              </h3>


              <div className="grid md:grid-cols-2 gap-6">

                {/* FULL NAME */}
                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={!editing}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 disabled:text-slate-400"
                  />

                </div>


                {/* EMAIL */}
                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={!editing}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 disabled:text-slate-400"
                  />

                </div>


                {/* MOBILE */}
                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    Mobile
                  </label>

                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    disabled={!editing}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 disabled:text-slate-400"
                  />

                </div>


                {/* EDUCATION */}
                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    Education
                  </label>

                  <input
                    type="text"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    disabled={!editing}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 disabled:text-slate-400"
                  />

                </div>


                {/* SKILLS */}
                <div className="md:col-span-2">

                  <label className="block text-sm text-slate-400 mb-2">
                    Skills
                  </label>

                  <textarea
                    name="skill"
                    value={formData.skill}
                    onChange={handleChange}
                    disabled={!editing}
                    rows="4"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 disabled:text-slate-400 resize-none"
                  />

                </div>

              </div>


              {/* SAVE */}
              {editing && (

                <div className="flex justify-end mt-8">

                  <button
                    onClick={updateProfile}
                    disabled={saving}
                    className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 rounded-xl font-semibold transition"
                  >
                    {saving
                      ? "Saving..."
                      : "Save Changes"}
                  </button>

                </div>

              )}

            </div>


            {/* ACCOUNT SECTION */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mt-6">

              <h3 className="text-xl font-bold mb-2">
                Account
              </h3>

              <p className="text-slate-400 text-sm mb-6">
                Manage your account and session.
              </p>

              <button
                onClick={logout}
                className="px-6 py-3 border border-red-500/40 text-red-400 hover:bg-red-500/10 rounded-xl font-semibold transition"
              >
                Logout
              </button>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}