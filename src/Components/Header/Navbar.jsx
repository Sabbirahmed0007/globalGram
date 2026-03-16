import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='py-3 shadow'>
            <ul className='flex items-center gap-4 [&_a.active]:text-red-400 [&_a.active]:outline [&_a.active]:p-1 [&_a.active]:rounded-md [&_a.active]:outline-red-400'>

                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/about'}>About</NavLink>
                <NavLink to={'/posts'}>Posts</NavLink>
                <NavLink to={'/Users'}>Users</NavLink>
                <NavLink to={'/login'}>Log In</NavLink>
            </ul>
        </div>
    );
};

export default Navbar;