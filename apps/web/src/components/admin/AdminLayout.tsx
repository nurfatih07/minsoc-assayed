import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

const AdminLayout: React.FC = () => {
    return (
        <div className="bg-background text-on-background font-body-md text-body-md overflow-hidden selection:bg-primary-container selection:text-on-primary-container min-h-screen w-full">
            <AdminSidebar />
            <AdminHeader />
            <main className="md:ml-64 mt-16 p-md lg:p-lg h-[calc(100vh-4rem)] overflow-y-auto w-full md:w-[calc(100%-16rem)]">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
