import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {

    const [student, setStudent] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [resume, setResume] = useState(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/students/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStudent(response.data.student);

        } catch (error) {

            alert(error.response?.data?.message);

        }

    };

    const handleChange = (e) => {

        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });

    };

    const handleUpdate = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.put(
                "/students/profile",
                student,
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
    const handleResumeUpload = async () => {

    if (!resume) {
        alert("Please select a PDF file");
        return;
    }

    try {

        const token = localStorage.getItem("token");

        const formData = new FormData();

        formData.append("resume", resume);

        const response = await API.post(
            "/students/upload-resume",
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

        alert(
            error.response?.data?.message ||
            "Resume Upload Failed"
        );

    }

};

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h2 className="mb-4">
                        Student Profile
                    </h2>

                    <div className="mb-3">
                        <label>Name</label>

                        <input
                            className="form-control"
                            name="name"
                            value={student.name || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Phone</label>

                        <input
                            className="form-control"
                            name="phone"
                            value={student.phone || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Branch</label>

                        <input
                            className="form-control"
                            name="branch"
                            value={student.branch || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="mb-3">
                        <label>CGPA</label>

                        <input
                            className="form-control"
                            name="cgpa"
                            value={student.cgpa || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Skills</label>

                        <input
                            className="form-control"
                            name="skills"
                            value={student.skills || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="mb-3">
                        <label>About</label>

                        <textarea
                            className="form-control"
                            rows="3"
                            name="about"
                            value={student.about || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    {
                        !isEditing ? (

                            <button
                                className="btn btn-primary"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit Profile
                            </button>

                        ) : (

                            <button
                                className="btn btn-success"
                                onClick={handleUpdate}
                            >
                                Save Changes
                            </button>

                        )
                    }
                    <hr />

<h4 className="mt-4">Upload Resume</h4>

<input
    type="file"
    className="form-control mb-3"
    accept=".pdf"
    onChange={(e) => setResume(e.target.files[0])}
/>

<button
    className="btn btn-dark"
    onClick={handleResumeUpload}
>
    Upload Resume
</button>

{
    student.resume && (
        <div className="mt-3">
            <strong>Current Resume:</strong> {student.resume}
        </div>
    )
}

                </div>

            </div>

        </div>

    );

}

export default Profile;