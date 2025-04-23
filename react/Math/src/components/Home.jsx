import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/home.css';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Cookies from "js-cookie";

library.add(fas);

const Home = () => {
    const [topics, setTopic] = useState([])
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [Userdata, setUserdata] = useState({authenticated: false, first_name: "", last_name: ""});
    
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
           if (!response.data.authenticated) {
            console.log("User is not authenticated");

            
           }
           else {
            console.log("User is authenticated");
            setUserdata(response.data);
            console.log("User data:", Userdata);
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



    

    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/")
        .then(response=>{
            setTopic(response.data);
        }) 
        .catch(error => console.error('Error fetching data:', error));
         },[])
         console.log(Userdata.authenticated)

    return (
        <>
            <header className="header">
                Learning App
            </header>
            <nav className="navbar">
                <ul>
                    <li><a href="#home"><FontAwesomeIcon icon="home" />Home</a></li>
                    <li><a href="#lessons"><FontAwesomeIcon icon="book" /> Lessons</a></li>
                    <li><a href="#dashboard"><FontAwesomeIcon icon="tachometer-alt" /> Dashboard</a></li>
                    {/* <li><Link to={"/user/profile"}><FontAwesomeIcon icon="user" /> Profile</Link></li>
                     */}

                    { Userdata.authenticated ? (
                        <>
                        <li><Link to={"/user/profile"}> Profile</Link></li>
                        <li><Link to={"/user/logout"}><FontAwesomeIcon icon="sign-out-alt" /> Logout</Link></li>
                        </>) : ( <>
                    <li><Link to={"/user/register"}><FontAwesomeIcon icon="user" /> register</Link></li>
                    <li><Link to={"/user/login"}> login</Link></li>
                    </>
                    )}
                    
                </ul>
            </nav>
            <main className="main-content fade-in">
                <section className="welcome-section">
                    <h1>Welcome to the Learning App</h1>
                    <p>Your journey to knowledge starts here.</p>
                </section>
                <div className='profile_container'>
                <img src="src/assets/media/profile.png" alt="Profile" className="profile-image" />
                <div className="profile-details">
                    <span>
                    <h2>{Userdata.first_name} {Userdata.last_name}</h2>
                    <span><FontAwesomeIcon icon="star" />XP: 10</span>
                    <span>Level: 1</span>
                    </span>
                   <span>
                   <span>Followers: 150</span>
                   <span>Following: 75</span>
                    </span> 
                </div>
                </div>
                <ul className="fields-list">
                    { topics.map(topic=>{
                        return(
                            <li key={topic.id} ><Link to={`/topic/${topic.id}`}>{topic.title}</Link></li>
                        )
                    }) }
                    
                </ul>
                <div className="dashboard">
                    <h2>Dashboard</h2>
                    <div className="stat">
                        <span>Completed Lessons</span>
                        <span>5</span>
                    </div>
                    <div className="stat">
                        <span>Pending Lessons</span>
                        <span>3</span>
                    </div>
                </div>
            </main>
            <footer className="footer">
                &copy; 2023 Learning App
            </footer>
        </>
    );
};

export default Home;