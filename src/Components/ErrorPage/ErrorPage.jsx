import React from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

const ErrorPage = () => {
    
    const navigate = useNavigate();





    return (
        <div>
            <div className='flex flex-col gap-5 items-center justify-center h-screen'>
                <h1 className='text-7xl font-bold bg-linear-to-r from-yellow-500 to-gray-700 text-transparent bg-clip-text'>404!</h1>
                <div className='flex flex-row-reverse items-center gap-3'>

                    <Link to={'/'} className='btn btn-warning text-white'>Go Home</Link>
                    <div>
                        <button onClick={()=>navigate(-1)} className='btn btn-success'><ArrowLeft></ArrowLeft></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;