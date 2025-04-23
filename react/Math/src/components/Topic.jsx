import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../assets/field.css';
import axios from 'axios';

const Field = () => {
    const {id} = useParams()
    const [data,setData] = useState([])

    useEffect(()=>{
        axios.get(`http://127.0.0.1:8000/topic/${id}`)
        .then(response => {
            setData(response.data);
        })
        .catch(error => console.error('Error fetching data:', error));
    },[])

    return (
        <div className="field-container">
            <h1>Calculus Lessons Map</h1>
            <div className="lessons-container">
                {data.map(lesson=>{ 
                    return(
                        <Link to={`/lesson/${lesson.id}`} className="lesson-card" key={lesson.id}>
                            <h2>Lesson:{lesson.id} {lesson.title}</h2>
                            <p>{lesson.text}</p>
                        </Link>
                    )
                })}
            </div>
        </div>
    );
};

export default Field;
