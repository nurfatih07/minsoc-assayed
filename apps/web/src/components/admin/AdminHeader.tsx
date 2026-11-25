import React from 'react';
import { useLocation } from 'react-router-dom';

const getPageTitle = (pathname: string): string => {
    switch (pathname) {
        case '/admin/schedule': return 'Schedule';
        case '/admin/verification': return 'Verification';
        case '/admin/offline': return 'Offline Booking';
        case '/admin/finance': return 'Finance';
        case '/admin/settings': return 'Settings';
        case '/admin':
        case '/admin/': return 'Dashboard';
        default: return 'Assayed Admin';
    }
};

const AdminHeader: React.FC = () => {
    const location = useLocation();
    const title = getPageTitle(location.pathname);

    return (
        <header className="fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] bg-background border-b border-surface-variant flex justify-between items-center h-16 px-lg z-40">
            {/* Brand Logo (Mobile mostly, acts as page title context here) */}
            <div className="flex items-center gap-4">
                <button className="md:hidden text-secondary hover:text-primary-fixed-dim transition-colors opacity-90 active:scale-95">
                    <span className="material-symbols-outlined">menu</span>
                </button>
                <h1 className="font-headline-md text-headline-md text-on-surface uppercase tracking-wide hidden md:block">{title}</h1>
                <h1 className="font-headline-md text-headline-md text-primary-container uppercase tracking-wide md:hidden">Assayed Admin</h1>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-lg">
                <div className="relative hidden sm:block">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">search</span>
                    <input className="bg-surface-container text-on-surface border-b border-surface-variant focus:border-primary-container focus:outline-none pl-10 pr-4 py-2 font-body-md transition-colors focus:shadow-[0_0_8px_rgba(195,244,0,0.2)] w-64 placeholder:text-secondary" placeholder="Search..." type="text" />
                </div>

                <div className="flex items-center gap-sm">
                    <button className="text-secondary hover:text-primary-fixed-dim transition-colors opacity-90 active:scale-98 p-2 rounded-full hover:bg-surface-container-highest">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="text-secondary hover:text-primary-fixed-dim transition-colors opacity-90 active:scale-98 p-2 rounded-full hover:bg-surface-container-highest">
                        <span className="material-symbols-outlined">help_outline</span>
                    </button>
                    <div className="w-8 h-8 rounded-full bg-surface-variant border border-surface-variant overflow-hidden ml-sm cursor-pointer border-primary-container glow-hover transition-all">
                        <img alt="Admin User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAI4A3UUxKag3zygpigZlEGwfIUMVDOpUZVCBGL1Vn9o5ctwtCi2seiFA_xeYLgJDNr3fdgZtv0LkFc9C-_gByRMhuNZbGQR7r0Lsteqs68U0_vMMxjnOLirxIhaxB6-uody8QopkXV-_gt-p0f-v6ziYV7LMooxEU4TnRhh83ijHPgghcMBu0DAS46P7C4lhl6Pt5G8m5cH4kopA74L8eDc3O8sgHifMN1lXqZGqcOZg8BVm45-4BGKg" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
