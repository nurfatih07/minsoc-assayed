import React from 'react';
import { NavLink } from 'react-router-dom';

const AdminSidebar: React.FC = () => {
    return (
        <nav className="fixed h-full w-64 left-0 top-0 border-r border-surface-variant bg-background flex flex-col py-md px-sm overflow-y-auto z-50 hidden md:flex">
            {/* Header Info */}
            <div className="px-4 mb-xl mt-sm flex items-center gap-sm">
                <div className="w-10 h-10 rounded bg-primary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-primary-container">sports_soccer</span>
                </div>
                <div>
                    <h1 className="font-display-lg text-[24px] leading-none text-primary-container uppercase tracking-tight m-0">Assayed</h1>
                    <p className="font-label-sm text-label-sm text-secondary m-0">Minisoccer Facility</p>
                </div>
            </div>

            {/* Navigation Links */}
            <ul className="flex flex-col gap-1 flex-grow font-label-bold text-label-bold">
                <li>
                    <NavLink to="/admin" end className={({ isActive }) => `flex items-center gap-3 pl-4 py-3 rounded-md transition-all duration-200 scale-95 hover:bg-surface-container-highest hover:text-primary-container active:opacity-80 ${isActive ? 'text-primary-container font-bold border-l-4 border-primary-container bg-surface-container-high rounded-l-none rounded-r-md shadow-[0_0_10px_rgba(195,244,0,0.5)]' : 'text-secondary'}`}>
                        <span className="material-symbols-outlined max-h-[24px]">dashboard</span>
                        <span>Dashboard</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/schedule" className={({ isActive }) => `flex items-center gap-3 pl-4 py-3 rounded-md transition-all duration-200 scale-95 hover:bg-surface-container-highest hover:text-primary-container active:opacity-80 ${isActive ? 'text-primary-container font-bold border-l-4 border-primary-container bg-surface-container-high rounded-l-none rounded-r-md shadow-[0_0_10px_rgba(195,244,0,0.5)]' : 'text-secondary'}`}>
                        <span className="material-symbols-outlined max-h-[24px]">calendar_month</span>
                        <span>Schedule</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/verification" className={({ isActive }) => `flex items-center gap-3 pl-4 py-3 rounded-md transition-all duration-200 scale-95 hover:bg-surface-container-highest hover:text-primary-container active:opacity-80 ${isActive ? 'text-primary-container font-bold border-l-4 border-primary-container bg-surface-container-high rounded-l-none rounded-r-md shadow-[0_0_10px_rgba(195,244,0,0.5)]' : 'text-secondary'}`}>
                        <span className="material-symbols-outlined max-h-[24px]">verified_user</span>
                        <span>Verification</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/offline" className={({ isActive }) => `flex items-center gap-3 pl-4 py-3 rounded-md transition-all duration-200 scale-95 hover:bg-surface-container-highest hover:text-primary-container active:opacity-80 ${isActive ? 'text-primary-container font-bold border-l-4 border-primary-container bg-surface-container-high rounded-l-none rounded-r-md shadow-[0_0_10px_rgba(195,244,0,0.5)]' : 'text-secondary'}`}>
                        <span className="material-symbols-outlined max-h-[24px]">book_online</span>
                        <span>Offline Booking</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/finance" className={({ isActive }) => `flex items-center gap-sm pl-4 py-3 rounded-DEFAULT transition-all duration-200 scale-95 hover:bg-surface-container-highest hover:text-primary-container active:opacity-80 ${isActive ? 'text-primary-container font-bold border-l-4 border-primary-container bg-surface-container-high rounded-l-none rounded-r-DEFAULT glow-active' : 'text-secondary'}`}>
                        <span className="material-symbols-outlined" data-weight="fill">payments</span>
                        <span className="font-label-bold text-label-bold">Finance</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/settings" className={({ isActive }) => `flex items-center gap-3 pl-4 py-3 rounded-md transition-all duration-200 scale-95 hover:bg-surface-container-highest hover:text-primary-container active:opacity-80 ${isActive ? 'text-primary-container font-bold border-l-4 border-primary-container bg-surface-container-high rounded-l-none rounded-r-md shadow-[0_0_10px_rgba(195,244,0,0.5)]' : 'text-secondary'}`}>
                        <span className="material-symbols-outlined max-h-[24px]">settings</span>
                        <span>Settings</span>
                    </NavLink>
                </li>
            </ul>

            {/* CTA & Footer Actions */}
            <div className="mt-auto pt-md px-4 pb-4">
                <button className="w-full bg-primary-container text-background font-label-bold text-label-bold py-3 uppercase tracking-wider rounded-DEFAULT btn-ghost-border transition-all">
                    Quick Booking
                </button>
            </div>
        </nav>
    );
};

export default AdminSidebar;
