import { useState } from "react";
import API from "../services/api";

function StudentRegister() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        branch: "",
        graduationYear: "",
        cgpa: "",
        skills: "",
        about: ""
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

            const response = await API.post(
                "/students/register",
                formData
            );

            alert(response.data.message);

            setFormData({
                name: "",
                email: "",
                password: "",
                phone: "",
                branch: "",
                graduationYear: "",
                cgpa: "",
                skills: "",
                about: ""
            });

        } catch (error) {

            alert(error.response?.data?.message || "Something went wrong");

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center mb-4">
                                Student Registration
                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter your name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter your phone number"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Branch</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter your branch"
                                        name="branch"
                                        value={formData.branch}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Graduation Year</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter graduation year"
                                        name="graduationYear"
                                        value={formData.graduationYear}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">CGPA</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        className="form-control"
                                        placeholder="Enter CGPA"
                                        name="cgpa"
                                        value={formData.cgpa}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Skills</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Example: React, Node.js, MongoDB"
                                        name="skills"
                                        value={formData.skills}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">About</label>
                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        placeholder="Tell us about yourself"
                                        name="about"
                                        value={formData.about}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    Register
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default StudentRegister;