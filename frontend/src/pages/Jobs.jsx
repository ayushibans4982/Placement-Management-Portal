import { useEffect, useState } from "react";
import API from "../services/api";

function Jobs() {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {

        try {

            const response = await API.get("/jobs");

            setJobs(response.data.jobs);

        } catch (error) {

            alert("Unable to fetch jobs");

        }

    };

    const applyJob = async (jobId) => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.post(
                `/applications/apply/${jobId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to apply"
            );

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="mb-4">
                Available Jobs
            </h2>

            <div className="row">

                {
                    jobs.map((job) => (

                        <div
                            className="col-md-6 mb-4"
                            key={job._id}
                        >

                            <div className="card shadow h-100">

                                <div className="card-body">

                                    <h4>
                                        {job.jobTitle}
                                    </h4>

                                    <h6 className="text-primary">
                                        {job.company.companyName}
                                    </h6>

                                    <p>
                                        {job.jobDescription}
                                    </p>

                                    <p>
                                        <strong>Location:</strong>{" "}
                                        {job.location}
                                    </p>

                                    <p>
                                        <strong>Salary:</strong>{" "}
                                        ₹{job.salary}
                                    </p>

                                    <p>
                                        <strong>Job Type:</strong>{" "}
                                        {job.jobType}
                                    </p>

                                    <p>
                                        <strong>Deadline:</strong>{" "}
                                        {new Date(job.deadline).toLocaleDateString()}
                                    </p>

                                    <div className="mb-3">

                                        <strong>Skills:</strong>

                                        <br />

                                        {
                                            job.skillsRequired.map((skill, index) => (

                                                <span
                                                    key={index}
                                                    className="badge bg-primary me-2 mt-2"
                                                >
                                                    {skill}
                                                </span>

                                            ))
                                        }

                                    </div>

                                    <button
                                        className="btn btn-success"
                                        onClick={() => applyJob(job._id)}
                                    >
                                        Apply Now
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))
                }

            </div>

        </div>

    );

}

export default Jobs;