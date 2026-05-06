import React from 'react';
import logo from '@/assets/logo.png';
import Image from 'next/image';
import { format } from 'date-fns-tz';

const Header = () => {
    return (
        <div className='flex flex-col items-center my-8'>
            <Image src={logo} alt="Logo" width={300} height={200} />
            <p>Journalism Without Fear or Favour</p>
            <p>{format(new Date(), "EEEE, MMMM dd, yyyy")} </p>
        </div>
    );
};

export default Header;