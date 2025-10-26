import React from 'react';import { NavLink } from 'react-router';
import logo from "../assets/assert/logo.png"
import { format } from 'date-fns';

const Header = () => {


    return (
      <div className="my-5 flex flex-col items-center justify-center">
        <img src={logo} alt="" /> <br />
        <h2 className="text-2xl">jurnalism without fear or favour</h2>
        <p>{format(new Date(),"EEEE,MMMM MM,yyyy")}</p>
      </div>
    );
};

export default Header;