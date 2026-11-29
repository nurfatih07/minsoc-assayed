import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSession, signOut } from '../lib/auth-client';

const Navbar: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { data: session, isPending } = useSession();

    // Helper function for active styling
    const getLinkClass = (path: string) => {
        const baseClass = "font-display-lg text-title-lg transition-colors active:scale-95 duration-150 px-md py-sm rounded-lg hover:bg-primary-container/10";
        if (location.pathname === path) {
            return `${baseClass} font-bold text-primary dark:text-primary-fixed-dim border-b-2 border-primary bg-primary-container/10`;
        }
        return `${baseClass} text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary`;
    };

    if (location.pathname === '/checkout' || location.pathname === '/payment' || location.pathname === '/success') return null;

    return (
        <header className="bg-surface/80 dark:bg-surface/80 backdrop-blur-md full-width top-0 sticky border-b border-outline-variant/30 shadow-sm z-50">
            <div className="flex justify-between items-center w-full px-lg py-sm max-w-container-max mx-auto">
                {/* Brand */}
                <Link className="font-display-lg text-headline-md font-extrabold text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-opacity" to="/">
                    Assayed Minisoccer
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-lg">
                    <Link className={getLinkClass('/')} to="/">Beranda</Link>
                    <Link className={getLinkClass('/booking')} to="/booking">Jadwal & Booking</Link>
                    {session?.user && (
                        <Link className={getLinkClass('/my-bookings')} to="/my-bookings">Riwayat Booking</Link>
                    )}
                    <Link className={getLinkClass('/about')} to="/about">Tentang Kami</Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-md">
                    {isPending ? (
                        <div className="h-10 w-24 bg-surface-container animate-pulse rounded-lg"></div>
                    ) : session?.user ? (
                        <div className="flex items-center gap-md">
                            {(["admin", "super_admin"].includes((session.user as any)?.role as string) || session.user.email?.toLowerCase() === 'fatih345@gmail.com' || session.user.email?.toLowerCase().includes('admin')) && (
                                <Link
                                    to="/admin"
                                    className="font-label-md text-label-md bg-primary-fixed text-on-primary-fixed px-md py-sm rounded-lg font-bold hover:bg-primary-container transition-colors shadow-sm flex items-center gap-xs"
                                >
                                    <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
                                    <span>Dashboard Admin</span>
                                </Link>
                            )}
                            <Link
                                to={(["admin", "super_admin"].includes((session.user as any)?.role as string) || session.user.email?.toLowerCase() === 'fatih345@gmail.com') ? "/admin" : "/"}
                                className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors flex items-center gap-xs"
                            >
                                <span className="material-symbols-outlined text-[20px]">account_circle</span>
                                <span className="hidden sm:inline">{session.user.name}</span>
                            </Link>
                            <button
                                onClick={async () => {
                                    await signOut();
                                    navigate('/login');
                                }}
                                className="font-label-md text-label-md text-error hover:bg-error/10 px-md py-sm rounded-lg transition-colors active:scale-95 duration-150 flex items-center"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="font-label-md text-label-md text-primary hover:bg-primary-container/10 px-md py-sm rounded-lg transition-colors active:scale-95 duration-150">Login</Link>
                            <Link to="/login" className="font-label-md text-label-md bg-primary text-on-primary px-md py-sm rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors active:scale-95 duration-150 shadow-sm">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
