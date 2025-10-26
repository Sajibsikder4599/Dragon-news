import React from 'react';
import Marquee from 'react-fast-marquee';

const Latest = () => {
    return (
      <div className="w-9/12 mx-auto flex items-center bg-[#C2C2C2]">
        <p className="text-base-200 bg-secondary py-2 px-2">Latest</p>

        <Marquee pauseOnHover={true}>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. In,
            exercitationem!
          </p>
        </Marquee>
      </div>
    );
};

export default Latest;