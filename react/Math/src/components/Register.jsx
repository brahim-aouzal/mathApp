import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import '../assets/global.css'
import '../assets/auth.css'

const Register = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    function getCSRFToken() {
        const cookie = document.cookie.split('; ').find(row => row.startsWith('csrftoken='));
        return cookie ? cookie.split('=')[1] : "";
    }
    
    const csrfToken = Cookies.get('csrftoken');
    axios.defaults.headers.common['X-CSRFToken'] = csrfToken;
    axios.defaults.withCredentials = true
    
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            axios.get("http://127.0.0.1:8000/user/check-auth", {
                headers: {
                    'Authorization': `Token ${token}`
                }
            })
            .then((response) => {
                console.log("Auth check response:", response.data);
                if (response.data.authenticated) {
                    navigate("/"); 
                }
            })
            .catch((error) => {
                console.error("Error checking authentication:", error);
            });
        
        }
        else {
            console.log("No token found");
        }
    }, [navigate]);
   
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/user/register/",
                { username, password, email, first_name: firstName, last_name: lastName },
                { headers: { "Content-Type": "application/json","X-CSRFToken": getCSRFToken() } }
            );
            console.log("Authentication successful:", response.data);
            localStorage.setItem('token', response.data.token); // Store the token in localStorage
            const authResponse = await axios.get("http://127.0.0.1:8000/user/check-auth", {
                headers: {
                    'Authorization': `Token ${response.data.token}`
                }
            });
            if (authResponse.data.authenticated) {
                navigate("/"); 
            }
        } catch (error) {
            console.error("Authentication failed:", error.response?.data || error);
            setError(error.response?.data?.error || "Something went wrong.");
        }
    };

    return (
        <div className="container">
            <h2>Login</h2>
            
            {error && <p className="error">{error}</p>}

            <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-group R4">
                    <label>First Name:</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </div>
                <div className="form-group R5">
                    <label>Last Name:</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </div>
                <div className="form-group R1"> 
                    
                    <label>Username:</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div className="form-group R3">
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="form-group R2"> 
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                
               
                <button className="authBTN" type="submit">Login</button>
            </form>
        </div>
    );
};

export default Register;