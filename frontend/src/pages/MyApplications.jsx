import { useEffect, useState } from "react";
import API from "../services/api";

function MyApplications() {

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/applications/my-applications",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setApplications(response.data.applications);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to fetch applications"
            );

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="mb-4">
                My Applications
            </h2>

            {
                applications.length === 0 ? (

                    <div className="alert alert-warning">
                        No applications found.
                    </div>

                ) : (

                    <table className="table table-bordered table-striped">

                        <thead>

                            <tr>
                                <th>Company</th>
                                <th>Job Title</th>
                                <th>Location</th>
                                <th>Status</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                applications.map((app) => (

                                    <tr key={app._id}>

                                        <td>
                                            {app.company?.companyName}
                                        </td>

                                        <td>
                                            {app.job?.jobTitle}
                                        </td>

                                        <td>
                                            {app.company?.location}
                                        </td>

                                        <td>

                                            <span
                                                className={`badge ${
                                                    app.status === "Pending"
                                                        ? "bg-warning"
                                                        : app.status === "Selected"
                                                        ? "bg-success"
                                                        : "bg-danger"
                                                }`}
                                            >
                                                {app.status}
                                            </span>

                                        </td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

                )
            }

        </div>

    );

}

export default MyApplications;