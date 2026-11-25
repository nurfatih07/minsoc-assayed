import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const ClientLayout: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col font-body-md">
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default ClientLayout;
