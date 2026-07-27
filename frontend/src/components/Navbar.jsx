import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const studentToken = localStorage.getItem("token");
    const companyToken = localStorage.getItem("companyToken");

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("student");

        localStorage.removeItem("companyToken");
        localStorage.removeItem("company");

        navigate("/");

        window.location.reload();

    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <Link className="navbar-brand" to="/">
                    Placement Portal
                </Link>

                <div className="navbar-nav ms-auto">

                    <Link className="nav-link" to="/">
                        Home
                    </Link>

                    <Link className="nav-link" to="/jobs">
                        Jobs
                    </Link>

                    {/* Guest */}

                    {!studentToken && !companyToken && (
                        <>
                            <Link className="nav-link" to="/student-login">
                                Student Login
                            </Link>

                            <Link className="nav-link" to="/student-register">
                                Student Register
                            </Link>

                            <Link className="nav-link" to="/company-login">
                                Company Login
                            </Link>

                            <Link className="nav-link" to="/company-register">
                                Company Register
                            </Link>
                        </>
                    )}

                    {/* Student */}

                    {studentToken && (
                        <>
                            <Link className="nav-link" to="/profile">
                                Profile
                            </Link>

                            <Link className="nav-link" to="/my-applications">
                                My Applications
                            </Link>

                            <button
                                className="btn btn-danger ms-2"
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </>
                    )}

                    {/* Company */}

                    {companyToken && !studentToken && (
                        <>
                            <Link className="nav-link" to="/company-dashboard">
                                Dashboard
                            </Link>

                            <Link className="nav-link" to="/post-job">
                                Post Job
                            </Link>

                            <Link className="nav-link" to="/my-jobs">
                                My Jobs
                            </Link>

                            <Link className="nav-link" to="/company-profile">
                                Company Profile
                            </Link>

                            <button
                                className="btn btn-danger ms-2"
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </>
                    )}

                </div>

            </div>

        </nav>

    );

}

export default Navbar;