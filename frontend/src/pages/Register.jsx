import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authApi";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [profileImage, setProfileImage] = useState(null);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = new FormData();

            data.append("name", formData.name);
            data.append("email", formData.email);
            data.append("password", formData.password);

            if (profileImage) {
                data.append("profileImage", profileImage);
            }

            await registerUser(data);

            setMessage("Registration successful!");

            navigate("/login");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-96"
            >

                <h1 className="text-2xl font-bold mb-6">
                    Create Account
                </h1>

                <input
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border p-3 w-full mb-4 rounded"
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border p-3 w-full mb-4 rounded"
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="border p-3 w-full mb-4 rounded"
                />

                <label className="block mb-2">
                    Profile Image
                </label>

                <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) =>
                        setProfileImage(e.target.files[0])
                    }
                    className="mb-4"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-3 w-full rounded"
                >
                    Register
                </button>

                {message && (
                    <p className="mt-4 text-sm">{message}</p>
                )}

                <p className="mt-4 text-sm">
                    Already have an account?{" "}
                    <Link to="/login" className="text-blue-600">
                        Login
                    </Link>
                </p>

            </form>
        </div>
    );
}

export default Register;