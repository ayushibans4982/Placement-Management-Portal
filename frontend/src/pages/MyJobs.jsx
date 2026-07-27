import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyJobs() {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {

        try {

            const token = localStorage.getItem("companyToken");

            const response = await API.get(
                "/jobs/company-jobs",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setJobs(response.data.jobs);

        } catch (error) {

            alert(error.response?.data?.message || "Unable to fetch jobs");

        }

    };

    const deleteJob = async (id) => {

        if (!window.confirm("Delete this job?")) return;

        try {

            const token = localStorage.getItem("companyToken");

            const response = await API.delete(
                `/jobs/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            fetchJobs();

        } catch (error) {

            alert(error.response?.data?.message);

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="mb-4">
                My Jobs
            </h2>

            {
                jobs.length === 0 ? (

                    <div className="alert alert-warning">
                        No Jobs Posted Yet
                    </div>

                ) : (

                    <table className="table table-bordered table-striped">

                        <thead>

                            <tr>

                                <th>Job Title</th>
                                <th>Location</th>
                                <th>Salary</th>
                                <th>Type</th>
                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                jobs.map(job => (

                                    <tr key={job._id}>

                                        <td>{job.jobTitle}</td>

                                        <td>{job.location}</td>

                                        <td>{job.salary}</td>

                                        <td>{job.jobType}</td>

                                        <td>

                                            <Link
                                                to={`/applicants/${job._id}`}
                                                className="btn btn-success btn-sm me-2"
                                            >
                                                Applicants
                                            </Link>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => deleteJob(job._id)}
                                            >
                                                Delete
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

export default MyJobs;