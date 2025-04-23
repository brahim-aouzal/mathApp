import React from 'react';

const Sections = (props) => {
    return (
        <section className='section fade-in'>
                <h2 className='title'>{props.data.id} {props.data.title}</h2> 
                {
                    
                props.data.content_set.map((item)=>{
                    if(item.type === 'paragraph'){
                        return <p className='para'>{item.text}</p>
                    }
                    else if(item.type === 'image'){
                        return (
                            <div className='img-container'> 
                            {console.log("hi:    jnjk",item.src)}
                                <img className='img' src={item.src} alt='placeholder'/>
                            </div>
                        )
                    }
                })
                }
               
            </section>
    );
};

export default Sections;