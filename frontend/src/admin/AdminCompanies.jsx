import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminCompanies() {

  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    companyName: "",
    companyType: ""
  });


  // =====================================================
  // GET ALL COMPANIES
  // =====================================================

  const loadCompanies = () => {

    setLoading(true);
    setError("");

    axios
      .get("http://localhost:8080/api/companies")

      .then((response) => {

        console.log("Companies:", response.data);

        setCompanies(response.data);

      })

      .catch((error) => {

        console.error("Load companies error:", error);

        setError("Unable to load companies.");

      })

      .finally(() => {

        setLoading(false);

      });
  };


  useEffect(() => {

    loadCompanies();

  }, []);


  // =====================================================
  // HANDLE INPUT
  // =====================================================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // =====================================================
  // OPEN ADD FORM
  // =====================================================

  const openAddForm = () => {

    setEditingId(null);

    setFormData({
      companyName: "",
      companyType: ""
    });

    setShowForm(true);

    setError("");
  };


  // =====================================================
  // OPEN UPDATE FORM
  // =====================================================

  const openEditForm = (company) => {

    setEditingId(company.id);

    setFormData({
      companyName: company.companyName,
      companyType: company.companyType
    });

    setShowForm(true);

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };


  // =====================================================
  // CANCEL FORM
  // =====================================================

  const cancelForm = () => {

    setShowForm(false);

    setEditingId(null);

    setFormData({
      companyName: "",
      companyType: ""
    });

    setError("");
  };


  // =====================================================
  // ADD / UPDATE COMPANY
  // =====================================================

  const handleSubmit = (e) => {

    e.preventDefault();

    setError("");


    // ================= UPDATE =================

    if (editingId !== null) {

      axios
        .put(
          `http://localhost:8080/api/companies/${editingId}`,
          formData
        )

        .then((response) => {

          console.log("Company updated:", response.data);

          setCompanies(
            companies.map((company) =>
              company.id === editingId
                ? response.data
                : company
            )
          );

          alert("Company updated successfully.");

          cancelForm();

        })

        .catch((error) => {

          console.error("Update company error:", error);

          setError("Unable to update company.");

        });

      return;
    }


    // ================= ADD =================

    axios
      .post(
        "http://localhost:8080/api/companies",
        formData
      )

      .then((response) => {

        console.log("Company added:", response.data);

        setCompanies([
          ...companies,
          response.data
        ]);

        alert("Company added successfully.");

        cancelForm();

      })

      .catch((error) => {

        console.error("Add company error:", error);

        setError("Unable to add company.");

      });

  };


  // =====================================================
  // DELETE COMPANY
  // =====================================================

  const deleteCompany = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this company?"
    );

    if (!confirmDelete) {
      return;
    }


    axios
      .delete(
        `http://localhost:8080/api/companies/${id}`
      )

      .then((response) => {

        console.log("Delete response:", response.data);

        setCompanies(
          companies.filter(
            (company) => company.id !== id
          )
        );

        alert("Company deleted successfully.");

      })

      .catch((error) => {

        console.error("Delete company error:", error);

        setError("Unable to delete company.");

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

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 bg-purple-600 rounded-xl flex items-center justify-center font-bold">
              AI
            </div>

            <div>

              <h1 className="font-bold text-lg">
                AI Mock Interview
              </h1>

              <p className="text-xs text-slate-400">
                Admin Panel
              </p>

            </div>

          </div>


          <button
            onClick={() => navigate("/admin-dashboard")}
            className="px-5 py-2 border border-slate-700 rounded-lg text-slate-300 hover:bg-slate-800 transition"
          >
            ← Admin Dashboard
          </button>

        </div>

      </nav>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

          <div>

            <p className="text-purple-400 font-medium mb-2">
              Administration
            </p>

            <h2 className="text-4xl font-bold">
              Manage Companies
            </h2>

            <p className="text-slate-400 mt-2">
              Add, update, view and remove companies
              available for interviews.
            </p>

          </div>


          <button
            onClick={showForm ? cancelForm : openAddForm}
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold transition"
          >

            {showForm
              ? "Cancel"
              : "+ Add Company"
            }

          </button>

        </div>


        {/* ERROR */}

        {error && (

          <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4">

            {error}

          </div>

        )}


        {/* =====================================================
            ADD / UPDATE FORM
        ===================================================== */}

        {showForm && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mb-10">

            <h3 className="text-2xl font-bold mb-6">

              {editingId !== null
                ? "Update Company"
                : "Add New Company"
              }

            </h3>


            <form onSubmit={handleSubmit}>

              <div className="grid md:grid-cols-2 gap-6">


                {/* COMPANY NAME */}

                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    Company Name
                  </label>

                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Example: Google"
                    required
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  />

                </div>


                {/* COMPANY TYPE */}

                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    Company Type
                  </label>

                  <select
                    name="companyType"
                    value={formData.companyType}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                  >

                    <option value="">
                      Select Company Type
                    </option>

                    <option value="Product Based">
                      Product Based
                    </option>

                    <option value="Service Based">
                      Service Based
                    </option>

                    <option value="Startup">
                      Startup
                    </option>

                    <option value="MNC">
                      MNC
                    </option>

                  </select>

                </div>

              </div>


              {/* BUTTONS */}

              <div className="flex justify-end gap-4 mt-7">

                <button
                  type="button"
                  onClick={cancelForm}
                  className="px-6 py-3 border border-slate-700 rounded-xl text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="px-7 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold"
                >

                  {editingId !== null
                    ? "Update Company"
                    : "Add Company"
                  }

                </button>

              </div>

            </form>

          </div>

        )}


        {/* =====================================================
            COMPANY STATISTICS
        ===================================================== */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">


          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <p className="text-slate-400 text-sm">
              Total Companies
            </p>

            <h3 className="text-4xl font-bold mt-2">
              {companies.length}
            </h3>

          </div>


          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <p className="text-slate-400 text-sm">
              Product Based
            </p>

            <h3 className="text-4xl font-bold mt-2">
              {
                companies.filter(
                  (company) =>
                    company.companyType === "Product Based"
                ).length
              }
            </h3>

          </div>


          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <p className="text-slate-400 text-sm">
              Service Based
            </p>

            <h3 className="text-4xl font-bold mt-2">
              {
                companies.filter(
                  (company) =>
                    company.companyType === "Service Based"
                ).length
              }
            </h3>

          </div>

        </div>


        {/* =====================================================
            COMPANY LIST
        ===================================================== */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">


          <div className="p-7 border-b border-slate-800">

            <h3 className="text-2xl font-bold">
              All Companies
            </h3>

            <p className="text-sm text-slate-400 mt-1">
              Companies stored in the database.
            </p>

          </div>


          {/* LOADING */}

          {loading && (

            <div className="p-12 text-center">

              <p className="text-slate-400">
                Loading companies...
              </p>

            </div>

          )}


          {/* EMPTY */}

          {!loading && companies.length === 0 && (

            <div className="p-12 text-center">

              <div className="text-6xl mb-5">
                🏢
              </div>

              <h3 className="text-xl font-semibold">
                No Companies Found
              </h3>

              <p className="text-slate-400 mt-2">
                Add your first company using the
                Add Company button.
              </p>

            </div>

          )}


          {/* COMPANY LIST */}

          {!loading && companies.length > 0 && (

            <div className="divide-y divide-slate-800">

              {companies.map((company) => (

                <div
                  key={company.id}
                  className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5 hover:bg-slate-800/30 transition"
                >


                  {/* COMPANY DETAILS */}

                  <div className="flex items-center gap-5">

                    <div className="w-14 h-14 bg-purple-500/10 rounded-xl flex items-center justify-center text-2xl">
                      🏢
                    </div>


                    <div>

                      <h4 className="text-xl font-bold">
                        {company.companyName}
                      </h4>

                      <p className="text-purple-400 text-sm mt-1">
                        {company.companyType}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        Company ID: {company.id}
                      </p>

                    </div>

                  </div>


                  {/* ACTIONS */}

                  <div className="flex gap-3">


                    <button
                      onClick={() =>
                        openEditForm(company)
                      }
                      className="px-5 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-lg hover:bg-blue-500/20 transition"
                    >
                      Edit
                    </button>


                    <button
                      onClick={() =>
                        deleteCompany(company.id)
                      }
                      className="px-5 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/20 transition"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>


        {/* FOOTER */}

        <div className="text-center mt-10">

          <p className="text-xs text-slate-600">
            AI Mock Interview • Company Administration
          </p>

        </div>

      </main>

    </div>
  );
}