import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router';

const Login = () => {
    const navigate = useNavigate();
    return (
        <div className='p-4'>
            <div>
                <button onClick={()=>navigate(-1)} className='btn btn-error'><ArrowLeft></ArrowLeft></button>
            </div>
        </div>
    );
};

export default Login;