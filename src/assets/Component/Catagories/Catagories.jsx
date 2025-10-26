import React, { use } from 'react';
import { NavLink } from 'react-router';



const catagoriesPromise = fetch("/categories.json")
.then(res=>res.json())

const Catagories = () => {

    const caragries = use(catagoriesPromise);

    
    return (
      <div className="grid grid-cols-1">
        <h2 className="font-bold">All Catagories</h2>
        {caragries.map((catagory) => (
          <NavLink
            to={`/catagory/${catagory.id}`}
            className="btn mt-2 bg-white border-none hover:bg-[#00000018]"
          >
            {catagory.name}
          </NavLink>
        ))}
      </div>
    );
};

export default Catagories;