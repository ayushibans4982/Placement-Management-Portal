import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function StudentDashboard() {

    const student = JSON.parse(localStorage.getItem("student"));

    const [stats, setStats] = useState({
        totalApplications: 0,
        pending: 0,
        selected: 0,
        rejected: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/applications/student-stats",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStats(response.data);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to fetch dashboard"
            );

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="mb-4">
                Welcome, {student?.name} 👋
            </h2>

            {/* Statistics */}

            <div className="row mb-5">

                <div className="col-md-3">
                    <div className="card bg-primary text-white text-center shadow">
                        <div className="card-body">
                            <h5>Total Applications</h5>
                            <h2>{stats.totalApplications}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card bg-warning text-dark text-center shadow">
                        <div className="card-body">
                            <h5>Pending</h5>
                            <h2>{stats.pending}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card bg-success text-white text-center shadow">
                        <div className="card-body">
                            <h5>Selected</h5>
                            <h2>{stats.selected}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card bg-danger text-white text-center shadow">
                        <div className="card-body">
                            <h5>Rejected</h5>
                            <h2>{stats.rejected}</h2>
                        </div>
                    </div>
                </div>

            </div>

            {/* Dashboard Cards */}

            <div className="row">

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center p-3">
                        <h4>👤</h4>
                        <h5>Profile</h5>

                        <Link
                            to="/profile"
                            className="btn btn-primary mt-2"
                        >
                            View
                        </Link>

                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center p-3">
                        <h4>💼</h4>
                        <h5>Jobs</h5>

                        <Link
                            to="/jobs"
                            className="btn btn-success mt-2"
                        >
                            View Jobs
                        </Link>

                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center p-3">
                        <h4>📄</h4>
                        <h5>Applications</h5>

                        <Link
                            to="/my-applications"
                            className="btn btn-warning mt-2"
                        >
                            My Applications
                        </Link>

                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center p-3">
                        <h4>🚪</h4>
                        <h5>Logout</h5>

                        <button
                            className="btn btn-danger mt-2"
                            onClick={() => {

                                localStorage.removeItem("token");
                                localStorage.removeItem("student");

                                window.location.href = "/";

                            }}
                        >
                            Logout
                        </button>

                    </div>
                </div>

            </div>

        </div>

    );

}

export default StudentDashboard;