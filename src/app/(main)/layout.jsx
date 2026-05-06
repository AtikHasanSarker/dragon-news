import React from 'react';
import Navbar from '../components/shared/Navbar';
import Header from '../components/shared/Header';
import BreakingNews from '../components/shared/BreakingNews';

const MainLayout = ({ children }) => {
    return (
        <div className='max-w-6xl mx-auto'>
            <Header/>
            <BreakingNews/>
            <Navbar/>
            {children}
        </div>
    );
};

export default MainLayout;