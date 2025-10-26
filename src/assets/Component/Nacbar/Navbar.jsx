import React from 'react';
import { NavLink } from 'react-router';
import user from '../../assert/user.png'

const Navbar = () => {
    return (
      <div className='flex justify-between w-9/12 mx-auto my-5'>
        <div></div>
        <div className='space-x-2'>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/career">Career</NavLink>
        </div>
        <div className='flex gap-5'> 
            <img src={user} alt="" />
            <button className=' btn btn-primary'>Login</button>
        </div>
      </div>
    );
};

export default Navbar;