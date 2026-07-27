import { useEffect, useState } from "react";
import API from "../services/api";

function CompanyProfile() {

    const [company, setCompany] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [logo, setLogo] = useState(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {

        try {

            const token = localStorage.getItem("companyToken");

            const response = await API.get(
                "/companies/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCompany(response.data.company);

        } catch (error) {

            alert(error.response?.data?.message);

        }

    };

    const handleChange = (e) => {

        setCompany({
            ...company,
            [e.target.name]: e.target.value
        });

    };

    const handleUpdate = async () => {

        try {

            const token = localStorage.getItem("companyToken");

            const response = await API.put(
                "/companies/profile",
                company,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setIsEditing(false);

        } catch (error) {

            alert(error.response?.data?.message);

        }

    };

    const handleLogoUpload = async () => {

        if (!logo) {
            alert("Please select a logo");
            return;
        }

        try {

            const token = localStorage.getItem("companyToken");

            const formData = new FormData();

            formData.append("logo", logo);

            const response = await API.post(
                "/companies/upload-logo",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            alert(response.data.message);

            fetchProfile();

        } catch (error) {

            alert(error.response?.data?.message);

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h2 className="mb-4 text-center">
                        Company Profile
                    </h2>

                    {company.logo && (
                        <div className="text-center mb-4">

                            <img
                                src={`http://localhost:3000/uploads/${company.logo}`}
                                alt="Company Logo"
                                className="rounded-circle border shadow"
                                width="150"
                                height="150"
                            />

                        </div>
                    )}

                    <div className="mb-3">

                        <label>Company Name</label>

                        <input
                            className="form-control"
                            name="companyName"
                            value={company.companyName || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />

                    </div>

                    <div className="mb-3">

                        <label>Website</label>

                        <input
                            className="form-control"
                            name="website"
                            value={company.website || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />

                    </div>

                    <div className="mb-3">

                        <label>Location</label>

                        <input
                            className="form-control"
                            name="location"
                            value={company.location || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />

                    </div>

                    <div className="mb-3">

                        <label>Description</label>

                        <textarea
                            className="form-control"
                            rows="3"
                            name="description"
                            value={company.description || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />

                    </div>

                    {!isEditing ? (

                        <button
                            className="btn btn-primary me-2"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit Profile
                        </button>

                    ) : (

                        <button
                            className="btn btn-success me-2"
                            onClick={handleUpdate}
                        >
                            Save Changes
                        </button>

                    )}

                    <hr />

                    <h5>Upload Company Logo</h5>

                    <input
                        type="file"
                        accept="image/*"
                        className="form-control mb-3"
                        onChange={(e) => setLogo(e.target.files[0])}
                    />

                    <button
                        className="btn btn-warning"
                        onClick={handleLogoUpload}
                    >
                        Upload Logo
                    </button>

                </div>

            </div>

        </div>

    );

}

export default CompanyProfile;