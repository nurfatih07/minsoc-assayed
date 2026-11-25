import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Footer: React.FC = () => {
    const location = useLocation();

    if (location.pathname === '/success') return null;

    return (
        <footer className="w-full bg-surface-container-highest dark:bg-surface-container-lowest border-t border-outline-variant">
            <div className="w-full py-xl px-lg flex flex-col md:flex-row justify-between items-start gap-lg max-w-container-max mx-auto">
                {/* Brand & Copyright */}
                <div className="flex flex-col gap-sm">
                    <span className="font-display-lg text-headline-md font-bold text-primary-fixed">
                        Assayed Minisoccer
                    </span>
                    <p className="font-body-md text-body-md text-on-surface">
                        © 2024 Assayed Minisoccer Booking. All rights reserved.
                    </p>
                </div>

                {/* Links */}
                <nav className="flex flex-wrap gap-md md:gap-lg">
                    <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary-fixed hover:underline transition-colors" to="/about">Location</Link>
                    <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary-fixed hover:underline transition-colors" to="/about">Contact</Link>
                    <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary-fixed hover:underline transition-colors" href="#">Privacy Policy</a>
                    <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary-fixed hover:underline transition-colors" href="#">Terms of Service</a>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;
