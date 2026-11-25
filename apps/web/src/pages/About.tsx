import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
    const address = "886W+85H, Jl. Murangan VIII, Panggeran 7, Triharjo, Kec. Sleman, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55514";
    const phone = "082211287415";
    const waLink = "https://wa.me/6282211287415";
    const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

    return (
        <main className="flex-grow w-full max-w-container-max mx-auto px-lg py-xl">
            {/* Header / Intro */}
            <div className="mb-xl text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-sm bg-primary-container/20 border border-primary-container/50 px-sm py-xs rounded-full backdrop-blur-sm mb-md">
                    <span className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></span>
                    <span className="text-primary-fixed font-label-sm text-label-sm uppercase tracking-wider">Assayed Minisoccer</span>
                </div>
                <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-sm">
                    Tentang Kami
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                    Assayed Minisoccer menyediakan fasilitas lapangan sepak bola mini sintetis berstandar profesional di Sleman, Yogyakarta. Kami hadir untuk memberikan pengalaman bermain terbaik, aman, dan nyaman bagi semua penggemar sepak bola.
                </p>
            </div>

            {/* Contact & Location Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg mb-xl">
                {/* Alamat Card */}
                <div className="bg-surface-container border border-outline-variant/40 rounded-2xl p-lg flex flex-col justify-between shadow-sm hover:border-primary/50 transition-all">
                    <div className="flex flex-col gap-md">
                        <div className="w-12 h-12 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary-fixed">
                            <span className="material-symbols-outlined text-[28px]">location_on</span>
                        </div>
                        <div>
                            <h2 className="font-headline-md text-headline-md text-on-background mb-xs">
                                Alamat Lapangan
                            </h2>
                            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                {address}
                            </p>
                        </div>
                    </div>

                    <div className="mt-lg pt-md border-t border-outline-variant/30">
                        <a
                            href={mapsLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-xs font-label-md text-label-md text-primary hover:text-primary-fixed hover:underline"
                        >
                            <span>Buka di Google Maps</span>
                            <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                        </a>
                    </div>
                </div>

                {/* Kontak Card */}
                <div className="bg-surface-container border border-outline-variant/40 rounded-2xl p-lg flex flex-col justify-between shadow-sm hover:border-primary/50 transition-all">
                    <div className="flex flex-col gap-md">
                        <div className="w-12 h-12 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary-fixed">
                            <span className="material-symbols-outlined text-[28px]">phone_in_talk</span>
                        </div>
                        <div>
                            <h2 className="font-headline-md text-headline-md text-on-background mb-xs">
                                Kontak & Pemesanan
                            </h2>
                            <p className="font-body-md text-body-md text-on-surface-variant mb-xs">
                                Butuh informasi jadwal khusus, turnamen, atau bantuan pemesanan? Hubungi admin kami:
                            </p>
                            <p className="font-display-lg text-title-lg text-primary font-bold">
                                {phone}
                            </p>
                            <p className="font-body-sm text-body-sm text-on-surface-variant/80 mt-xs">
                                Jam Operasional: Setiap Hari (08.00 - 22.00 WIB)
                            </p>
                        </div>
                    </div>

                    <div className="mt-lg pt-md border-t border-outline-variant/30 flex flex-wrap gap-sm">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-xs bg-primary text-on-primary font-label-md text-label-md px-md py-sm rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm active:scale-95"
                        >
                            <span className="material-symbols-outlined text-[20px]">chat</span>
                            <span>WhatsApp Kami</span>
                        </a>
                        <a
                            href={`tel:${phone}`}
                            className="inline-flex items-center gap-xs border border-outline-variant hover:bg-surface-variant/50 text-on-surface font-label-md text-label-md px-md py-sm rounded-lg transition-colors active:scale-95"
                        >
                            <span className="material-symbols-outlined text-[20px]">call</span>
                            <span>Telepon</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Google Maps Section */}
            <div className="bg-surface-container border border-outline-variant/40 rounded-2xl p-lg mb-xl shadow-sm overflow-hidden">
                <div className="flex items-center justify-between mb-md">
                    <div className="flex items-center gap-sm">
                        <span className="material-symbols-outlined text-primary text-[24px]">map</span>
                        <h2 className="font-headline-md text-headline-md text-on-background">Peta Lokasi</h2>
                    </div>
                    <a
                        href={mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline flex items-center gap-xs"
                    >
                        <span>Lihat Ukuran Penuh</span>
                        <span className="material-symbols-outlined text-xs">arrow_outward</span>
                    </a>
                </div>
                <div className="w-full h-[320px] md:h-[400px] rounded-xl overflow-hidden border border-outline-variant/30">
                    <iframe
                        title="Peta Lokasi Assayed Minisoccer"
                        src={mapsEmbedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>

            {/* CTA ke Booking */}
            <div className="bg-surface-container-lowest border border-primary/20 rounded-2xl p-xl text-center flex flex-col items-center gap-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg text-on-background">
                    Siap Mengatur Jadwal Bertanding?
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                    Pilih tanggal dan slot waktu terbaik untuk tim Anda secara langsung melalui sistem booking online kami.
                </p>
                <Link
                    to="/booking"
                    className="mt-xs bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container px-xl py-md rounded-lg font-label-bold text-label-bold transition-all duration-300 active:scale-95 shadow-md flex items-center gap-sm"
                >
                    <span>Cek Jadwal & Booking Sekarang</span>
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </Link>
            </div>
        </main>
    );
};

export default About;
