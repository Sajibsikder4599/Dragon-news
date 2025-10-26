import React from 'react';

const LoginWith = () => {
    return (
      <div>
        <h2 className="font-bold">Login with</h2>
        <div>
          <button className="btn my-2 btn-outline w-full">Login with Google</button>
          <button className="btn btn-outline w-full">Login with Github</button>
        </div>
      </div>
    );
};

export default LoginWith;