import React from 'react';
import { Bell, CreditCard, Info, Calendar, FileText, ChevronRight,Trash2, ShieldCheck, Heart } from 'lucide-react';

const ParentNotifications = () => {
    const messages = [
        {
            id: '1',
            title: 'Fee Reminder',
            message: 'Your child’s (Pasan Weerakodi) February fee remains pending. Payment is required before the 25th.',
            date: '2024.2.12',
            icon: <CreditCard className="text-amber-500" />,
            bgColor: 'bg-amber-50 border-amber-100 shadow-amber-500/10'
        },
        {
            id: '2',
            title: 'School Notice',
            message: 'The institute will be closed for a public holiday on March 1st. Regular classes resume Monday.',
            date: '2024.2.10',
            icon: <Bell className="text-blue-500" />,
            bgColor: 'bg-blue-50 border-blue-100 shadow-blue-500/10'
        },
        {
            id: '3',
            title: 'Attendance Alert',
            message: 'Your child was marked as late/absent today. Please review the attendance history.',
            date: '2025.1.5',
            icon: <ShieldCheck className="text-red-500" />,
            bgColor: 'bg-red-50 border-red-100 shadow-red-500/10'
        },
        {
            id: '4',
            title: 'Exam Schedule',
            message: 'Term-end examination schedule has been released. Please download it from the reports section.',
            date: '2025.1.1',
            icon: <Bell className="text-indigo-500" />,
            bgColor: 'bg-indigo-50 border-indigo-100 shadow-indigo-500/10'
        }
    ];

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Parent Notifications</h1>
                    <div className="flex items-center gap-3 mt-2">
                        <Heart className="text-emerald-500" size={18} fill="currentColor" />
                        <p className="text-gray-500 font-bold text-sm tracking-tight text-[11px] uppercase tracking-widest">STAY INFORMED ABOUT ALL UPDATES</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-gray-50 px-6 py-3 rounded-2xl border border-gray-100">
                    <ShieldCheck className="text-gray-400" size={18} />
                    <span className="text-[13px] font-black text-gray-600 uppercase tracking-widest">Last Check: Just Now</span>
                </div>
            </div>

            <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 max-w-4xl mx-auto flex flex-col items-center">
                 <div className="w-full space-y-6">
                    {messages.map((item) => (
                        <div key={item.id} className={`group ${item.bgColor} p-6 rounded-[30px] border-2 flex items-center justify-between transition-all duration-300 hover:shadow-xl hover:border-transparent cursor-pointer overflow-hidden relative`}>
                            <div className="absolute top-[-20%] left-[-10%] w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                            <div className="flex items-center gap-8 relative z-10 w-full">
                                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="font-extrabold text-gray-900 text-[18px] uppercase tracking-tight">{item.title}</h4>
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.date}</span>
                                    </div>
                                    <p className="text-[14px] font-bold text-gray-600 leading-relaxed pr-10">{item.message}</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                                    <ChevronRight size={20} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                <button className="mt-10 px-8 py-4 border-2 border-dashed border-gray-200 rounded-[25px] text-gray-400 font-black uppercase text-[12px] tracking-widest hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                    Load More Notifications
                </button>
            </div>
        </div>
    );
};

export default ParentNotifications;
