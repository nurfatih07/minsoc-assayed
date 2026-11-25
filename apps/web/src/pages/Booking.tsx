import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePitches, useSlots } from '../hooks';

const Booking: React.FC = () => {
    const navigate = useNavigate();
    // Local state for calendar
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

    // Data fetching
    const { data: pitches } = usePitches();
    const mainPitch = pitches?.[0]; // One pitch only

    // Format date string for the API (YYYY-MM-DD)
    const y = selectedDate.getFullYear();
    const m = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const d = String(selectedDate.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;
    const { data: slots, isLoading: slotsLoading } = useSlots(dateStr, mainPitch?.id);

    // Helpers for calendar generation
    const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(currentDate);
    const selectedDateHeader = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(selectedDate);

    // Navigate month
    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    // Fill days array
    const calendarDays = [];
    for (let i = 0; i < firstDay; i++) {
        calendarDays.push(<div key={`empty-${i}`} className="p-sm text-on-surface-variant/30">-</div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const isSelected = selectedDate.getDate() === day && selectedDate.getMonth() === month && selectedDate.getFullYear() === year;
        const isPast = new Date(year, month, day) < new Date(new Date().setHours(0, 0, 0, 0));

        calendarDays.push(
            <div
                key={day}
                onClick={() => {
                    if (!isPast) {
                        setSelectedDate(new Date(year, month, day));
                        setSelectedSlotId(null); // Reset selection on day change
                    }
                }}
                className={`p-sm rounded-lg transition-colors ${isSelected ? 'bg-primary text-on-primary shadow-md scale-105' :
                    isPast ? 'text-on-surface-variant/30 cursor-not-allowed' :
                        'hover:bg-surface-variant/50 cursor-pointer'
                    }`}
            >
                {day}
            </div>
        );
    }

    // Format price
    const priceDisplay = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
        .format(mainPitch?.pricePerHour || 250000);

    return (
        <main className="flex-grow w-full max-w-container-max mx-auto px-lg py-xl">
            <div className="mb-xl text-center md:text-left">
                <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-sm">Booking - {mainPitch?.name || 'Assayed Minisoccer'}</h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant">Select your date and time slot.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
                {/* Calendar Section */}
                <div className="lg:col-span-4 flex flex-col gap-md">
                    <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant shadow-sm relative overflow-hidden">
                        <div className="flex justify-between items-center mb-lg">
                            <button onClick={prevMonth} className="p-sm text-on-surface-variant hover:bg-surface-variant/50 rounded-full transition-colors">
                                <span className="material-symbols-outlined">chevron_left</span>
                            </button>
                            <h2 className="font-headline-md text-title-lg text-primary">{monthName}</h2>
                            <button onClick={nextMonth} className="p-sm text-on-surface-variant hover:bg-surface-variant/50 rounded-full transition-colors">
                                <span className="material-symbols-outlined">chevron_right</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-7 gap-sm text-center mb-md">
                            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                                <div key={d} className="font-label-sm text-label-sm text-on-surface-variant">{d}</div>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-sm text-center font-body-md text-body-md">
                            {calendarDays}
                        </div>
                    </div>

                    {/* Facility Image Card */}
                    <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant shadow-sm">
                        <img className="w-full h-48 object-cover" alt="Minisoccer pitch" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHsY7Z6UDL9YLktDXwDthH7xefe0giKByKv5c-hSp4JhM3Qv2MqpICbPiDGsyLQyO2x4ODHrbnroJ3nAbrhWOHTL137tBzvewTCBKwVTZpslAOtwxlom_B9YTWO_7OdYZbaBAwP0vNWN-yuEFO3us-H1dbG8mrj0oHQqGSwxyyGiAR1PqZFjSyI-uATd555eR88rXBnZs74MSfaa6lT1bdqUqQ5ij4Hm2m8fb3IVtrQ4GwAK4mh3DKYA" />
                        <div className="p-md">
                            <h3 className="font-headline-md text-title-lg text-on-surface mb-xs">{mainPitch?.name || 'Assayed Minisoccer'}</h3>
                            <p className="font-body-md text-label-sm text-on-surface-variant flex items-center gap-xs">
                                <span className="material-symbols-outlined text-sm">location_on</span>
                                {mainPitch?.description || 'Main Stadium, Sector 4'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Time Slots & Actions Section */}
                <div className="lg:col-span-8 flex flex-col gap-lg">
                    <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant shadow-sm h-full flex flex-col">
                        <div className="flex justify-between items-center mb-lg pb-md border-b border-outline-variant/30">
                            <h2 className="font-headline-md text-title-lg text-primary">Time Slots - {selectedDateHeader}</h2>

                            {/* Legend */}
                            <div className="flex gap-md font-label-sm text-label-sm flex-wrap">
                                <div className="flex items-center gap-xs">
                                    <span className="w-3 h-3 rounded-full bg-primary block"></span>
                                    <span className="text-on-surface-variant">Tersedia</span>
                                </div>
                                <div className="flex items-center gap-xs">
                                    <span className="w-3 h-3 rounded-full bg-yellow-500 block"></span>
                                    <span className="text-on-surface-variant">Pending</span>
                                </div>
                                <div className="flex items-center gap-xs">
                                    <span className="w-3 h-3 rounded-full bg-error block"></span>
                                    <span className="text-on-surface-variant">Dipesan</span>
                                </div>
                            </div>
                        </div>

                        {/* Time Slot Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-md mb-xl flex-grow overflow-y-auto pr-sm" style={{ maxHeight: '400px' }}>
                            {slotsLoading && <div className="col-span-full text-center text-on-surface-variant py-xl">Loading slots...</div>}

                            {!slotsLoading && (!slots || slots.length === 0) && (
                                <div className="col-span-full text-center text-on-surface-variant py-xl">No slots available for this date.</div>
                            )}

                            {!slotsLoading && slots?.map((slot) => {
                                const isSelected = selectedSlotId === slot.id;
                                const isPending = slot.status === 'pending';
                                const isBooked = slot.status === 'booked';
                                const timeStr = `${slot.startTime.slice(0, 5)} - ${slot.endTime.slice(0, 5)}`;
                                const isPast = new Date(`${slot.date}T${slot.startTime}`) < new Date();

                                if (isBooked || isPast || slot.status === 'maintenance') {
                                    return (
                                        <div key={slot.id} className="relative bg-error/5 border border-error/20 rounded-lg p-md opacity-70 cursor-not-allowed flex flex-col items-center justify-center min-h-[80px]">
                                            <span className="font-label-md text-label-md text-on-surface mb-xs">{timeStr}</span>
                                            <span className="font-label-sm text-label-sm text-error">Dipesan</span>
                                        </div>
                                    );
                                }

                                if (isPending) {
                                    return (
                                        <div key={slot.id} className="relative bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-md opacity-90 cursor-not-allowed flex flex-col items-center justify-center min-h-[80px]">
                                            <span className="font-label-md text-label-md text-on-surface mb-xs">{timeStr}</span>
                                            <span className="font-label-sm text-label-sm text-yellow-500">Pending</span>
                                        </div>
                                    );
                                }

                                // Available slots
                                if (isSelected) {
                                    return (
                                        <div key={slot.id} onClick={() => setSelectedSlotId(null)} className="relative bg-primary/10 border-2 border-primary rounded-lg p-md cursor-pointer hover:shadow-md transition-all flex flex-col items-center justify-center min-h-[80px]">
                                            <span className="font-label-md text-label-md text-primary mb-xs">{timeStr}</span>
                                            <span className="font-label-sm text-label-sm text-primary font-semibold flex items-center gap-xs">
                                                <span className="material-symbols-outlined text-sm fill">check_circle</span>
                                                Selected
                                            </span>
                                        </div>
                                    );
                                }

                                return (
                                    <div key={slot.id} onClick={() => setSelectedSlotId(slot.id)} className="relative bg-surface border border-outline-variant rounded-lg p-md cursor-pointer hover:border-primary hover:shadow-md transition-all flex flex-col items-center justify-center min-h-[80px]">
                                        <span className="font-label-md text-label-md text-on-surface mb-xs">{timeStr}</span>
                                        <span className="font-label-sm text-label-sm text-primary">Tersedia</span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Action Area */}
                        <div className="mt-auto pt-lg border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-md">
                            <div className="text-center sm:text-left">
                                <p className="font-label-md text-label-sm text-on-surface-variant mb-xs">Total for 1 Slot</p>
                                <p className="font-headline-md text-headline-md text-on-surface">{priceDisplay}</p>
                            </div>
                            <button
                                onClick={() => {
                                    if (selectedSlotId) {
                                        navigate(`/checkout?slotId=${selectedSlotId}&date=${dateStr}&pitchId=${mainPitch?.id}`);
                                    }
                                }}
                                className={`w-full sm:w-auto font-label-md text-label-md px-xl py-md rounded-lg flex items-center justify-center gap-sm transition-all duration-150 shadow-md ${selectedSlotId
                                    ? 'bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container active:scale-95'
                                    : 'bg-surface-variant text-on-surface-variant cursor-not-allowed opacity-70'
                                    }`}
                            >
                                Lanjut ke Checkout
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Booking;
