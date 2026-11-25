import React, { useState } from 'react';
import { useMonthlySchedule, useTodaySummary } from '../../hooks';

const Schedule: React.FC = () => {
    // Current viewed month in calendar
    const [currentDate, setCurrentDate] = useState(new Date());

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Format YYYY-MM for the API
    const monthParam = `${year}-${String(month + 1).padStart(2, '0')}`;

    const { data: slots = [], isLoading: isLoadingSlots } = useMonthlySchedule(monthParam);
    const { data: summary } = useTodaySummary();

    const getDaysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

    const daysInMonth = getDaysInMonth(year, month);
    const firstDayRaw = new Date(year, month, 1).getDay();
    const startDayOfWeek = firstDayRaw === 0 ? 6 : firstDayRaw - 1; // Mon = 0, Sun = 6
    const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(currentDate);

    // Helpers
    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
    const goToday = () => setCurrentDate(new Date());

    // Generate grid items
    const gridCells = [];
    const totalCells = Math.ceil((daysInMonth + startDayOfWeek) / 7) * 7; // fill up the full rows

    // Previous month filler
    for (let i = 0; i < startDayOfWeek; i++) {
        gridCells.push(
            <div key={`prev-${i}`} className="border-r border-b border-surface-variant p-xs opacity-50 relative group">
            </div>
        );
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const daySlots = slots.filter(s => s.date === dateStr && s.slotStatus !== 'available');

        const isToday = new Date().toISOString().split('T')[0] === dateStr;

        let cellClass = "border-r border-b border-surface-variant p-xs relative hover:bg-surface-container-low transition-colors group";
        if (isToday) {
            cellClass = "border-r border-b border-primary-container bg-surface-container p-xs relative group shadow-[0_0_10px_rgba(195,244,0,0.5)] z-10";
        }

        const isLastInWeek = (startDayOfWeek + day - 1) % 7 === 6;
        if (isLastInWeek) {
            cellClass = cellClass.replace('border-r ', ''); // remove right border on Sunday
        }

        gridCells.push(
            <div key={`day-${day}`} className={cellClass}>
                <span className={`absolute top-1 right-2 text-xs font-label-bold ${isToday ? 'bg-primary-container text-on-primary-container px-1 rounded' : 'group-hover:text-primary-container transition-colors'}`}>
                    {day}
                </span>
                <div className="mt-6 flex flex-col gap-1 h-[70px] overflow-y-auto no-scrollbar">
                    {daySlots.slice(0, 4).map(slot => {
                        const timeStr = slot.startTime.slice(0, 5);
                        if (slot.slotStatus === 'maintenance') {
                            return (
                                <div key={slot.slotId} className="bg-surface-variant border border-surface-variant text-on-surface-variant px-2 py-1 text-center truncate text-[10px] uppercase tracking-wider font-label-sm">
                                    Maintenance
                                </div>
                            );
                        }
                        if (slot.slotStatus === 'booked') {
                            return (
                                <div key={slot.slotId} className="border-l-2 border-primary-container bg-surface-container px-1 py-1 truncate text-[10px] hover:shadow-[0_0_10px_rgba(195,244,0,0.5)] cursor-pointer">
                                    <span className="font-bold">{timeStr}</span> - {slot.customerName?.slice(0, 10) || 'Booked'}
                                </div>
                            );
                        }
                        if (slot.slotStatus === 'pending') {
                            return (
                                <div key={slot.slotId} className="border-l-2 border-secondary bg-surface-container-lowest px-1 py-1 truncate text-[10px] text-secondary cursor-pointer border-dashed">
                                    <span className="font-bold">{timeStr}</span> - {slot.customerName?.slice(0, 10) || 'Pending'}
                                </div>
                            );
                        }
                        return null;
                    })}
                    {daySlots.length > 4 && (
                        <div className="text-[9px] text-on-surface-variant text-center border-t border-surface-variant pt-1 mt-1">
                            +{daySlots.length - 4} more
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Next month filler
    const remainingCells = totalCells - (startDayOfWeek + daysInMonth);
    for (let i = 0; i < remainingCells; i++) {
        const isLastInWeek = (startDayOfWeek + daysInMonth + i) % 7 === 6;
        gridCells.push(
            <div key={`next-${i}`} className={`border-b border-surface-variant p-xs relative ${!isLastInWeek ? 'border-r' : ''} opacity-50`}>
            </div>
        );
    }

    // Sidebar slots (today)
    const todayStr = new Date().toISOString().split('T')[0];
    const todaySlots = slots.filter(s => s.date === todayStr && s.slotStatus !== 'available');

    return (
        <div className="max-w-container-max mx-auto grid grid-cols-1 xl:grid-cols-4 gap-lg">
            {/* Main Calendar Section (Bento Grid Style) */}
            <section className="xl:col-span-3 bg-surface-container border border-surface-variant rounded-lg flex flex-col h-[calc(100vh-6rem)] overflow-hidden">
                {/* Calendar Toolbar */}
                <div className="p-md border-b border-surface-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-surface-container-low">
                    <div className="flex items-center gap-4">
                        <h2 className="font-headline-lg text-headline-lg m-0 uppercase tracking-wide">{monthName}</h2>
                        <div className="flex bg-surface-dim rounded border border-surface-variant overflow-hidden">
                            <button onClick={prevMonth} type="button" className="px-3 py-1 bg-surface-variant text-on-surface-variant hover:bg-surface-bright transition-colors"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
                            <button onClick={goToday} type="button" className="px-3 py-1 font-label-bold text-label-bold border-l border-r border-surface-variant hover:bg-surface-bright transition-colors">Today</button>
                            <button onClick={nextMonth} type="button" className="px-3 py-1 bg-surface-variant text-on-surface-variant hover:bg-surface-bright transition-colors"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
                        </div>
                    </div>
                    <div className="flex bg-surface-dim rounded border border-surface-variant p-1">
                        <button type="button" className="px-4 py-1 rounded bg-surface-container-highest text-primary-container font-label-bold text-label-bold uppercase text-xs">Month</button>
                        <button type="button" className="px-4 py-1 rounded text-secondary hover:text-on-surface font-label-bold text-label-bold uppercase text-xs transition-colors">Week</button>
                    </div>
                </div>

                {/* Calendar Grid (High Density) */}
                <div className="flex-grow flex flex-col bg-surface-container-lowest">
                    {/* Days Header */}
                    <div className="grid grid-cols-7 border-b border-surface-variant bg-surface-container-low shrink-0">
                        <div className="py-2 text-center font-label-sm text-label-sm text-secondary uppercase tracking-wider">Mon</div>
                        <div className="py-2 text-center font-label-sm text-label-sm text-secondary uppercase tracking-wider">Tue</div>
                        <div className="py-2 text-center font-label-sm text-label-sm text-secondary uppercase tracking-wider">Wed</div>
                        <div className="py-2 text-center font-label-sm text-label-sm text-secondary uppercase tracking-wider">Thu</div>
                        <div className="py-2 text-center font-label-sm text-label-sm text-secondary uppercase tracking-wider">Fri</div>
                        <div className="py-2 text-center font-label-sm text-label-sm text-secondary uppercase tracking-wider text-primary-container">Sat</div>
                        <div className="py-2 text-center font-label-sm text-label-sm text-secondary uppercase tracking-wider text-primary-container">Sun</div>
                    </div>

                    {/* Grid Body */}
                    <div className="flex-grow grid grid-cols-7 font-body-md text-body-md text-sm" style={{ gridAutoRows: '1fr' }}>
                        {isLoadingSlots ? (
                            <div className="col-span-7 flex justify-center items-center">Loading schedule...</div>
                        ) : gridCells}
                    </div>
                </div>

                {/* Legend */}
                <div className="p-3 border-t border-surface-variant bg-surface-container-low flex items-center justify-end gap-6 text-xs font-label-bold shrink-0">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-surface-container border-l-2 border-primary-container"></div> Confirmed</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-surface-container-lowest border-l-2 border-dashed border-secondary"></div> Pending</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-surface-variant border border-surface-variant"></div> Maintenance</div>
                </div>
            </section>

            {/* Sidebar Context / Today's Summary */}
            <section className="xl:col-span-1 bg-surface-container border border-surface-variant rounded-lg p-md h-fit relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary-container shadow-[0_0_10px_rgba(195,244,0,0.5)]"></div>
                <h3 className="font-headline-md text-headline-md m-0 uppercase mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary-container">bolt</span>
                    Today's Action
                </h3>

                {/* Summary Stats */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                    <div className="bg-surface-container-lowest border border-surface-variant p-3 rounded text-center">
                        <div className="font-display-lg text-headline-lg text-primary-container m-0 leading-none">{summary?.matchCount || 0}</div>
                        <div className="font-label-sm text-label-sm text-secondary uppercase mt-1">Matches</div>
                    </div>
                    <div className="bg-surface-container-lowest border border-surface-variant p-3 rounded text-center">
                        <div className="font-display-lg text-headline-lg text-on-surface m-0 leading-none">{summary?.capacityPercent || 0}%</div>
                        <div className="font-label-sm text-label-sm text-secondary uppercase mt-1">Capacity</div>
                    </div>
                </div>

                <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto no-scrollbar">
                    {todaySlots.length === 0 && <p className="text-on-surface-variant text-center">No actions for today.</p>}

                    {todaySlots.map(slot => {
                        const timeStr = `${slot.startTime.slice(0, 5)} - ${slot.endTime.slice(0, 5)}`;

                        // Maintenance
                        if (slot.slotStatus === 'maintenance') {
                            return (
                                <div key={slot.slotId} className="group border border-surface-variant bg-surface-container-low rounded p-3 hover:border-surface-variant transition-colors cursor-pointer relative overflow-hidden">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-surface-variant"></div>
                                    <div className="flex justify-between items-start mb-2 pl-2">
                                        <div>
                                            <span className="bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider inline-block mb-1">Maintenance</span>
                                            <div className="font-label-bold text-label-bold text-on-surface-variant">{timeStr}</div>
                                        </div>
                                    </div>
                                </div>
                            );
                        }

                        // Pending
                        if (slot.slotStatus === 'pending') {
                            return (
                                <div key={slot.slotId} className="group border border-surface-variant border-dashed bg-surface-container-lowest rounded p-3 hover:border-secondary transition-colors cursor-pointer relative overflow-hidden">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary opacity-50"></div>
                                    <div className="flex justify-between items-start mb-2 pl-2">
                                        <div>
                                            <span className="bg-surface-variant text-secondary px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider inline-block mb-1">Pending Approval</span>
                                            <div className="font-label-bold text-label-bold text-secondary">{timeStr}</div>
                                        </div>
                                    </div>
                                    <p className="font-body-md text-body-md m-0 pl-2 text-secondary leading-tight">{slot.customerName}</p>
                                </div>
                            );
                        }

                        // Booked / Confirmed
                        const isPast = new Date(`${slot.date}T${slot.startTime}`) < new Date();
                        return (
                            <div key={slot.slotId} className="group border border-surface-variant bg-surface-container-low rounded p-3 hover:border-primary-container transition-colors cursor-pointer relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-container"></div>
                                <div className="flex justify-between items-start mb-2 pl-2">
                                    <div>
                                        <span className={`${isPast ? 'bg-surface-variant text-secondary' : 'bg-primary-container/10 text-primary-container'} px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider inline-block mb-1`}>
                                            {isPast ? 'Completed' : 'Upcoming / Live'}
                                        </span>
                                        <div className="font-label-bold text-label-bold">{timeStr}</div>
                                    </div>
                                </div>
                                <p className="font-body-md text-body-md m-0 pl-2 leading-tight">{slot.customerName}</p>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
};

export default Schedule;
