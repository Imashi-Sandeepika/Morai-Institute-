import React from 'react';
import { CreditCard, History, Upload, ChevronRight, Briefcase } from 'lucide-react';

const ParentFees = () => {
    const history = [
        {
            id: '1',
            month: 'January 2024',
            amount: 'LKR 5,500',
            status: 'PAID',
            statusColor: 'bg-emerald-100 text-emerald-600',
            iconColor: 'text-emerald-500'
        },
        {
            id: '2',
            month: 'February 2024',
            amount: 'LKR 5,500',
            status: 'UNPAID',
            statusColor: 'bg-red-100 text-red-600',
            iconColor: 'text-red-500'
        },
        {
            id: '3',
            month: 'March 2024',
            amount: 'LKR 5,500',
            status: 'PENDING',
            statusColor: 'bg-amber-100 text-amber-600',
            iconColor: 'text-amber-500'
        }
    ];

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Fee Management</h1>
                    <p className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest text-[11px]">Control and track your child's academic investments</p>
                </div>
                <div className="flex items-center gap-4 bg-gray-50 px-6 py-3 rounded-2xl border border-gray-100">
                    <Briefcase className="text-gray-400" size={18} />
                    <span className="text-[13px] font-black text-gray-600 uppercase tracking-widest">Active Billing Cycle: Q1 2026</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Total Outstanding Card */}
                <div className="lg:col-span-1">
                    <div className="bg-gradient-to-br from-gray-900 to-indigo-900 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden flex flex-col items-center">
                        <div className="absolute top-[-50px] left-[-50px] w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
                        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                            <CreditCard size={32} strokeWidth={2.5} />
                        </div>
                        <p className="text-indigo-200 text-[11px] font-black uppercase tracking-[3px] mb-2">Total Due Balance</p>
                        <h2 className="text-4xl font-black mb-1 leading-none">LKR 5,000</h2>
                        <p className="text-red-400 text-[11px] font-black uppercase tracking-widest mt-3 mb-8">Deadline: Feb 25, 2026</p>
                        
                        <button className="w-full bg-white text-indigo-900 py-4 rounded-2xl font-black text-[12px] uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3">
                            <Upload size={18} /> Submit Bank Receipt
                        </button>
                    </div>

                    <div className="mt-8 bg-blue-50/30 border border-blue-100 rounded-[35px] p-8">
                        <h4 className="font-black text-indigo-900 text-[13px] mb-4 uppercase tracking-[2px]">Bank Details</h4>
                        <div className="space-y-4">
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Account Holder</p>
                                <p className="text-[14px] font-bold text-gray-800">Morai Institute Private Limited</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bank & Branch</p>
                                <p className="text-[14px] font-bold text-gray-800">HNB Bank - Kirulapone Branch</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Account Number</p>
                                <p className="text-[16px] font-black text-indigo-600">00115544223366</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Billing History */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                        <div className="flex justify-between items-center mb-8 px-2">
                            <h3 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                                <History className="text-indigo-600" /> Payment History
                            </h3>
                            <button className="bg-gray-50 px-4 py-2 rounded-xl text-[11px] font-black text-gray-400 uppercase tracking-widest hover:text-indigo-600 transition-all">Download All</button>
                        </div>

                        <div className="space-y-4">
                            {history.map((item) => (
                                <div key={item.id} className="group bg-gray-50/50 hover:bg-white p-5 rounded-[25px] border border-gray-100 flex items-center justify-between transition-all duration-300 hover:shadow-xl hover:border-transparent cursor-pointer">
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <History className={item.iconColor} size={22} />
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-gray-900 text-[17px] group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{item.month}</h4>
                                            <p className="text-[14px] font-black text-gray-400">{item.amount}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-5">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black ${item.statusColor} uppercase tracking-widest border border-gray-100`}>
                                            {item.status}
                                        </span>
                                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                            <ChevronRight size={18} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ParentFees;
