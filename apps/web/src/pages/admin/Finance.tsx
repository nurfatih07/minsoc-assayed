import React, { useState } from 'react';
import { useFinanceMetrics, useCashFlow, useTransactions } from '../../hooks/admin/use-finance';

const Finance: React.FC = () => {
    const [period, setPeriod] = useState<"30d" | "quarter" | "ytd">("30d");
    const { data: metrics } = useFinanceMetrics();
    const { data: cashFlow } = useCashFlow(period);
    const { data: transactions } = useTransactions(10, 0);

    const getMaxHeight = () => {
        if (!cashFlow || cashFlow.length === 0) return 100;
        return Math.max(...cashFlow.map(d => d.total)) || 100;
    };
    const maxAmount = getMaxHeight();
    return (
        <div className="max-w-container-max mx-auto space-y-xl pb-24">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md">
                <div>
                    <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface m-0">Finance Overview</h2>
                    <p className="font-body-md text-secondary mt-1 m-0">Track revenue, expenses, and facility performance.</p>
                </div>
                <button className="flex items-center gap-2 bg-surface-variant text-on-surface border border-surface-variant hover:border-primary-container hover:text-primary-container py-2 px-4 rounded transition-all font-label-bold text-label-bold">
                    <span className="material-symbols-outlined text-[18px]">download</span>
                    Export Report
                </button>
            </div>

            {/* Bento Grid Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                {/* Total Income Card */}
                <div className="bg-background border border-surface-variant p-md relative overflow-hidden group hover:border-primary-container transition-colors rounded">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        <span className="material-symbols-outlined text-[64px]">account_balance_wallet</span>
                    </div>
                    <p className="font-label-sm text-label-sm text-secondary uppercase tracking-wider mb-2">Total Income (MTD)</p>
                    <div className="flex items-end gap-sm mb-4">
                        <span className="font-display-lg-mobile text-[40px] leading-none text-primary-container tracking-tight m-0">Rp {metrics?.totalIncome.toLocaleString('id-ID') || 0}</span>
                        <span className="font-label-bold text-label-bold flex items-center mb-1 text-primary-container">
                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                            N/A
                        </span>
                    </div>
                </div>

                {/* Total Expenses Card */}
                <div className="bg-background border border-surface-variant p-md relative overflow-hidden rounded">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        <span className="material-symbols-outlined text-[64px]">receipt_long</span>
                    </div>
                    <p className="font-label-sm text-label-sm text-secondary uppercase tracking-wider mb-2">Total Expenses (MTD)</p>
                    <div className="flex items-end gap-sm mb-4">
                        <span className="font-display-lg-mobile text-[40px] leading-none text-on-surface tracking-tight m-0">Rp {metrics?.totalExpenses.toLocaleString('id-ID') || 0}</span>
                        <span className="font-label-bold text-label-bold flex items-center mb-1 text-on-surface-variant">
                            <span className="material-symbols-outlined text-[14px]">trending_flat</span>
                            N/A
                        </span>
                    </div>
                </div>

                {/* Net Profit Card */}
                <div className="bg-surface-container-high border border-surface-variant p-md relative overflow-hidden rounded">
                    <div className="absolute top-0 right-0 p-3 opacity-5">
                        <span className="material-symbols-outlined text-[64px]">savings</span>
                    </div>
                    <p className="font-label-sm text-label-sm text-secondary uppercase tracking-wider mb-2">Net Profit</p>
                    <div className="flex items-end gap-sm mb-4">
                        <span className="font-display-lg-mobile text-[40px] leading-none text-primary-container tracking-tight m-0">Rp {metrics?.netProfit.toLocaleString('id-ID') || 0}</span>
                    </div>
                    <div className="flex justify-between items-center text-label-sm font-label-sm">
                        <span className="text-secondary">Margin: {Number(metrics?.margin || 0).toFixed(1)}%</span>
                        <span className="text-primary-container">Target: Rp 25jt</span>
                    </div>
                </div>
            </div>

            {/* Main Content Area: Tabs & Data */}
            <div className="bg-background border border-surface-variant rounded overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-surface-variant overflow-x-auto">
                    <button className="px-lg py-4 font-label-bold text-label-bold uppercase tracking-wider text-primary-container border-b-2 border-primary-container bg-surface-container-low transition-colors whitespace-nowrap">
                        Income
                    </button>
                    <button className="px-lg py-4 font-label-bold text-label-bold uppercase tracking-wider text-secondary hover:text-on-surface hover:bg-surface-container-lowest transition-colors whitespace-nowrap">
                        Expenses
                    </button>
                    <button className="px-lg py-4 font-label-bold text-label-bold uppercase tracking-wider text-secondary hover:text-on-surface hover:bg-surface-container-lowest transition-colors whitespace-nowrap">
                        Reports
                    </button>
                </div>

                <div className="p-lg grid grid-cols-1 lg:grid-cols-3 gap-lg">
                    {/* Chart Area */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-headline-md text-headline-md uppercase text-on-surface m-0">Cash Flow Trend</h3>
                            <select
                                value={period}
                                onChange={(e) => setPeriod(e.target.value as any)}
                                className="bg-surface-container border-b border-surface-variant text-label-sm font-label-sm text-on-surface focus:border-primary-container focus:ring-0 py-1 pl-2 pr-8 cursor-pointer outline-none rounded-t-sm"
                            >
                                <option value="30d">Last 30 Days</option>
                                <option value="quarter">This Quarter</option>
                                <option value="ytd">Year to Date</option>
                            </select>
                        </div>

                        <div className="w-full h-64 bg-surface-container-lowest border border-surface-variant relative overflow-hidden flex items-end p-4 gap-2 rounded">
                            {/* Faux Bar Chart for visual representation */}
                            <div className="w-full h-full flex items-end justify-between gap-1 opacity-80">
                                {cashFlow?.map((day, idx) => (
                                    <div key={idx} className="w-full bg-primary-container/20 hover:bg-primary-container/40 transition-colors relative group rounded-t-sm" style={{ height: `${(day.total / maxAmount) * 100}%` }}>
                                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-label-sm hidden group-hover:block text-primary-container z-10 bg-surface px-1 border border-primary-container whitespace-nowrap">
                                            Rp {day.total.toLocaleString('id-ID')}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Horizontal Line Overlay */}
                            <div className="absolute bottom-16 left-0 right-0 border-b border-dashed border-outline-variant/50 pointer-events-none"></div>
                            <div className="absolute bottom-32 left-0 right-0 border-b border-dashed border-outline-variant/30 pointer-events-none"></div>
                        </div>
                    </div>

                    {/* Breakdown & Status */}
                    <div className="space-y-4">
                        <h3 className="font-headline-md text-headline-md uppercase text-on-surface m-0">Revenue Sources</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center border-b border-surface-variant pb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-primary-container rounded-sm"></div>
                                    <span className="font-label-bold text-label-bold text-secondary">Pitch Rentals</span>
                                </div>
                                <span className="font-label-bold text-label-bold text-on-surface">65%</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-surface-variant pb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-outline rounded-sm"></div>
                                    <span className="font-label-bold text-label-bold text-secondary">Tournaments</span>
                                </div>
                                <span className="font-label-bold text-label-bold text-on-surface">20%</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-surface-variant pb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
                                    <span className="font-label-bold text-label-bold text-secondary">Equipment Hire</span>
                                </div>
                                <span className="font-label-bold text-label-bold text-on-surface">10%</span>
                            </div>
                            <div className="flex justify-between items-center pb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-surface-container-highest rounded-sm"></div>
                                    <span className="font-label-bold text-label-bold text-secondary">Cafeteria</span>
                                </div>
                                <span className="font-label-bold text-label-bold text-on-surface">5%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Transactions Table */}
                <div className="p-lg pt-0 mt-8">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface m-0">Recent Transactions</h3>
                        <button className="text-primary-container hover:text-primary font-label-md text-label-md">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-surface-variant text-secondary font-label-md text-label-md">
                                    <th className="py-2 px-4 uppercase tracking-wider font-normal">Date</th>
                                    <th className="py-2 px-4 uppercase tracking-wider font-normal">Description</th>
                                    <th className="py-2 px-4 uppercase tracking-wider font-normal">Category</th>
                                    <th className="py-2 px-4 uppercase tracking-wider font-normal text-right">Amount</th>
                                    <th className="py-2 px-4 uppercase tracking-wider font-normal">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-body-md font-body-md">
                                {(!transactions || transactions.length === 0) ? (
                                    <tr>
                                        <td colSpan={5} className="py-4 text-center text-secondary">No transactions found.</td>
                                    </tr>
                                ) : transactions.map((tx) => (
                                    <tr key={tx.id} className="border-b border-surface-variant/50 hover:bg-surface-container/30 transition-colors">
                                        <td className="py-3 px-4 text-on-surface">{new Date(tx.createdAt).toLocaleDateString()}</td>
                                        <td className="py-3 px-4 text-on-surface font-label-bold">{tx.description}</td>
                                        <td className="py-3 px-4 text-secondary">{tx.category}</td>
                                        <td className={`py-3 px-4 text-right font-label-bold ${tx.type === 'income' ? 'text-primary-container' : 'text-error'}`}>
                                            {tx.type === 'income' ? '+' : '-'}Rp {tx.amount.toLocaleString('id-ID')}
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="bg-primary-container/10 text-primary-container border border-primary-container/30 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-bold">
                                                Completed
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Finance;
