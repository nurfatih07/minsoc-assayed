import React from 'react';
import { useDashboardStats, useRecentBookings, useDashboardTimeline } from '../../hooks';

const Dashboard: React.FC = () => {
    const { data: stats, isLoading: statsLoading } = useDashboardStats();
    const { data: recent, isLoading: recentLoading } = useRecentBookings(5);
    const { data: timeline, isLoading: timelineLoading } = useDashboardTimeline();

    const formatRupiah = (val: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
    };

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(date);
    };

    return (
        <div className="max-w-container-max mx-auto">
            {/* Header */}
            <header className="flex justify-between items-end mb-xl">
                <div>
                    <h2 className="font-headline-lg text-headline-lg text-primary">Dashboard Overview</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-xs">Today's operational metrics and schedule.</p>
                </div>
                <div className="font-label-bold text-label-bold text-on-surface bg-surface-container px-md py-sm rounded-lg border border-outline-variant shadow-sm flex items-center gap-sm">
                    <span className="material-symbols-outlined text-primary-fixed">calendar_month</span>
                    {formatDate(new Date())}
                </div>
            </header>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg mb-xl">
                {/* Card 1: Bookings Today */}
                <div className="bg-surface-container rounded-lg border border-outline-variant shadow-sm p-lg relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary-fixed shadow-[0_0_10px_rgba(195,244,0,0.8)]"></div>
                    <div className="flex justify-between items-start mb-md">
                        <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Bookings Today</span>
                        <div className="bg-primary-fixed/20 p-sm rounded-full text-primary-fixed">
                            <span className="material-symbols-outlined">sports_soccer</span>
                        </div>
                    </div>
                    <div className="font-display-lg text-display-lg text-primary">{statsLoading ? '-' : stats?.bookingsToday || 0}</div>
                    <div className="font-label-sm text-label-sm text-primary-fixed mt-sm flex items-center gap-xs">
                        <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                        <span>Active for today</span>
                    </div>
                </div>

                {/* Card 2: Pending Verifications */}
                <div className="bg-surface-container rounded-lg border border-outline-variant shadow-sm p-lg relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-error shadow-[0_0_10px_rgba(255,180,171,0.8)]"></div>
                    <div className="flex justify-between items-start mb-md">
                        <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Pending</span>
                        <div className="bg-error/20 p-sm rounded-full text-error">
                            <span className="material-symbols-outlined">pending_actions</span>
                        </div>
                    </div>
                    <div className="font-display-lg text-display-lg text-primary">{statsLoading ? '-' : stats?.pendingVerifications || 0}</div>
                    <div className="font-label-sm text-label-sm text-error mt-sm flex items-center gap-xs">
                        <span className="material-symbols-outlined text-[16px]">warning</span>
                        <span>Requires attention</span>
                    </div>
                </div>

                {/* Card 3: Income Today */}
                <div className="bg-surface-container rounded-lg border border-outline-variant shadow-sm p-lg relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-tertiary shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
                    <div className="flex justify-between items-start mb-md">
                        <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Income Today</span>
                        <div className="bg-tertiary/20 p-sm rounded-full text-tertiary">
                            <span className="material-symbols-outlined">payments</span>
                        </div>
                    </div>
                    <div className="font-headline-md text-headline-md text-primary mt-sm">{statsLoading ? '-' : formatRupiah(stats?.incomeToday || 0)}</div>
                    <div className="font-label-sm text-label-sm text-tertiary mt-sm flex items-center gap-xs">
                        <span className="material-symbols-outlined text-[16px]">trending_up</span>
                        <span>Revenue today</span>
                    </div>
                </div>

                {/* Card 4: Expense */}
                <div className="bg-surface-container rounded-lg border border-outline-variant shadow-sm p-lg relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-secondary shadow-[0_0_10px_rgba(201,198,197,0.8)]"></div>
                    <div className="flex justify-between items-start mb-md">
                        <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Expense Today</span>
                        <div className="bg-secondary/20 p-sm rounded-full text-secondary">
                            <span className="material-symbols-outlined">receipt_long</span>
                        </div>
                    </div>
                    <div className="font-headline-md text-headline-md text-primary mt-sm">{statsLoading ? '-' : formatRupiah(stats?.expenseToday || 0)}</div>
                    <div className="font-label-sm text-label-sm text-secondary mt-sm flex items-center gap-xs">
                        <span>Daily operational</span>
                    </div>
                </div>
            </div>

            {/* Main Layout Split: Timeline & Table */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
                {/* Left Column: Recent Bookings Table (2/3 width) */}
                <div className="lg:col-span-2 bg-surface-container rounded-lg border border-outline-variant shadow-sm overflow-hidden flex flex-col">
                    <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
                        <h3 className="font-headline-md text-headline-md text-primary">Recent Bookings</h3>
                        <button className="font-label-bold text-label-bold text-primary-fixed hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-surface-container-low border-b border-outline-variant font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">
                                    <th className="p-md font-bold">#ID</th>
                                    <th className="p-md font-bold">Name</th>
                                    <th className="p-md font-bold">Code</th>
                                    <th className="p-md font-bold">Status</th>
                                    <th className="p-md font-bold text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="font-body-md text-body-md divide-y divide-outline-variant">
                                {recentLoading && (
                                    <tr>
                                        <td colSpan={5} className="p-md text-center text-on-surface-variant">Loading...</td>
                                    </tr>
                                )}
                                {!recentLoading && recent?.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-md text-center text-on-surface-variant">No recent bookings found.</td>
                                    </tr>
                                )}
                                {!recentLoading && recent?.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-surface-variant/20 transition-colors">
                                        <td className="p-md text-on-surface-variant font-mono text-sm">{booking.id.slice(0, 8)}</td>
                                        <td className="p-md text-on-surface font-label-bold">{booking.customerName}</td>
                                        <td className="p-md text-on-surface-variant">{booking.bookingCode}</td>
                                        <td className="p-md">
                                            {booking.status === 'confirmed' && (
                                                <span className="inline-flex items-center px-sm py-xs rounded-full bg-primary-fixed/20 text-primary-fixed border border-primary-fixed/50 font-label-sm text-label-sm">
                                                    Confirmed
                                                </span>
                                            )}
                                            {booking.status === 'pending' && (
                                                <span className="inline-flex items-center px-sm py-xs rounded-full bg-error/20 text-error border border-error/50 font-label-sm text-label-sm">
                                                    Pending
                                                </span>
                                            )}
                                            {booking.status === 'completed' && (
                                                <span className="inline-flex items-center px-sm py-xs rounded-full bg-surface-variant text-on-surface border border-outline-variant font-label-sm text-label-sm">
                                                    Completed
                                                </span>
                                            )}
                                            {booking.status === 'cancelled' && (
                                                <span className="inline-flex items-center px-sm py-xs rounded-full bg-surface-variant text-error border border-error font-label-sm text-label-sm">
                                                    Cancelled
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-md text-right space-x-sm">
                                            <button className="text-secondary hover:text-primary-fixed transition-colors p-xs" title="View Details">
                                                <span className="material-symbols-outlined text-[20px]">{booking.status === 'pending' ? 'fact_check' : 'visibility'}</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right Column: Today's Timeline (1/3 width) */}
                <div className="bg-surface-container rounded-lg border border-outline-variant shadow-sm flex flex-col h-[600px]">
                    <div className="p-md border-b border-outline-variant bg-surface-container-high flex justify-between items-center">
                        <h3 className="font-headline-md text-headline-md text-primary">Pitch Timeline</h3>
                        <span className="font-label-bold text-label-bold bg-primary-fixed/20 text-primary-fixed border border-primary-fixed/30 px-sm py-xs rounded">Main Pitch</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-md relative">
                        {/* Current Time Line Indicator */}
                        <div className="absolute w-full flex items-center left-0 z-10" style={{ top: '35%' }}>
                            <div className="w-16 text-right pr-sm font-label-bold text-label-bold text-error drop-shadow-[0_0_5px_rgba(255,180,171,0.8)]">Now</div>
                            <div className="flex-1 h-px bg-error shadow-[0_0_8px_rgba(255,180,171,0.8)] relative">
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-error shadow-[0_0_8px_rgba(255,180,171,1)]"></div>
                            </div>
                        </div>

                        {/* Timeline Grid Background (Decorative) */}
                        <div className="absolute inset-y-0 left-[72px] right-md border-l border-outline-variant border-dashed pointer-events-none"></div>

                        <div className="space-y-xl relative pt-sm pb-xl">
                            {timelineLoading && <p className="text-center text-on-surface-variant">Loading timeline...</p>}

                            {!timelineLoading && timeline?.map((slot: any) => {
                                const timeStr = slot.startTime.slice(0, 5);

                                if (slot.status === 'available') {
                                    return (
                                        <div key={slot.id} className="flex gap-md group">
                                            <div className="w-16 text-right font-label-bold text-label-bold text-on-surface-variant pt-sm">{timeStr}</div>
                                            <div className="flex-1 border-2 border-dashed border-outline-variant rounded p-sm flex items-center justify-center text-outline-variant hover:border-primary-fixed hover:text-primary-fixed hover:bg-primary-fixed/5 transition-all cursor-pointer">
                                                <span className="font-label-bold text-label-bold">+ Add Booking</span>
                                            </div>
                                        </div>
                                    );
                                }

                                if (slot.status === 'maintenance') {
                                    return (
                                        <div key={slot.id} className="flex gap-md group">
                                            <div className="w-16 text-right font-label-bold text-label-bold text-on-surface-variant pt-sm">{timeStr}</div>
                                            <div className="flex-1 bg-surface-variant rounded border border-outline-variant p-sm text-on-surface">
                                                <div className="flex items-center gap-xs mb-xs">
                                                    <span className="material-symbols-outlined text-[16px] text-secondary">build</span>
                                                    <span className="font-label-bold text-label-bold">Maintenance</span>
                                                </div>
                                                <div className="font-label-sm text-label-sm opacity-70">Pitch Treatment</div>
                                            </div>
                                        </div>
                                    );
                                }

                                if (slot.status === 'booked' || slot.status === 'completed') {
                                    return (
                                        <div key={slot.id} className="flex gap-md group">
                                            <div className="w-16 text-right font-label-bold text-label-bold text-on-surface-variant pt-sm">{timeStr}</div>
                                            <div className="flex-1 bg-surface-container-low rounded border border-outline-variant border-l-4 border-primary-fixed/70 p-sm">
                                                <div className="font-label-bold text-label-bold text-on-surface">{slot.booking?.customerName || 'Reserved'}</div>
                                                <div className="font-label-sm text-label-sm text-on-surface-variant mt-xs capitalize">{slot.status}</div>
                                            </div>
                                        </div>
                                    );
                                }

                                if (slot.status === 'pending') {
                                    return (
                                        <div key={slot.id} className="flex gap-md group">
                                            <div className="w-16 text-right font-label-bold text-label-bold text-on-surface-variant pt-sm">{timeStr}</div>
                                            <div className="flex-1 bg-error/10 rounded border border-error/30 border-l-4 border-error p-sm shadow-[0_0_15px_rgba(255,180,171,0.1)]">
                                                <div className="font-label-bold text-label-bold text-primary">{slot.booking?.customerName || 'Reserved'}</div>
                                                <div className="font-label-sm text-label-sm text-error mt-xs animate-pulse drop-shadow-[0_0_3px_rgba(255,180,171,0.5)]">Pending Payment</div>
                                            </div>
                                        </div>
                                    );
                                }

                                return null;
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
