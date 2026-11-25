import React from 'react';
import { useSettings, useAdminUsers, useUpdateSettings } from '../../hooks/admin/use-settings';

const Settings: React.FC = () => {
    const { data: settings, isPending } = useSettings();
    const { data: admins } = useAdminUsers();
    const updateSettings = useUpdateSettings();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        updateSettings.mutate({
            facilityName: formData.get('name') as string,
            contactEmail: formData.get('email') as string,
            phone: formData.get('phone') as string,
            address: formData.get('address') as string,
            basePricePerHour: settings?.basePricePerHour || 250000,
            dpPercentage: Number(formData.get('downPaymentPercentage')),
            cancellationWindowHours: Number(formData.get('cancellationWindowHours') || 24),
            allowCancellation: settings?.allowCancellation ?? true,
        });
    };

    if (isPending) {
        return <div className="p-12 text-center text-primary-container animate-pulse">Loading settings...</div>;
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-container-max mx-auto space-y-xl pb-xl">
            <div className="flex justify-between items-end border-b border-surface-variant pb-md">
                <div>
                    <h2 className="font-headline-lg text-headline-lg text-primary-container uppercase tracking-tight m-0">Facility Settings</h2>
                    <p className="font-body-md text-body-md text-secondary mt-1 m-0">Manage core information and operational rules.</p>
                </div>
                <button type="submit" disabled={updateSettings.isPending} className="bg-surface-variant text-on-surface font-label-bold text-label-bold px-lg py-2 rounded border border-surface hover:border-primary-container transition-colors disabled:opacity-50">Save Changes</button>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
                {/* Facility Info Card */}
                <div className="col-span-12 md:col-span-8 bg-surface-container-lowest border border-surface-variant rounded-lg p-lg">
                    <h3 className="font-headline-md text-headline-md text-on-background uppercase mb-md m-0">Facility Information</h3>

                    <div className="space-y-md">
                        <div>
                            <label className="block font-label-sm text-label-sm text-secondary mb-1">Facility Name</label>
                            <input name="name" className="w-full bg-background border-b border-surface-variant border-x-0 border-t-0 text-on-background font-body-md py-2 focus:outline-none focus:border-primary-container focus:glow-active focus:ring-0 transition-all rounded-sm" type="text" defaultValue={settings?.facilityName} required />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                            <div>
                                <label className="block font-label-sm text-label-sm text-secondary mb-1">Contact Email</label>
                                <input name="email" className="w-full bg-background border-b border-surface-variant border-x-0 border-t-0 text-on-background font-body-md py-2 focus:outline-none focus:border-primary-container focus:glow-active focus:ring-0 transition-all rounded-sm" type="email" defaultValue={settings?.contactEmail || ''} required />
                            </div>
                            <div>
                                <label className="block font-label-sm text-label-sm text-secondary mb-1">Phone Number</label>
                                <input name="phone" className="w-full bg-background border-b border-surface-variant border-x-0 border-t-0 text-on-background font-body-md py-2 focus:outline-none focus:border-primary-container focus:glow-active focus:ring-0 transition-all rounded-sm" type="text" defaultValue={settings?.phone || ''} required />
                            </div>
                        </div>

                        <div>
                            <label className="block font-label-sm text-label-sm text-secondary mb-1">Physical Address</label>
                            <input name="address" className="w-full bg-background border-b border-surface-variant border-x-0 border-t-0 text-on-background font-body-md py-2 focus:outline-none focus:border-primary-container focus:glow-active focus:ring-0 transition-all rounded-sm" type="text" defaultValue={settings?.address || ''} required />
                        </div>
                    </div>
                </div>

                {/* Booking Rules Card */}
                <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-surface-variant rounded-lg p-lg">
                    <h3 className="font-headline-md text-headline-md text-on-background uppercase mb-md m-0">Booking Rules</h3>

                    <div className="space-y-md">
                        <div>
                            <label className="block font-label-sm text-label-sm text-secondary mb-1">Required Down Payment</label>
                            <div className="relative">
                                <input name="downPaymentPercentage" className="w-full bg-background border-b border-surface-variant border-x-0 border-t-0 text-on-background font-label-bold text-label-bold py-2 pr-8 focus:outline-none focus:border-primary-container focus:glow-active focus:ring-0 transition-all rounded-sm" type="number" defaultValue={settings?.dpPercentage} required min="0" max="100" />
                                <span className="absolute right-0 top-2 font-label-bold text-secondary pointer-events-none">%</span>
                            </div>
                        </div>
                        <div>
                            <label className="block font-label-sm text-label-sm text-secondary mb-1">Cancellation Window (hours)</label>
                            <div className="relative">
                                <input name="cancellationWindowHours" className="w-full bg-background border-b border-surface-variant border-x-0 border-t-0 text-on-background font-label-bold text-label-bold py-2 pr-8 focus:outline-none focus:border-primary-container focus:glow-active focus:ring-0 transition-all rounded-sm" type="number" defaultValue={settings?.cancellationWindowHours} required min="0" />
                                <span className="absolute right-0 top-2 font-label-bold text-secondary pointer-events-none">h</span>
                            </div>
                        </div>
                        <div className="pt-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input defaultChecked className="form-checkbox bg-background border-surface-variant text-primary-container focus:ring-primary-container focus:ring-offset-background focus:ring-offset-0 rounded-sm" type="checkbox" />
                                <span className="font-body-md text-body-md text-on-background">Allow Cancellation (24h)</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* User Management List */}
                <div className="col-span-12 bg-surface-container-lowest border border-surface-variant rounded-lg overflow-hidden">
                    <div className="p-lg border-b border-surface-variant flex justify-between items-center bg-surface-container">
                        <h3 className="font-headline-md text-headline-md text-on-background uppercase m-0">Admin Access</h3>
                        <button className="text-primary-container font-label-bold text-label-bold flex items-center gap-1 hover:text-surface-tint transition-colors">
                            <span className="material-symbols-outlined text-sm">add</span> Add User
                        </button>
                    </div>

                    <div className="p-md overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-secondary font-label-sm border-b border-surface-variant">
                                    <th className="pb-2 pl-2">User</th>
                                    <th className="pb-2">Role</th>
                                    <th className="pb-2">Status</th>
                                    <th className="pb-2 text-right pr-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="font-body-md">
                                {admins?.map((admin) => (
                                    <tr key={admin.id} className="border-b border-surface-container-highest hover:bg-surface-container transition-colors">
                                        <td className="py-3 pl-2 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-primary-container font-label-bold uppercase">
                                                {admin.name.substring(0, 2)}
                                            </div>
                                            <div>
                                                <div className="text-on-background leading-none">{admin.name}</div>
                                                <div className="text-secondary font-label-sm leading-tight mt-1">{admin.email}</div>
                                            </div>
                                        </td>
                                        <td className="py-3 text-on-background capitalize">{admin.role.replace('_', ' ')}</td>
                                        <td className="py-3">
                                            <span className="bg-primary-container/10 px-2 py-1 border border-primary-container/20 rounded font-label-sm text-label-sm text-primary-container">
                                                Active
                                            </span>
                                        </td>
                                        <td className="py-3 text-right pr-2">
                                            <button type="button" className="text-secondary hover:text-on-background transition-colors p-1" title="Edit Access">
                                                <span className="material-symbols-outlined text-[18px]">edit</span>
                                            </button>
                                            <button type="button" className="text-secondary hover:text-error transition-colors p-1" title="Revoke Access">
                                                <span className="material-symbols-outlined text-[18px]">person_remove</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default Settings;
