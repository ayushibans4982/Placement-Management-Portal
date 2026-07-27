import { useState } from "react";
import API from "../services/api";

function PostJob() {

    const [formData, setFormData] = useState({
        jobTitle: "",
        jobDescription: "",
        location: "",
        salary: "",
        jobType: "",
        skillsRequired: "",
        deadline: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("companyToken");

            const response = await API.post(
                "/jobs/create",
                {
                    ...formData,
                    skillsRequired: formData.skillsRequired
                        .split(",")
                        .map(skill => skill.trim())
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setFormData({
                jobTitle: "",
                jobDescription: "",
                location: "",
                salary: "",
                jobType: "",
                skillsRequired: "",
                deadline: ""
            });

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Job Creation Failed"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-8">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center mb-4">
                                Post New Job
                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label>Job Title</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="jobTitle"
                                        value={formData.jobTitle}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Job Description</label>
                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        name="jobDescription"
                                        value={formData.jobDescription}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Location</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Salary</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="salary"
                                        value={formData.salary}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Job Type</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Full Time / Internship"
                                        name="jobType"
                                        value={formData.jobType}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Skills Required</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="React, Node.js, MongoDB"
                                        name="skillsRequired"
                                        value={formData.skillsRequired}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Application Deadline</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="deadline"
                                        value={formData.deadline}
                                        onChange={handleChange}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    Post Job
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default PostJob;