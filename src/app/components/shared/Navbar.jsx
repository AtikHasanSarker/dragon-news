import Image from 'next/image';
import React from 'react';
import userImg from '@/assets/user.png'
import { Button } from '@heroui/react';
import NavLink from './NavLink';

const Navbar = () => {
    return (
      <div className='flex justify-between items-center container mx-auto my-10'>
        <div></div>
        <div className='flex gap-4'>
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/career">Career</NavLink>
        </div>
        <div className='flex gap-3 items-center'>
            <Image src={userImg} alt="User" width={50} height={50} className='w-10 h-10'/>
            <Button className='rounded-sm bg-gray-700'>Login</Button>
        </div>
      </div>
    );
};

export default Navbar;