import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useBooking } from '../hooks/use-bookings';

const Success: React.FC = () => {
    const [searchParams] = useSearchParams();
    const bookingId = searchParams.get('bookingId');
    const { data: booking } = useBooking(bookingId || '');

    // Status text mapping
    const statusText = booking?.status === 'confirmed' ? 'LUNAS' : booking?.status === 'pending' ? 'PENDING' : booking?.status?.toUpperCase() || 'MEMPROSES';

    return (
        <main className="flex-grow flex items-center justify-center py-xl px-lg">
            <div className="max-w-md w-full">
                {/* Header */}
                <div className="text-center mb-lg">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-container text-on-primary-container mb-md shadow-[0_10px_15px_-3px_rgba(195,244,0,0.1)]">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                            {booking?.status === 'pending' ? 'hourglass_empty' : 'check_circle'}
                        </span>
                    </div>
                    <h1 className="font-headline-lg text-headline-lg md:font-display-lg-mobile md:text-display-lg-mobile text-on-surface uppercase tracking-wide">
                        {booking?.status === 'pending' ? 'MEMPROSES' : 'BOOKING DIKONFIRMASI!'}
                    </h1>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-sm">Terima kasih. Lapangan di Assayed Minisoccer telah berhasil dibooking.</p>
                </div>

                {/* Ticket Card */}
                <div className="bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/30 overflow-hidden relative">
                    {/* Accent Stripe */}
                    <div className="h-1 bg-primary-container w-full absolute top-0 left-0"></div>
                    <div className="p-lg">
                        {/* QR Code Placeholder */}
                        <div className="flex justify-center mb-lg">
                            <div className="p-4 bg-tertiary rounded-xl shadow-sm">
                                <img className="w-48 h-48 object-cover rounded-md" alt="A clean, high-contrast QR code displayed prominently on a white background, representing a digital ticket for a premium sports booking platform." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeX8Njw5Hj1GDzW9k7NxZTpcaceUWfk-g7ACxbpXwx1NiKcu8MFYsnT-gPNH1deS5yeOcyT9BHaRCh7LcKUcitkOw7YkNcd-V9F0e_3myXkH2_fCpGr4bAdeVqbeXoZoU4JVrh_EkF6WAPECk05yH_WGcC4oKp1vIW2V3lgW5ZyDRi1BrLuk5hfvH2-8GF9LfCPcuSsh0GoNXBODNuctM3nSBkVx7dFdSkIIS2uXx9GhE5s8hPVOSfuQ" />
                            </div>
                        </div>

                        {/* Booking Details Grid */}
                        <div className="space-y-md">
                            <div className="flex justify-between items-center border-b border-surface-variant pb-sm">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Booking ID</span>
                                <span className="font-label-bold text-label-bold text-primary-container uppercase">{booking?.bookingCode || '...'}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-surface-variant pb-sm">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Name</span>
                                <span className="font-headline-md text-headline-md text-on-surface uppercase">{booking?.customerName || '...'}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-surface-variant pb-sm">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Date</span>
                                <span className="font-label-bold text-label-bold text-on-surface flex items-center gap-2">
                                    <span className="material-symbols-outlined text-xl text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
                                    {((booking as any)?.timeSlot?.date) ? new Date((booking as any)?.timeSlot?.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }) : '...'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center border-b border-surface-variant pb-sm">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Total</span>
                                <span className="font-label-bold text-label-bold text-on-surface flex items-center gap-2">
                                    <span className="material-symbols-outlined text-xl text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                                    Lunas/DP
                                </span>
                            </div>
                            <div className="flex justify-between items-center pt-sm">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Status</span>
                                <span className="inline-flex items-center gap-1 bg-primary-container/20 border border-primary-container px-3 py-1 rounded-full font-label-bold text-label-bold text-on-primary-container uppercase">
                                    {statusText}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Ticket Notch Effect */}
                    <div className="flex justify-between items-center px-4 -mt-3 mb-2 relative z-10">
                        <div className="w-6 h-6 bg-background rounded-full -ml-7 border-r border-outline-variant/30"></div>
                        <div className="w-full border-t-2 border-dashed border-outline-variant/50 mx-4"></div>
                        <div className="w-6 h-6 bg-background rounded-full -mr-7 border-l border-outline-variant/30"></div>
                    </div>

                    <div className="bg-surface-container p-md text-center border-t border-outline-variant/30">
                        <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Tunjukkan E-Ticket ini kepada petugas lapangan.</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-sm mt-lg">
                    <button onClick={() => window.print()} className="w-full bg-primary-container text-on-primary-container hover:bg-primary-fixed hover:text-on-primary-fixed py-md px-lg rounded-xl font-label-bold text-label-bold tracking-wide uppercase transition-colors flex items-center justify-center gap-sm">
                        <span className="material-symbols-outlined text-xl">download</span>
                        Download E-Ticket
                    </button>
                    <button onClick={() => window.open(`https://wa.me/?text=Halo%20Assayed%20Minisoccer,%20Saya%20${booking?.customerName}%20ingin%20mengkonfirmasi%20pembayaran%20booking%20ticket%20${booking?.bookingCode}.`, '_blank')} className="w-full bg-[#25D366] text-white hover:bg-[#20BE5A] py-md px-lg rounded-xl font-label-bold text-label-bold tracking-wide uppercase transition-colors flex items-center justify-center gap-sm">
                        <span className="material-symbols-outlined text-xl">share</span>
                        Bagikan via WA
                    </button>
                    <Link to="/" className="w-full border border-outline-variant text-on-surface hover:bg-surface-container py-md px-lg rounded-xl font-label-bold text-label-bold tracking-wide uppercase transition-colors flex items-center justify-center gap-sm mt-sm">
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default Success;
