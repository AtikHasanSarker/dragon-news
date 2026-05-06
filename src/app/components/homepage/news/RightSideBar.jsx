import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSideBar = () => {
    return (
      <div className="col-span-3">
        <h2>Login With</h2>
        <button className='w-full p-2 rounded-md border flex items-center justify-center text-blue-500 border-blue-500 gap-2 mt-2'>
          <FaGoogle />
          Login With Google
        </button>
        <button className='w-full p-2 rounded-md border flex items-center justify-center gap-2 mt-2'>
          <FaGithub />
          Login With Github
        </button>
      </div>
    );
};

export default RightSideBar;