import React, { useState } from 'react';
import { usePendingVerifications, useVerificationStats, useApprovePayment, useRejectPayment } from '../../hooks/admin/use-verification';

const Verification: React.FC = () => {
    // State to act as our modal mechanism. If null, modal is closed. 
    // If a string (url), modal is open and showing the image proof.
    const [selectedProof, setSelectedProof] = useState<string | null>(null);
    const { data: stats } = useVerificationStats();
    const { data: verifications } = usePendingVerifications();
    const approvePayment = useApprovePayment();
    const rejectPayment = useRejectPayment();

    const getImageUrl = (path?: string) => {
        if (!path) return '';
        if (path.startsWith('http')) return path;
        return `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/uploads/${path.replace('uploads/', '')}`;
    };

    return (
        <div className="max-w-container-max mx-auto flex-1 w-full relative">
            {/* Header */}
            <header className="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
                <div>
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-xs">Payment Verification</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">Review and approve customer payment proofs.</p>
                </div>
                <div className="flex items-center gap-sm bg-surface-container-lowest p-sm rounded-lg border border-outline-variant/30 shadow-sm">
                    <span className="material-symbols-outlined text-on-surface-variant ml-sm">search</span>
                    <input className="bg-transparent border-none outline-none focus:ring-0 text-body-md placeholder:text-on-surface-variant/50 w-full md:w-64" placeholder="Search ID or Name" type="text" />
                </div>
            </header>

            {/* Stats/Filters Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-md mb-xl">
                <div className="bg-surface-container-lowest p-md rounded-xl border border-outline-variant/30 shadow-sm flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-xs">Pending</span>
                    <span className="font-headline-md text-headline-md text-primary-container">{stats?.pending || 0}</span>
                </div>
                <div className="bg-surface-container-lowest p-md rounded-xl border border-outline-variant/30 shadow-sm flex flex-col opacity-60">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-xs">Approved Today</span>
                    <span className="font-headline-md text-headline-md text-on-surface">{stats?.approvedToday || 0}</span>
                </div>
                <div className="bg-surface-container-lowest p-md rounded-xl border border-outline-variant/30 shadow-sm flex flex-col opacity-60">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-xs">Rejected Today</span>
                    <span className="font-headline-md text-headline-md text-error">{stats?.rejectedToday || 0}</span>
                </div>
            </div>

            {/* Verification List */}
            <div className="flex flex-col gap-md">
                {!verifications || verifications.length === 0 ? (
                    <div className="p-xl text-center text-on-surface-variant bg-surface-container-lowest rounded-xl border border-outline-variant/30">
                        No pending verifications.
                    </div>
                ) : verifications.map((v) => (
                    <div key={v.paymentId} className="bg-[rgba(16,20,21,0.95)] backdrop-blur-[10px] rounded-xl border-t-4 border-t-primary-container border-x border-b border-outline-variant/30 shadow-[0_4px_6px_-1px_rgba(15,23,42,0.05)] p-md flex flex-col md:flex-row items-start md:items-center justify-between gap-md relative overflow-hidden transition-all hover:shadow-[0_10px_15px_-3px_rgba(83,129,0,0.1)] hover:-translate-y-0.5">
                        <div className="flex flex-col md:flex-row gap-lg flex-1 w-full">
                            {/* Info Block */}
                            <div className="flex-1">
                                <div className="flex items-center gap-sm mb-xs">
                                    <span className="font-label-sm text-label-sm bg-primary-container/10 text-primary-container px-sm py-xs rounded-full uppercase tracking-wider">#{v.bookingCode || v.bookingId.substring(0, 8).toUpperCase()}</span>
                                    <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-high px-sm py-xs rounded">
                                        {new Date(v.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="font-body-lg text-body-lg text-on-surface font-bold">{v.customerName}</h3>
                                <div className="flex items-center gap-xs text-on-surface-variant mt-xs">
                                    <span className="material-symbols-outlined text-[16px]">phone_iphone</span>
                                    <span className="font-body-md text-body-md">{v.customerPhone || '-'}</span>
                                </div>
                            </div>
                            {/* Booking Details */}
                            <div className="flex-1 flex flex-col justify-center border-l-2 border-outline-variant/20 pl-lg">
                                <div className="flex items-center gap-sm mb-xs">
                                    <span className="material-symbols-outlined text-primary-container text-[20px]">sports_soccer</span>
                                    <span className="font-label-bold text-label-bold text-on-surface">Pitch Selection</span>
                                </div>
                                <div className="flex items-center gap-sm text-on-surface-variant">
                                    <span className="material-symbols-outlined text-[18px]">schedule</span>
                                    <span className="font-body-md text-body-md">
                                        {new Date(v.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} • {v.startTime.slice(0, 5)} - {v.endTime.slice(0, 5)}
                                    </span>
                                </div>
                            </div>
                            {/* Amount Block */}
                            <div className="flex-1 flex flex-col justify-center border-l-2 border-outline-variant/20 pl-lg">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-xs">Total Payment</span>
                                <span className="font-headline-md text-headline-md text-on-surface">Rp {(v.totalAmount || 0).toLocaleString('id-ID')}</span>
                            </div>
                        </div>
                        {/* Actions */}
                        <div className="flex flex-row md:flex-col gap-sm w-full md:w-auto mt-md md:mt-0">
                            <button
                                type="button"
                                onClick={() => setSelectedProof(getImageUrl(v.proofImageUrl || ''))}
                                className="flex-1 md:flex-none flex items-center justify-center gap-xs border border-inverse-surface text-inverse-surface hover:bg-inverse-surface hover:text-surface-container-lowest font-label-bold text-label-bold px-md py-sm rounded-lg transition-colors"
                            >
                                <span className="material-symbols-outlined text-[18px]">visibility</span>
                                Proof
                            </button>
                            <div className="flex gap-sm flex-1 md:flex-none">
                                <button
                                    onClick={() => approvePayment.mutate(v.paymentId)}
                                    disabled={approvePayment.isPending || rejectPayment.isPending}
                                    title="Approve"
                                    className="flex-1 flex items-center justify-center gap-xs bg-primary-container text-on-primary-container hover:bg-primary-fixed hover:text-on-primary-fixed font-label-bold text-label-bold px-md py-sm rounded-lg transition-colors shadow-sm"
                                >
                                    <span className="material-symbols-outlined text-[18px]">check</span>
                                </button>
                                <button
                                    onClick={() => rejectPayment.mutate({ paymentId: v.paymentId, reason: 'Manual rejection' })}
                                    disabled={approvePayment.isPending || rejectPayment.isPending}
                                    title="Reject"
                                    className="flex-1 flex items-center justify-center gap-xs border border-error text-error hover:bg-error hover:text-on-error font-label-bold text-label-bold px-md py-sm rounded-lg transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[18px]">close</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal via React State */}
            {selectedProof && (
                <div className="fixed inset-0 z-[100] bg-inverse-surface/80 backdrop-blur-sm flex items-center justify-center p-md">
                    <div className="bg-surface-container-lowest rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-outline-variant/30">
                        <div className="flex justify-between items-center p-md border-b border-outline-variant/30">
                            <h3 className="font-body-lg text-body-lg font-bold">Payment Proof</h3>
                            <button
                                type="button"
                                className="text-on-surface-variant hover:text-error transition-colors"
                                onClick={() => setSelectedProof(null)}
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <div className="p-md bg-surface-container-lowest flex justify-center">
                            <img className="max-h-[614px] object-contain rounded border border-outline-variant/30 shadow-inner" alt="Payment Proof Receipt" src={selectedProof} />
                        </div>
                        <div className="p-md bg-surface-container-low border-t border-outline-variant/30 flex justify-end gap-md">
                            <button
                                type="button"
                                className="border border-error text-error hover:bg-error hover:text-on-error font-label-bold text-label-bold px-lg py-sm rounded-lg transition-colors"
                                onClick={() => setSelectedProof(null)}
                            >
                                Reject
                            </button>
                            <button
                                type="button"
                                className="bg-primary-container text-on-primary-container hover:bg-primary-fixed hover:text-on-primary-fixed font-label-bold text-label-bold px-lg py-sm rounded-lg transition-colors shadow-sm"
                                onClick={() => setSelectedProof(null)}
                            >
                                Approve Payment
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Verification;
