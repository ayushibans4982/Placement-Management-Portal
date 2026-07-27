import { Link } from "react-router-dom";

function StudentDashboard() {

    const student = JSON.parse(localStorage.getItem("student"));

    return (

        <div className="container mt-5">

            <h2 className="mb-4">
                Welcome, {student?.name} 👋
            </h2>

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