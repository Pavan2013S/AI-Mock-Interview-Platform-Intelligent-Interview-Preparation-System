import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminResumes() {

  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {

    axios
      .get("http://localhost:8080/api/resumes")
      .then((response) => {

        console.log("Resumes:", response.data);

        setResumes(response.data);

      })
      .catch((error) => {

        console.error(error);

        setError("Unable to load resumes.");

      })
      .finally(() => {

        setLoading(false);

      });

  }, []);


  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <nav className="border-b border-slate-800 bg-slate-900">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">

          <div>

            <h1 className="font-bold text-lg">
              AI Mock Interview
            </h1>

            <p className="text-xs text-slate-400">
              Admin • Resume Management
            </p>

          </div>

          <button
            onClick={() => navigate("/admin-dashboard")}
            className="text-slate-400 hover:text-white"
          >
            ← Dashboard
          </button>

        </div>

      </nav>


      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-8">

          <p className="text-orange-400">
            Administration
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Manage Resumes
          </h2>

          <p className="text-slate-400 mt-2">
            View uploaded user resumes.
          </p>

        </div>


        {loading && (

          <div className="text-slate-400">
            Loading resumes...
          </div>

        )}


        {error && (

          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
            <p className="text-red-400">
              {error}
            </p>
          </div>

        )}


        {!loading && !error && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">

            <div className="p-6 border-b border-slate-800">

              <h3 className="text-xl font-bold">
                Uploaded Resumes
              </h3>

              <p className="text-sm text-slate-400 mt-1">
                Total resumes: {resumes.length}
              </p>

            </div>


            {resumes.length === 0 ? (

              <div className="p-10 text-center text-slate-400">
                No resumes found.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-slate-950">

                    <tr>

                      <th className="text-left p-4 text-slate-400">
                        ID
                      </th>

                      <th className="text-left p-4 text-slate-400">
                        User
                      </th>

                      <th className="text-left p-4 text-slate-400">
                        File
                      </th>

                      <th className="text-left p-4 text-slate-400">
                        Action
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {resumes.map((resume) => (

                      <tr
                        key={resume.id}
                        className="border-t border-slate-800"
                      >

                        <td className="p-4">
                          {resume.id}
                        </td>

                        <td className="p-4">
                          {resume.user?.fullName ||
                           resume.userName ||
                           "—"}
                        </td>

                        <td className="p-4">

                          {resume.fileName ||
                           resume.name ||
                           "Resume"}

                        </td>

                        <td className="p-4">

                          <button
                            className="px-4 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-lg"
                          >
                            View

                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        )}

      </main>

    </div>
  );
}