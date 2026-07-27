import { useEffect, useState } from "react";
import API from "../services/api";

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);

    const [search, setSearch] = useState("");
    const [jobType, setJobType] = useState("");
    const [location, setLocation] = useState("");

    useEffect(() => {
        fetchJobs();
    }, []);

    useEffect(() => {

        let result = jobs;

        // Search by Job Title or Company
        if (search !== "") {
            result = result.filter(job =>
                job.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
                job.company.companyName.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Filter by Job Type
        if (jobType !== "") {
            result = result.filter(job => job.jobType === jobType);
        }

        // Filter by Location
        if (location !== "") {
            result = result.filter(job =>
                job.location.toLowerCase().includes(location.toLowerCase())
            );
        }

        setFilteredJobs(result);

    }, [search, jobType, location, jobs]);

    const fetchJobs = async () => {

        try {

            const response = await API.get("/jobs");

            setJobs(response.data.jobs);
            setFilteredJobs(response.data.jobs);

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

            {/* Search & Filter */}

            <div className="row mb-4">

                <div className="col-md-4 mb-2">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search Job or Company..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="col-md-4 mb-2">

                    <select
                        className="form-select"
                        value={jobType}
                        onChange={(e) => setJobType(e.target.value)}
                    >

                        <option value="">All Job Types</option>

                        <option value="Full-Time">
                            Full-Time
                        </option>

                        <option value="Internship">
                            Internship
                        </option>

                    </select>

                </div>

                <div className="col-md-4 mb-2">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Filter by Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />

                </div>

            </div>

            {filteredJobs.length === 0 && (

                <div className="alert alert-warning text-center">

                    No jobs found 😔

                </div>

            )}

            <div className="row">

                {
                    filteredJobs.map((job) => (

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