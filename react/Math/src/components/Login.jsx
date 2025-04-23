import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from "js-cookie";

const Login = () => {

    const [username, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [error, setError] = useState("");
    

    function getCSRFToken() {
        const cookie = document.cookie.split('; ').find(row => row.startsWith('csrftoken='));
        return cookie ? cookie.split('=')[1] : "";
    }


    
    
    
    const csrfToken = Cookies.get('csrftoken');
    axios.defaults.headers.common['X-CSRFToken'] = csrfToken;
    axios.defaults.withCredentials = true

    useEffect(()=>{
        const token = localStorage.getItem("token");

        if(token){
            axios.get("http://127.0.0.1:8000/user/check-auth", {
                headers:
                {
                     'Authorization': `Token ${token}`
                }
            })
        .then((response) => {
            console.log("Auth check response:", response.data);
            if (response.data.authenticated) {
                navigate("/"); 
            }
        })
        .catch((error)=>{
            console.error("Error checking authentication:", error);
        })
        }
        else {
            console.log("No token found");
        }

    },[navigate])

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("")

        try{
            const response = await axios.post(
                "http://127.0.0.1:8000/user/login/",
                {
                    username: username, password: password
                }
                ,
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



        console.log('Email:', username);
        console.log('Password:', password);
        // Add your login logic here
    };

    return (
        <div className="login-container">
            <h2>Login</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">username:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUserName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;