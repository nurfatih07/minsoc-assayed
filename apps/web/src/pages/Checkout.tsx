import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useSlots, usePitches, useCreateBooking } from '../hooks';

const Checkout: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [paymentSchema, setPaymentSchema] = useState<'full' | 'dp'>('full');

    const slotId = searchParams.get('slotId');
    const date = searchParams.get('date');
    const pitchId = searchParams.get('pitchId');

    const { data: pitches } = usePitches();
    const { data: slots, isLoading: slotsLoading } = useSlots(date || '', pitchId || '');
    const createBooking = useCreateBooking();

    const pitch = pitches?.find(p => p.id === pitchId);
    const slot = slots?.find(s => s.id === slotId);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!slotId) return;

        const formData = new FormData(e.currentTarget);
        createBooking.mutate({
            timeSlotId: slotId,
            customerName: formData.get('nama_lengkap') as string,
            customerPhone: formData.get('no_wa') as string,
            customerEmail: formData.get('email') as string,
            paymentSchema: paymentSchema
        }, {
            onSuccess: (res: any) => {
                navigate(`/payment?bookingId=${res.id}`);
            },
            onError: (err: any) => {
                alert('Terdapat kesalahan: ' + err.message);
            }
        });
    };

    if (slotsLoading) {
        return <div className="p-xl text-center text-primary-container">Memuat data pesanan...</div>;
    }

    if (!slot) {
        return <div className="p-xl text-center text-error">Slot tidak tersedia atau sesi telah kadaluwarsa. Silakan kembali memilih jadwal.</div>;
    }

    const basePrice = pitch?.pricePerHour || 250000;
    const finalPrice = paymentSchema === 'full' ? basePrice : basePrice / 2;
    const timeStr = `${slot.startTime.slice(0, 5)} - ${slot.endTime.slice(0, 5)} (1 Jam)`;

    return (
        <main className="flex-grow w-full max-w-container-max mx-auto px-lg py-xl md:px-xl md:py-[60px] grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            {/* Left Column: Customer Data Form & Payment Schema */}
            <div className="lg:col-span-7 flex flex-col gap-lg">
                <div className="mb-sm">
                    <h1 className="font-headline-lg text-headline-lg text-on-surface">Selesaikan Pesanan Anda</h1>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-sm">Silakan lengkapi data diri untuk memproses penyewaan lapangan.</p>
                </div>

                <form id="checkout-form" onSubmit={handleSubmit} className="space-y-lg">
                    <section className="bg-surface-container-lowest rounded-xl border border-surface-variant shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] p-lg">
                        <h2 className="font-headline-md text-headline-md text-on-surface border-b border-surface-variant pb-sm mb-md flex items-center gap-sm">
                            <span className="material-symbols-outlined text-primary-fixed" data-icon="person">person</span>
                            Informasi Pemesan
                        </h2>
                        <div className="space-y-md">
                            <div>
                                <label className="block font-label-bold text-label-bold text-on-surface-variant mb-sm uppercase" htmlFor="nama_lengkap">Nama Lengkap</label>
                                <input name="nama_lengkap" className="w-full bg-surface-container-low border-surface-variant text-on-surface rounded-lg p-md focus:border-primary-fixed focus:ring-2 focus:ring-primary-fixed/50 transition-all font-body-md text-body-md" id="nama_lengkap" placeholder="Masukkan nama lengkap Anda" required type="text" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                                <div>
                                    <label className="block font-label-bold text-label-bold text-on-surface-variant mb-sm uppercase" htmlFor="no_wa">No. WhatsApp</label>
                                    <input name="no_wa" className="w-full bg-surface-container-low border-surface-variant text-on-surface rounded-lg p-md focus:border-primary-fixed focus:ring-2 focus:ring-primary-fixed/50 transition-all font-body-md text-body-md" id="no_wa" placeholder="081234567890" required type="tel" />
                                </div>
                                <div>
                                    <label className="block font-label-bold text-label-bold text-on-surface-variant mb-sm uppercase" htmlFor="email">Email</label>
                                    <input name="email" className="w-full bg-surface-container-low border-surface-variant text-on-surface rounded-lg p-md focus:border-primary-fixed focus:ring-2 focus:ring-primary-fixed/50 transition-all font-body-md text-body-md" id="email" placeholder="email@contoh.com" required type="email" />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-surface-container-lowest rounded-xl border border-surface-variant shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] p-lg">
                        <h2 className="font-headline-md text-headline-md text-on-surface border-b border-surface-variant pb-sm mb-md flex items-center gap-sm">
                            <span className="material-symbols-outlined text-primary-fixed" data-icon="account_balance_wallet">account_balance_wallet</span>
                            Skema Pembayaran
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                            <label className="relative flex cursor-pointer rounded-lg border border-surface-variant bg-surface-container-low p-md hover:bg-surface-variant/30 transition-colors focus-within:ring-2 focus-within:ring-primary-fixed/50">
                                <input checked={paymentSchema === 'full'} onChange={() => setPaymentSchema('full')} className="peer sr-only" name="payment_schema_ui" type="radio" value="full" />
                                <div className="flex w-full items-center justify-between">
                                    <div className="flex items-center gap-sm">
                                        <div className="w-5 h-5 rounded-full border-2 border-outline-variant peer-checked:border-primary-fixed flex items-center justify-center after:content-[''] after:w-2.5 after:h-2.5 after:bg-primary-fixed after:rounded-full after:opacity-0 peer-checked:after:opacity-100 transition-all"></div>
                                        <div className="flex flex-col">
                                            <span className="font-label-bold text-label-bold text-on-surface">Lunas 100%</span>
                                            <span className="font-label-sm text-label-sm text-on-surface-variant mt-xs">Bayar penuh di awal</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute inset-0 rounded-lg border-2 border-transparent peer-checked:border-primary-fixed pointer-events-none transition-colors"></div>
                            </label>

                            <label className="relative flex cursor-pointer rounded-lg border border-surface-variant bg-surface-container-low p-md hover:bg-surface-variant/30 transition-colors focus-within:ring-2 focus-within:ring-primary-fixed/50">
                                <input checked={paymentSchema === 'dp'} onChange={() => setPaymentSchema('dp')} className="peer sr-only" name="payment_schema_ui" type="radio" value="dp" />
                                <div className="flex w-full items-center justify-between">
                                    <div className="flex items-center gap-sm">
                                        <div className="w-5 h-5 rounded-full border-2 border-outline-variant peer-checked:border-primary-fixed flex items-center justify-center after:content-[''] after:w-2.5 after:h-2.5 after:bg-primary-fixed after:rounded-full after:opacity-0 peer-checked:after:opacity-100 transition-all"></div>
                                        <div className="flex flex-col">
                                            <span className="font-label-bold text-label-bold text-on-surface">DP 50%</span>
                                            <span className="font-label-sm text-label-sm text-on-surface-variant mt-xs">Sisa bayar di lokasi</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute inset-0 rounded-lg border-2 border-transparent peer-checked:border-primary-fixed pointer-events-none transition-colors"></div>
                            </label>
                        </div>
                    </section>
                </form>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 sticky top-xl">
                <aside className="bg-surface-container-lowest rounded-xl border border-surface-variant shadow-[0_10px_15px_-3px_rgba(195,244,0,0.05)] overflow-hidden relative">
                    {/* Accent Stripe */}
                    <div className="h-1 w-full bg-primary-fixed absolute top-0 left-0"></div>
                    <div className="p-lg">
                        <h2 className="font-headline-md text-headline-md text-on-surface mb-md">Ringkasan Pesanan</h2>
                        <div className="flex gap-md items-start mb-lg pb-md border-b border-surface-variant">
                            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
                                <img className="w-full h-full object-cover" alt="Lapangan" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiQQXERlFGhR0Wfe-WEc8TTg8jYCCcfRZCXqvTaKwKU2ybPlq8sHhDMPf0cYOsOg2HQh0XcTEMFfS3SvwshBqO9nJiUvxXtyKU4PnbySL7gklJn63l0mXEZgVXV3EOjC92Z5eepmquWoweBEkczZKUeTt_u06G6ahNqmU-GGjXMIrdjulMqXD1lVemoIXAOU-magPV5tn1z7HVeN5oHSCjvxX63SaDQEk1Tyq98LHZomkX3Tzt46CPhA" />
                            </div>
                            <div>
                                <h3 className="font-label-bold text-label-bold text-on-surface mb-xs">{pitch?.name || 'Assayed Minisoccer'}</h3>
                                <div className="flex items-center gap-xs text-on-surface-variant font-label-sm text-label-sm mb-xs">
                                    <span className="material-symbols-outlined text-[16px]" data-icon="calendar_month">calendar_month</span>
                                    {new Date(date || '').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </div>
                                <div className="flex items-center gap-xs text-on-surface-variant font-label-sm text-label-sm">
                                    <span className="material-symbols-outlined text-[16px]" data-icon="schedule">schedule</span>
                                    {timeStr}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-sm mb-lg">
                            <div className="flex justify-between items-center">
                                <span className="font-body-md text-body-md text-on-surface-variant">Harga Per Jam</span>
                                <span className="font-body-md text-body-md text-on-surface">Rp {basePrice.toLocaleString('id-ID')}</span>
                            </div>
                            {paymentSchema === 'dp' && (
                                <div className="flex justify-between items-center text-primary-fixed">
                                    <span className="font-label-bold text-label-bold">Potongan DP</span>
                                    <span className="font-label-bold text-label-bold">- Rp {(basePrice / 2).toLocaleString('id-ID')}</span>
                                </div>
                            )}
                        </div>

                        <div className="border-t border-surface-variant pt-md mb-lg">
                            <div className="flex justify-between items-end">
                                <span className="font-headline-md text-headline-md text-on-surface">Total Tagihan</span>
                                <span className="font-headline-md text-headline-md text-primary-fixed">Rp {finalPrice.toLocaleString('id-ID')}</span>
                            </div>
                        </div>

                        <button form="checkout-form" disabled={createBooking.isPending} type="submit" className="w-full bg-primary-fixed hover:bg-primary-fixed-dim text-on-primary-fixed font-label-bold text-label-bold py-md rounded-lg flex items-center justify-center gap-sm transition-colors shadow-sm hover:shadow-[0_4px_12px_rgba(195,244,0,0.3)] group active:scale-[0.98] duration-150 disabled:opacity-50 disabled:pointer-events-none">
                            {createBooking.isPending ? 'Memproses...' : 'Lanjut Bayar'}
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                        </button>
                        <p className="text-center font-label-sm text-label-sm text-on-surface-variant mt-sm flex items-center justify-center gap-xs">
                            <span className="material-symbols-outlined text-[14px]" data-icon="lock">lock</span>
                            Pembayaran aman & terenkripsi
                        </p>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default Checkout;
