import React from 'react';
import { useParams } from 'react-router';

const About = () => {
    
    const {name} = useParams()


    return (
        <div>
            <h1>hello { name}</h1>
        </div>
    );
};

export default About;