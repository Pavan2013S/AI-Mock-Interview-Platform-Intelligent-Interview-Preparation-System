import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminUsers() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUsers = () => {

    setLoading(true);

    axios
      .get("http://localhost:8080/api/users")
      .then((response) => {

        console.log("Users:", response.data);

        setUsers(response.data);

      })
      .catch((error) => {

        console.error("Users error:", error);

        setError("Unable to load users.");

      })
      .finally(() => {

        setLoading(false);

      });

  };


  useEffect(() => {
    loadUsers();
  }, []);


  const deleteUser = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    axios
      .delete(`http://localhost:8080/api/users/${id}/delete`)
      .then((response) => {

        alert("User deleted successfully.");

        setUsers(
          users.filter((user) => user.id !== id)
        );

      })
      .catch((error) => {

        console.error("Delete error:", error);

        alert("Unable to delete user.");

      });

  };


  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}

      <nav className="border-b border-slate-800 bg-slate-900">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div>

            <h1 className="font-bold text-lg">
              AI Mock Interview
            </h1>

            <p className="text-xs text-slate-400">
              Admin • User Management
            </p>

          </div>

          <button
            onClick={() => navigate("/admin-dashboard")}
            className="text-sm text-slate-400 hover:text-white"
          >
            ← Dashboard
          </button>

        </div>

      </nav>


      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-8">

          <p className="text-indigo-400 font-medium">
            Administration
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Manage Users
          </h2>

          <p className="text-slate-400 mt-2">
            View and manage registered users.
          </p>

        </div>


        {loading && (

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center">
            Loading users...
          </div>

        )}


        {error && (

          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 mb-6">
            <p className="text-red-400">
              {error}
            </p>
          </div>

        )}


        {!loading && !error && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">

            <div className="p-6 border-b border-slate-800">

              <h3 className="text-xl font-bold">
                Registered Users
              </h3>

              <p className="text-sm text-slate-400 mt-1">
                Total users: {users.length}
              </p>

            </div>


            {users.length === 0 ? (

              <div className="p-10 text-center text-slate-400">
                No users found.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-slate-950">

                    <tr>

                      <th className="text-left p-4 text-sm text-slate-400">
                        ID
                      </th>

                      <th className="text-left p-4 text-sm text-slate-400">
                        Name
                      </th>

                      <th className="text-left p-4 text-sm text-slate-400">
                        Email
                      </th>

                      <th className="text-left p-4 text-sm text-slate-400">
                        Mobile
                      </th>

                      <th className="text-left p-4 text-sm text-slate-400">
                        Education
                      </th>

                      <th className="text-left p-4 text-sm text-slate-400">
                        Action
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {users.map((user) => (

                      <tr
                        key={user.id}
                        className="border-t border-slate-800 hover:bg-slate-800/40"
                      >

                        <td className="p-4">
                          {user.id}
                        </td>

                        <td className="p-4 font-medium">
                          {user.fullName}
                        </td>

                        <td className="p-4 text-slate-300">
                          {user.email}
                        </td>

                        <td className="p-4 text-slate-300">
                          {user.mobile}
                        </td>

                        <td className="p-4 text-slate-300">
                          {user.education}
                        </td>

                        <td className="p-4">

                          <button
                            onClick={() => deleteUser(user.id)}
                            className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/20"
                          >
                            Delete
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