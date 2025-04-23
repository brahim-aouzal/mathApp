import React, { useEffect, useState } from 'react';
import Sections from './Sections';
import '../assets/main.css';
import '../assets/global.css';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Lecture = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [counter, setCounter] = useState(0);
    const [lecture, setLecture] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8000/lesson/${id}`)
        .then(response => {
            setLecture(response.data);
            setLoading(false);
            console.log(response.data);
        })
        .catch(error => console.error('Error fetching data:', error));
    }, []);

    let progress = (counter/lecture.length)*100;
    function next(){
        if(counter < lecture.length-1){
            setCounter(counter+1);
            window.scrollTo({top: 0, behavior: 'smooth'});
        }
        else{
           navigate("/");
        }
    }
    function back(){   
        if(counter > 0){
            setCounter(counter-1);
            window.scrollTo({top: 0, behavior: 'smooth'});
        }
    }

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className='lecture-container fade-in'>
            <header className='lecture-header'>
                <progress className='lecture-progress' value={(counter/(lecture.length-1))*100} max="100"></progress>
                <h1 className='lecture-title'>Math Lecture: Introduction to Algebra</h1>
            </header>
            <main className='lecture-content'>
                <Sections data={lecture[counter]}/>
                <div className='lecture-controllers'>
                    <button onClick={back} className='lecture-prev'>Previous</button>
                    <button onClick={next} className='lecture-next'>{ counter == lecture.length-1 ? "finish" : "next"}</button>
                </div>
            </main>
        </div>
    );
};

export default Lecture;