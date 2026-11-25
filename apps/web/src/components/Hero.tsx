import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
    return (
        <section className="relative w-full min-h-[819px] flex items-center justify-center overflow-hidden bg-surface-container-lowest" id="home">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    className="w-full h-full object-cover opacity-80 mix-blend-multiply"
                    alt="A dynamic, wide-angle shot of a pristine, brightly lit mini soccer pitch at night."
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ-wPYygvigD4zbgDsBypoFigqrXF7w03Skj5Mbh-qPEW2DStKL6MupYHL7EZVY1G22jOCJG8wJiTiKpw5kwt4betfKLX8IRbY4KhfZwGwPtje8tnA_jBalUZdYiJ-r72L6e7lhRLs_iT6GIrme7CMAqqy_vwvYYleD7E28YvETGwtA5ZWwWFP9IAN72BIFXMhXD6Sj-dKMDH7otTCqYNlhXujRvCJHxVueUvuNfWKwNKOdgTMukl-TA"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface/90 to-inverse-surface/40"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-container-max mx-auto px-lg py-xl flex flex-col items-start gap-lg mt-xl">
                <div className="inline-flex items-center gap-sm bg-primary-container/20 border border-primary-container/50 px-sm py-xs rounded-full backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></span>
                    <span className="text-primary-fixed font-label-sm text-label-sm uppercase tracking-wider">Lapangan Premium</span>
                </div>

                <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-surface-container-lowest max-w-3xl leading-tight">
                    Booking Lapangan Mini Soccer Terpercaya
                </h1>

                <p className="font-body-lg text-body-lg text-surface-variant max-w-2xl">
                    Rasakan sensasi bermain di lapangan standar profesional. Fasilitas lengkap, rumput sintetis premium, dan pencahayaan LED optimal untuk permainan maksimal Anda.
                </p>

                <div className="flex flex-col sm:flex-row gap-md mt-sm">
                    <Link to="/booking" className="bg-primary-container hover:bg-tertiary-fixed text-on-primary-container hover:text-on-tertiary-fixed px-xl py-md rounded-lg font-label-bold text-label-bold transition-all duration-300 active:scale-95 shadow-[0_10px_15px_-3px_rgba(195,244,0,0.3)] hover:shadow-[0_10px_20px_-3px_rgba(195,244,0,0.4)] flex items-center justify-center gap-sm">
                        Booking Sekarang
                        <span className="material-symbols-outlined text-[20px]" data-icon="arrow_forward">arrow_forward</span>
                    </Link>
                    <a className="bg-transparent border border-surface-variant/50 hover:bg-surface-variant/10 text-surface-container-lowest px-xl py-md rounded-lg font-label-bold text-label-bold transition-colors flex items-center justify-center gap-sm" href="#facilities">
                        Lihat Fasilitas
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
