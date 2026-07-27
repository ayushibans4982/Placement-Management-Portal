import { Link } from "react-router-dom";

function CompanyDashboard() {

    const company = JSON.parse(localStorage.getItem("company"));

    return (

        <div className="container mt-5">

            <div className="text-center">

                <h2>
                    Welcome, {company?.companyName}
                </h2>

                <p className="text-muted">
                    Company Dashboard
                </p>

            </div>

            <div className="row mt-5">

                <div className="col-md-4 mb-4">

                    <div className="card shadow text-center">

                        <div className="card-body">

                            <h4>Post Job</h4>

                            <Link
                                to="/post-job"
                                className="btn btn-primary mt-3"
                            >
                                Open
                            </Link>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow text-center">

                        <div className="card-body">

                            <h4>My Jobs</h4>

                            <Link
                                to="/my-jobs"
                                className="btn btn-success mt-3"
                            >
                                Open
                            </Link>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow text-center">

                        <div className="card-body">

                            <h4>Company Profile</h4>

                            <Link
                                to="/company-profile"
                                className="btn btn-warning mt-3"
                            >
                                Open
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CompanyDashboard;