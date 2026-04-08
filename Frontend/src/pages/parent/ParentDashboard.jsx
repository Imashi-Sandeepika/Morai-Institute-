import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Calendar, CreditCard, Users, BookOpen, Clock, Heart, Bell, ShieldCheck, ChevronRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const ParentDashboard = () => {
    const { user } = useAuth();

    const classes = [
        {
            id: '1',
            name: 'A/L Combined Mathematics',
            teacher: 'Mr. Kamal Silva',
            hours: '4 hours/week',
            students: '824 Students',
            schedule: 'Monday & Thursday',
            price: 'Rs. 2,500/month',
            icon: <BookOpen className="text-blue-600" />,
            bgColor: 'bg-blue-50'
        },
        {
            id: '2',
            name: 'AS Physics',
            teacher: 'Mr. Amith Perera',
            hours: '4 hours/week',
            students: '224 Students',
            schedule: 'Wednesday & Saturday',
            price: 'Rs. 3,500/month',
            icon: <ShieldCheck className="text-purple-600" />,
            bgColor: 'bg-purple-50'
        },
    ];

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Parent Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Parent Portal</h1>
                    <div className="flex items-center gap-3 mt-2">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                            <Heart className="text-emerald-600" size={18} fill="currentColor" />
                        </div>
                        <p className="text-gray-500 font-bold text-sm">Monitoring: <span className="text-gray-900">Pasan Weerakodi</span></p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/parent/notifications" className="bg-white border-2 border-gray-100 p-3.5 rounded-2xl hover:bg-gray-50 transition-all text-gray-400 relative">
                        <Bell size={22} />
                        <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                    </Link>
                    <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-500/20 hover:scale-105 transition-all">
                        Contact Support
                    </button>
                </div>
            </div>

            {/* Child Status Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Link to="/parent/attendance" className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 group hover:shadow-2xl transition-all duration-300">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
                                <Calendar size={22} strokeWidth={2.5} />
                            </div>
                            <div>
                                <h4 className="font-black text-gray-900 uppercase text-[12px] tracking-widest">Child's Attendance</h4>
                                <p className="text-emerald-500 font-black text-sm">Excellent Status</p>
                            </div>
                        </div>
                        <span className="text-4xl font-black text-gray-900">81%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                        <div className="bg-purple-500 h-full rounded-full transition-all duration-1000" style={{ width: '81%' }}></div>
                    </div>
                    <p className="mt-4 text-[11px] text-gray-400 font-bold uppercase tracking-widest">Last marked: Today, 8:15 AM</p>
                </Link>

                <Link to="/parent/fees" className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 group hover:shadow-2xl transition-all duration-300">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                                <CreditCard size={22} strokeWidth={2.5} />
                            </div>
                            <div>
                                <h4 className="font-black text-gray-900 uppercase text-[12px] tracking-widest">Child's Fees</h4>
                                <p className="text-red-500 font-extrabold text-sm uppercase tracking-tighter">Action Required</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-4xl font-black text-red-600">1</span>
                            <span className="text-[12px] font-black text-gray-400 uppercase block leading-none">Pending</span>
                        </div>
                    </div>
                    <div className="w-full py-4 bg-red-50 text-red-600 rounded-2xl font-black text-[13px] uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm flex items-center justify-center">
                        Pay pending fees now &rarr;
                    </div>
                </Link>
            </div>

            {/* Child's Classes List */}
            <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Child's Classes</h3>
                        <span className="bg-blue-50 text-blue-600 text-[12px] font-black px-3 py-1 rounded-full">{classes.length} Courses</span>
                    </div>
                    <Link to="/parent/attendance" className="text-[12px] font-black text-blue-600 hover:underline uppercase tracking-widest">Detail Report</Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {classes.map((item) => (
                        <Link to={`/parent/classes/${item.id}`} key={item.id} className="group bg-gray-50/50 hover:bg-white p-6 rounded-[30px] border border-gray-100 flex flex-col transition-all duration-300 hover:shadow-2xl hover:border-transparent cursor-pointer">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-5">
                                    <div className={`w-14 h-14 ${item.bgColor} rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-gray-900 text-[17px] group-hover:text-blue-600 transition-colors uppercase tracking-tight">{item.name}</h4>
                                        <p className="text-[13px] font-bold text-gray-400">{item.teacher}</p>
                                    </div>
                                </div>
                                <div className="bg-white px-3 py-1 rounded-xl text-[11px] font-black text-blue-600 shadow-sm border border-gray-100 uppercase tracking-tighter">
                                    Enrolled
                                </div>
                            </div>

                            <div className="flex gap-3 mb-6">
                                <div className="bg-white px-3 py-1.5 rounded-xl border border-gray-100 flex items-center gap-2 text-[11px] font-bold text-gray-600 shadow-sm">
                                    <Clock size={12} className="text-purple-500" />
                                    {item.hours}
                                </div>
                                <div className="bg-white px-3 py-1.5 rounded-xl border border-gray-100 flex items-center gap-2 text-[11px] font-bold text-gray-600 shadow-sm">
                                    <Users size={12} className="text-blue-500" />
                                    {item.students}
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-5 border-t border-gray-100 mt-auto">
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[2px] mb-1">Schedule</span>
                                    <span className="text-[12px] font-bold text-gray-700">{item.schedule}</span>
                                </div>
                                <div className="text-right flex flex-col items-end">
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[2px] mb-1">Monthly Fee</span>
                                    <span className="text-[16px] font-black text-indigo-600">{item.price}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ParentDashboard;
