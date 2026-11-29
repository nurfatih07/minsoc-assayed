import React from 'react';
import { Link } from 'react-router-dom';
import { useMyBookings } from '../hooks/use-bookings';
import { useSession } from '../lib/auth-client';

const MyBookings: React.FC = () => {
    const { data: session } = useSession();
    const { data: bookings, isLoading, error } = useMyBookings();

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'confirmed':
                return (
                    <span className="px-sm py-xs text-label-sm font-bold bg-primary-fixed/20 text-primary-fixed border border-primary-fixed/40 rounded-full flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-primary-fixed"></span>
                        Terkonfirmasi
                    </span>
                );
            case 'pending':
                return (
                    <span className="px-sm py-xs text-label-sm font-bold bg-warning/20 text-warning border border-warning/40 rounded-full flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-warning"></span>
                        Menunggu Verifikasi
                    </span>
                );
            case 'completed':
                return (
                    <span className="px-sm py-xs text-label-sm font-bold bg-blue-500/20 text-blue-400 border border-blue-500/40 rounded-full flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Selesai
                    </span>
                );
            case 'cancelled':
                return (
                    <span className="px-sm py-xs text-label-sm font-bold bg-error/20 text-error border border-error/40 rounded-full flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-error"></span>
                        Dibatalkan
                    </span>
                );
            default:
                return (
                    <span className="px-sm py-xs text-label-sm font-bold bg-surface-variant text-on-surface-variant rounded-full">
                        {status}
                    </span>
                );
        }
    };

    return (
        <main className="flex-grow w-full max-w-container-max mx-auto px-lg py-xl md:px-xl md:py-[50px]">
            {/* Header */}
            <div className="mb-xl border-b border-outline-variant/30 pb-lg flex flex-col md:flex-row md:items-center justify-between gap-md">
                <div>
                    <h1 className="font-headline-lg text-headline-lg text-on-surface font-extrabold tracking-tight">
                        Riwayat Pemesanan Saya
                    </h1>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-xs">
                        Halo, <span className="text-primary-fixed font-bold">{session?.user?.name || 'Pelanggan'}</span>! Berikut daftar seluruh jadwal sewa lapangan Anda.
                    </p>
                </div>
                <Link
                    to="/booking"
                    className="self-start md:self-auto font-label-md text-label-md bg-primary-fixed text-on-primary-fixed px-lg py-sm rounded-lg font-bold hover:bg-primary-container transition-all flex items-center gap-xs shadow-md active:scale-95"
                >
                    <span className="material-symbols-outlined text-[20px]">add_circle</span>
                    Sewa Lapangan Baru
                </Link>
            </div>

            {/* Content State */}
            {isLoading ? (
                <div className="py-20 flex flex-col items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined animate-spin text-5xl text-primary-fixed mb-md">autorenew</span>
                    <p className="font-body-lg">Memuat riwayat pemesanan Anda...</p>
                </div>
            ) : error ? (
                <div className="bg-error/10 border border-error/40 rounded-xl p-xl text-center text-error max-w-xl mx-auto my-12">
                    <span className="material-symbols-outlined text-4xl mb-sm">error</span>
                    <p className="font-headline-sm font-bold">Gagal Mengambil Data</p>
                    <p className="text-body-md mt-xs opacity-90">Terjadi kendala saat memuat riwayat. Silakan coba muat ulang halaman.</p>
                </div>
            ) : !bookings || bookings.length === 0 ? (
                <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-2xl p-2xl text-center max-w-xl mx-auto my-12 shadow-xl">
                    <span className="material-symbols-outlined text-6xl text-primary-fixed/60 mb-md">sports_soccer</span>
                    <h2 className="font-headline-md text-headline-md font-bold text-on-surface mb-sm">Belum Ada Pemesanan</h2>
                    <p className="font-body-md text-on-surface-variant mb-xl max-w-md mx-auto">
                        Anda belum memiliki riwayat reservasi lapangan. Silakan pilih tanggal dan jam main terbaik untuk tim Anda!
                    </p>
                    <Link
                        to="/booking"
                        className="inline-flex items-center gap-sm font-headline-sm uppercase px-xl py-md bg-primary-fixed text-on-primary-fixed rounded-lg font-extrabold hover:bg-primary-container transition-all shadow-lg hover:shadow-primary-fixed/20 active:scale-95"
                    >
                        Mulai Booking Sekarang
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                    {bookings.map((b) => {
                        const dateFormatted = b.timeSlot?.date
                            ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'full' }).format(new Date(b.timeSlot.date))
                            : new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(b.createdAt));

                        const timeRange = b.timeSlot
                            ? `${b.timeSlot.startTime.slice(0, 5)} - ${b.timeSlot.endTime.slice(0, 5)} WIB`
                            : '1 Sesi Bermain';

                        const priceDisplay = new Intl.NumberFormat('id-ID', {
                            style: 'currency',
                            currency: 'IDR',
                            maximumFractionDigits: 0,
                        }).format(b.amountDue || b.totalAmount);

                        return (
                            <div
                                key={b.id}
                                className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-lg flex flex-col justify-between hover:border-primary-fixed/50 transition-all duration-200 shadow-lg relative overflow-hidden group"
                            >
                                {/* Top Accent bar */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-fixed to-transparent opacity-80"></div>

                                <div>
                                    {/* Top Metadata */}
                                    <div className="flex justify-between items-start mb-md">
                                        <div>
                                            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant block mb-1">
                                                KODE BOOKING
                                            </span>
                                            <span className="font-display-md text-headline-sm font-extrabold text-primary-fixed tracking-wide">
                                                {b.bookingCode}
                                            </span>
                                        </div>
                                        {getStatusBadge(b.status)}
                                    </div>

                                    {/* Schedule Details */}
                                    <div className="bg-surface-container-low/50 rounded-lg p-md mb-md space-y-xs border border-outline-variant/20">
                                        <div className="flex items-center gap-xs text-on-surface font-body-md font-bold">
                                            <span className="material-symbols-outlined text-[18px] text-primary-fixed">calendar_today</span>
                                            <span>{dateFormatted}</span>
                                        </div>
                                        <div className="flex items-center gap-xs text-on-surface-variant font-body-sm">
                                            <span className="material-symbols-outlined text-[18px] text-on-surface-variant">schedule</span>
                                            <span>{timeRange}</span>
                                        </div>
                                        <div className="flex items-center gap-xs text-on-surface-variant font-body-sm">
                                            <span className="material-symbols-outlined text-[18px] text-on-surface-variant">stadium</span>
                                            <span>Assayed Minisoccer (Main Stadium)</span>
                                        </div>
                                    </div>

                                    {/* Financial info */}
                                    <div className="flex justify-between items-center text-body-sm border-t border-outline-variant/20 pt-sm mb-md">
                                        <span className="text-on-surface-variant">
                                            Skema: <strong className="text-on-surface uppercase">{b.paymentSchema === 'dp' ? 'DP 50%' : 'Lunas 100%'}</strong>
                                        </span>
                                        <span className="font-extrabold text-title-medium text-on-surface">
                                            {priceDisplay}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-sm pt-xs border-t border-outline-variant/20">
                                    {b.status === 'confirmed' || b.status === 'completed' ? (
                                        <Link
                                            to={`/success?bookingId=${b.id}`}
                                            className="w-full text-center font-label-md text-label-md py-sm px-md bg-primary-fixed text-on-primary-fixed font-bold rounded-lg hover:bg-primary-container transition-colors flex items-center justify-center gap-xs shadow-sm"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">confirmation_number</span>
                                            Buka E-Ticket & QR
                                        </Link>
                                    ) : b.status === 'pending' ? (
                                        <Link
                                            to={`/payment?bookingId=${b.id}`}
                                            className="w-full text-center font-label-md text-label-md py-sm px-md bg-warning text-surface-container-lowest font-bold rounded-lg hover:bg-warning/90 transition-colors flex items-center justify-center gap-xs shadow-sm"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">upload_file</span>
                                            Upload Bukti Bayar
                                        </Link>
                                    ) : (
                                        <span className="text-on-surface-variant text-body-sm italic py-xs">
                                            Pesanan telah dibatalkan
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </main>
    );
};

export default MyBookings;
