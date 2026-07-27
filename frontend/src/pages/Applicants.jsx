import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function Applicants() {

    const { jobId } = useParams();

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetchApplicants();
    }, []);

    const fetchApplicants = async () => {

        try {

            const token = localStorage.getItem("companyToken");

            const response = await API.get(
                `/applications/applicants/${jobId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setApplications(response.data.applications);

        } catch (error) {

            alert(error.response?.data?.message || "Unable to fetch applicants");

        }

    };

    const updateStatus = async (id, status) => {

        try {

            const token = localStorage.getItem("companyToken");

            const response = await API.put(
                `/applications/status/${id}`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            fetchApplicants();

        } catch (error) {

            alert(error.response?.data?.message);

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="mb-4">Applicants</h2>

            {
                applications.length === 0 ? (

                    <div className="alert alert-warning">
                        No Applications Yet
                    </div>

                ) : (

                    <table className="table table-bordered">

                        <thead>

                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Branch</th>
                                <th>CGPA</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                applications.map(app => (

                                    <tr key={app._id}>

                                        <td>{app.student.name}</td>
                                        <td>{app.student.email}</td>
                                        <td>{app.student.branch}</td>
                                        <td>{app.student.cgpa}</td>
                                        <td>{app.status}</td>

                                        <td>

                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() =>
                                                    updateStatus(app._id, "Selected")
                                                }
                                            >
                                                Select
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    updateStatus(app._id, "Rejected")
                                                }
                                            >
                                                Reject
                                            </button>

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

export default Applicants;