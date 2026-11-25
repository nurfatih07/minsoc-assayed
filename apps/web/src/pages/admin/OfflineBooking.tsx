import React, { useState } from 'react';
import { usePitches, useSlots, useCreateOfflineBooking } from '../../hooks';
import { format } from 'date-fns';

const OfflineBooking: React.FC = () => {
    const today = new Date().toISOString().split('T')[0];
    const [date, setDate] = useState(today);
    const [selectedPitch, setSelectedPitch] = useState<string | null>(null);
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

    const { data: pitches } = usePitches();
    const { data: slots, isPending: slotsPending } = useSlots(selectedPitch || '', date);
    const createBooking = useCreateOfflineBooking();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedSlot || !selectedPitch) {
            alert('Please select a pitch and a time slot');
            return;
        }
        const formData = new FormData(e.currentTarget);

        const rawMethod = formData.get('paymentMethod') as string;
        const mappedMethod = rawMethod === 'Cash' ? 'cash' : rawMethod === 'Credit Card (Terminal)' ? 'card' : 'mobile_transfer';

        try {
            await createBooking.mutateAsync({
                timeSlotId: selectedSlot,
                customerName: formData.get('fullName') as string,
                customerPhone: formData.get('phone') as string,
                notes: formData.get('notes') as string,
                paymentMethod: mappedMethod as any,
                isPaid: (Number(formData.get('amountPaid')) >= PitchAmountFromSlot()),
            });
            alert('Offline booking successfully created!');
            // Reset form
            setSelectedSlot(null);
            e.currentTarget.reset();
            setDate(today);
        } catch (error: any) {
            alert(error.message || 'Failed to create booking');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-container-max mx-auto space-y-xl pb-24">
            {/* Page Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="font-display-lg-mobile text-display-lg-mobile text-primary-container uppercase tracking-tight mb-2">Walk-In Registration</h2>
                    <p className="font-body-lg text-body-lg text-secondary max-w-2xl">Record an immediate offline booking. Ensure payment is collected before assigning the field.</p>
                </div>
                <button type="submit" disabled={createBooking.isPending} className="bg-primary-container text-on-primary-container font-label-bold text-label-bold px-lg py-3 rounded uppercase tracking-wider transition-all hover:bg-surface-tint disabled:opacity-50">
                    {createBooking.isPending ? 'Confirming...' : 'Confirm Book'}
                </button>
            </div>

            {/* Booking Form Container (Bento Layout) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
                {/* Left Column: Customer & Details (8 cols) */}
                <div className="lg:col-span-8 space-y-lg">

                    {/* Customer Info Card */}
                    <div className="bg-surface-dim border border-surface-variant p-md md:p-lg rounded relative overflow-hidden group">
                        {/* Subtle decorative edge */}
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-surface-variant group-hover:bg-primary-container transition-colors duration-300"></div>

                        <h3 className="font-headline-md text-headline-md text-on-surface uppercase mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary-container">person</span>
                            Customer Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                            <div className="space-y-2 relative">
                                <label className="font-label-bold text-label-bold text-secondary uppercase tracking-widest text-[10px]">Full Name</label>
                                <input
                                    name="fullName"
                                    type="text"
                                    required
                                    placeholder="e.g. John Doe"
                                    className="w-full bg-surface-container border-b border-surface-variant border-t-0 border-l-0 border-r-0 text-on-surface font-body-md text-body-md py-2 px-3 focus:ring-0 focus:border-primary-container transition-colors rounded-sm"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="font-label-bold text-label-bold text-secondary uppercase tracking-widest text-[10px]">Phone Number</label>
                                <div className="flex">
                                    <span className="bg-surface-container border-b border-surface-variant text-secondary font-label-bold text-label-bold py-2 px-3 flex items-center rounded-l-sm">+62</span>
                                    <input
                                        name="phone"
                                        type="tel"
                                        required
                                        placeholder="812-3456-7890"
                                        className="w-full bg-surface-container border-b border-surface-variant border-t-0 border-l-0 border-r-0 text-on-surface font-body-md text-body-md py-2 px-3 focus:ring-0 focus:border-primary-container transition-colors rounded-r-sm"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="font-label-bold text-label-bold text-secondary uppercase tracking-widest text-[10px]">Notes (Optional)</label>
                                <input
                                    name="notes"
                                    type="text"
                                    placeholder="Any special requests or team names..."
                                    className="w-full bg-surface-container border-b border-surface-variant border-t-0 border-l-0 border-r-0 text-on-surface font-body-md text-body-md py-2 px-3 focus:ring-0 focus:border-primary-container transition-colors rounded-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Schedule Selection Card */}
                    <div className="bg-surface-dim border border-surface-variant p-md md:p-lg rounded relative overflow-hidden">
                        <h3 className="font-headline-md text-headline-md text-on-surface uppercase mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary-container">sports_soccer</span>
                            Pitch Assignment
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                            {/* Date & Pitch */}
                            <div className="space-y-md">
                                <div className="space-y-2">
                                    <label className="font-label-bold text-label-bold text-secondary uppercase tracking-widest text-[10px]">Date</label>
                                    <div className="relative">
                                        <input
                                            type="date"
                                            value={date}
                                            onChange={(e) => {
                                                setDate(e.target.value);
                                                setSelectedSlot(null);
                                            }}
                                            className="w-full bg-surface-container border-b border-surface-variant border-t-0 border-l-0 border-r-0 text-on-surface font-label-bold text-label-bold py-2 px-3 focus:ring-0 focus:border-primary-container transition-colors rounded-sm appearance-none"
                                        />
                                        <span className="material-symbols-outlined absolute right-3 top-2.5 text-secondary pointer-events-none">calendar_today</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="font-label-bold text-label-bold text-secondary uppercase tracking-widest text-[10px]">Select Pitch</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {pitches?.map((pitch) => (
                                            <button
                                                key={pitch.id}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedPitch(pitch.id);
                                                    setSelectedSlot(null);
                                                }}
                                                className={`py-4 rounded-sm transition-colors relative overflow-hidden font-headline-md text-headline-md border 
                                                    ${selectedPitch === pitch.id
                                                        ? 'bg-surface-container-high border-primary-container text-primary-container shadow-[0_0_10px_rgba(195,244,0,0.5)]'
                                                        : 'bg-surface-container border-surface-variant text-on-surface hover:border-outline'
                                                    }`}
                                            >
                                                {selectedPitch === pitch.id && (
                                                    <span className="absolute top-1 right-1 flex h-2 w-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-container"></span>
                                                    </span>
                                                )}
                                                {pitch.name}
                                                <span className="block font-label-sm text-label-sm text-secondary mt-1">{pitch.type}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Time Grid */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="font-label-bold text-label-bold text-secondary uppercase tracking-widest text-[10px]">Time Slot</label>
                                    <div className="flex gap-2">
                                        <div className="flex items-center gap-1 text-[10px] uppercase text-secondary">
                                            <div className="w-2 h-2 rounded-full bg-surface-container-highest border border-surface-variant"></div> Available
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                                    {slotsPending && selectedPitch ? (
                                        <div className="col-span-full py-4 text-center text-secondary">Loading slots...</div>
                                    ) : !selectedPitch ? (
                                        <div className="col-span-full py-4 text-center text-secondary">Select a pitch first</div>
                                    ) : slots?.length === 0 ? (
                                        <div className="col-span-full py-4 text-center text-secondary">No slots available for this date</div>
                                    ) : (
                                        slots?.filter(s => s.status === 'available').map((slot) => {
                                            const st = new Date(slot.startTime);
                                            const en = new Date(slot.endTime);
                                            return (
                                                <button
                                                    key={slot.id}
                                                    type="button"
                                                    onClick={() => setSelectedSlot(slot.id)}
                                                    className={`py-3 px-2 rounded-sm font-label-md text-label-md transition-all border 
                                                        ${selectedSlot === slot.id
                                                            ? 'bg-primary-container/20 border-primary-container text-primary-container'
                                                            : 'bg-surface-container border-surface-variant text-on-surface hover:bg-surface-container-high hover:border-outline-variant'
                                                        }`}
                                                >
                                                    {format(st, 'HH:mm')} - {format(en, 'HH:mm')}
                                                </button>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Payment (4 cols) */}
                <div className="lg:col-span-4 space-y-lg">
                    {/* Payment Collection */}
                    <div className="bg-surface-container-low border border-primary-container/30 p-md md:p-lg rounded shadow-[0_0_15px_rgba(40,49,53,0.5)]">
                        <h3 className="font-headline-md text-headline-md text-on-surface uppercase mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary-container">payments</span>
                            Payment
                        </h3>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="font-label-bold text-label-bold text-secondary uppercase tracking-widest text-[10px]">Amount Received</label>
                                <div className="relative">
                                    <span className="absolute left-0 top-3 font-display-md text-primary-container pointer-events-none">Rp</span>
                                    <input
                                        name="amountPaid"
                                        type="number"
                                        required
                                        min="0"
                                        placeholder="0"
                                        className="w-full bg-background border-b-2 border-primary-container/50 border-x-0 border-t-0 text-on-surface font-display-lg text-display-lg py-2 pl-9 focus:outline-none focus:border-primary-container transition-colors rounded-t-sm"
                                    />
                                </div>
                                <p className="font-body-sm text-body-sm text-secondary mt-1">Full amount or down payment based on walk-in policy.</p>
                            </div>

                            <div className="space-y-2 flex flex-col">
                                <label className="font-label-bold text-label-bold text-secondary uppercase tracking-widest text-[10px]">Method</label>
                                <select name="paymentMethod" className="w-full bg-surface-container border border-surface-variant text-on-surface font-label-bold text-label-bold py-2 px-3 focus:ring-0 focus:border-primary-container transition-colors rounded-sm outline-none">
                                    <option>Cash</option>
                                    <option>Credit Card (Terminal)</option>
                                    <option>Mobile Transfer</option>
                                </select>
                            </div>

                            {/* Summary Totals */}
                            <div className="mt-8 pt-6 border-t border-surface-variant space-y-4">
                                <div className="flex justify-between items-center text-on-surface-variant font-body-md text-body-md">
                                    <span>Selected Slot Total</span>
                                    <span>Rp {(PitchAmountFromSlot() || 0).toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between items-center font-headline-sm text-headline-sm text-on-surface">
                                    <span>Amount Due</span>
                                    <span className="text-primary-container">Rp {(PitchAmountFromSlot() || 0).toLocaleString('id-ID')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );

    function PitchAmountFromSlot() {
        if (!selectedPitch || !pitches) return 0;
        const pitch = pitches.find(p => p.id === selectedPitch);
        return pitch?.pricePerHour || 0;
    }
};

export default OfflineBooking;
