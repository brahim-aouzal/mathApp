import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Logout = () => {
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogout = async () => {
        setError(""); // Clear any previous errors
        const token = localStorage.getItem("token"); // Retrieve the token from localStorage

        if (!token) {
            setError("No token found. Please log in.");
            return;
        }

        console.log("Token being sent:", token); // Debugging: Log the token

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/user/logout/",
                {}, // No body needed
                {
                    headers: {
                        "Authorization": `Token ${token}`, // Pass the token in the Authorization header
                        "Content-Type": "application/json",
                    },
                    withCredentials: true,
                }
            );

            console.log("Logout successful:", response.data);
            localStorage.removeItem("token"); // Remove the token from localStorage
            navigate("/"); // Redirect to the login page
        } catch (error) {
            console.error("Logout failed:", error.response?.data || error.message);
            setError(error.response?.data?.error || "Something went wrong.");
        }
    };

    useEffect(() => {
        handleLogout(); // Call the logout function when the component mounts
    }, []);

    return (
        <div className="container">
            <h2>Logout</h2>
            {error && <p className="error" style={{ color: "red" }}>{error}</p>}
            <p>Logging out...</p>
        </div>
    );
};

export default Logout;