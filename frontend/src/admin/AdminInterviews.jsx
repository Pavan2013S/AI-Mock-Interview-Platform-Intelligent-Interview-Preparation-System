import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminInterviews() {

  const navigate = useNavigate();

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {

    axios
      .get("http://localhost:8080/api/interviews")
      .then((response) => {

        console.log("Interviews:", response.data);

        setInterviews(response.data);

      })
      .catch((error) => {

        console.error(error);

        setError("Unable to load interviews.");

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
              Admin • Interview Management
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

          <p className="text-green-400">
            Administration
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Manage Interviews
          </h2>

          <p className="text-slate-400 mt-2">
            Monitor interview activity.
          </p>

        </div>


        {loading && (
          <div className="text-slate-400">
            Loading interviews...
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
                Interview Records
              </h3>

              <p className="text-sm text-slate-400 mt-1">
                Total interviews: {interviews.length}
              </p>

            </div>


            {interviews.length === 0 ? (

              <div className="p-10 text-center text-slate-400">
                No interviews found.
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
                        Company
                      </th>

                      <th className="text-left p-4 text-slate-400">
                        Type
                      </th>

                      <th className="text-left p-4 text-slate-400">
                        Status
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {interviews.map((interview) => (

                      <tr
                        key={interview.id}
                        className="border-t border-slate-800"
                      >

                        <td className="p-4">
                          {interview.id}
                        </td>

                        <td className="p-4">
                          {interview.user?.fullName ||
                           interview.userName ||
                           "—"}
                        </td>

                        <td className="p-4">
                          {interview.company?.name ||
                           interview.companyName ||
                           "—"}
                        </td>

                        <td className="p-4">
                          {interview.type ||
                           interview.interviewType ||
                           "—"}
                        </td>

                        <td className="p-4">

                          <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs">
                            {interview.status || "Completed"}
                          </span>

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