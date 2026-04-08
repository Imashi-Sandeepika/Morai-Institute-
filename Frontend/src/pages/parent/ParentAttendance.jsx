import React from 'react';
import { Calendar, ChevronLeft, ChevronRight, TrendingUp, CheckCircle, XCircle, AlertCircle, Heart } from 'lucide-react';

const ParentAttendance = () => {
    // Mock calendar days
    const calendarDays = [
        { day: 'Mo', date: '' }, { day: 'Tu', date: '' }, { day: 'We', date: '' }, { day: 'Th', date: '' }, { day: 'Fr', date: '' }, { day: 'Sa', date: '' }, { day: 'Su', date: '' },
        { date: '1', status: 'present' }, { date: '2', status: 'present' }, { date: '3', status: 'absent' }, { date: '4', status: 'present' }, { date: '5', status: 'present' }, { date: '6', status: 'present' }, { date: '7', status: 'late' },
        { date: '8', status: 'present' }, { date: '9', status: 'present' }, { date: '10', status: 'present' }, { date: '11', status: 'present' }, { date: '12', status: 'present' }, { date: '13', status: 'absent' }, { date: '14', status: 'present' },
        { date: '15', status: 'present' }, { date: '16', status: 'present' }, { date: '17', status: 'present' }, { date: '18', status: 'present' }, { date: '19', status: 'present' }, { date: '20', status: 'late' }, { date: '21', status: 'present' },
        { date: '22', status: 'present' }, { date: '23', status: 'present' }, { date: '24', status: 'present' }, { date: '25', status: 'present' }, { date: '26', status: 'present' }, { date: '27', status: 'present' }, { date: '28', status: 'present' }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'present': return 'bg-emerald-500';
            case 'absent': return 'bg-red-500';
            case 'late': return 'bg-amber-500';
            default: return 'bg-transparent';
        }
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Child's Attendance</h1>
                    <div className="flex items-center gap-3 mt-2">
                        <Heart className="text-emerald-500" size={20} fill="currentColor" />
                        <p className="text-gray-500 font-bold text-sm tracking-tight">Monitoring: <span className="text-gray-900 uppercase">Pasan Weerakodi</span></p>
                    </div>
                </div>
                <div className="bg-white border-2 border-gray-100 rounded-[30px] px-8 py-5 flex items-center gap-8 shadow-sm">
                    <div className="text-center">
                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Success Rate</p>
                        <h2 className="text-3xl font-black text-gray-900">80%</h2>
                    </div>
                    <div className="w-px h-12 bg-gray-100"></div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">February</p>
                            <p className="text-[12px] font-bold text-emerald-600">Healthy status</p>
                        </div>
                        <TrendingUp size={24} className="text-emerald-500" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Detailed Calendar View */}
                <div className="lg:col-span-2 bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                    <div className="flex justify-between items-center mb-8 px-4">
                        <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Academic Calendar</h3>
                        <div className="flex gap-3">
                            <button className="p-2.5 rounded-2xl bg-gray-50 text-gray-400 hover:bg-gray-100 transition-all"><ChevronLeft size={20} /></button>
                            <button className="p-2.5 rounded-2xl bg-gray-50 text-gray-400 hover:bg-gray-100 transition-all"><ChevronRight size={20} /></button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-y-6">
                        {calendarDays.map((item, index) => (
                            <div key={index} className="flex flex-col items-center justify-center relative group">
                                {item.day ? (
                                    <span className="text-[11px] font-black text-gray-300 uppercase tracking-widest mb-4">{item.day}</span>
                                ) : (
                                    <>
                                        <span className={`text-[15px] font-black ${item.date === '21' ? 'text-indigo-600 underline decoration-2' : 'text-gray-600'} group-hover:scale-110 transition-transform cursor-default mb-2`}>
                                            {item.date}
                                        </span>
                                        {item.status && (
                                            <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(item.status)} shadow-sm`}></div>
                                        )}
                                    </>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-50 flex justify-center gap-8">
                        <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-200"></div>
                            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Present</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-200"></div>
                            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Absent</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm shadow-amber-200"></div>
                            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Late Arrival</span>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-8">
                    <div className="bg-indigo-900 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                        <h3 className="text-lg font-black mb-6 flex items-center gap-3">
                            Summary Data
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/10">
                                <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest mb-1">Present</p>
                                <p className="text-3xl font-black text-emerald-400">22</p>
                                <p className="text-[10px] text-white/50 font-bold mt-1">Total Days</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/10">
                                <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest mb-1">Absent</p>
                                <p className="text-3xl font-black text-red-500">2</p>
                                <p className="text-[10px] text-white/50 font-bold mt-1">Missed Days</p>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all">
                            Request Full History CSV
                        </button>
                    </div>

                    <div className="bg-amber-50 rounded-[35px] p-6 flex flex-col items-center text-center border-2 border-dashed border-amber-200">
                        <AlertCircle size={40} className="text-amber-500 mb-3" />
                        <h4 className="font-black text-amber-800 text-[14px] uppercase tracking-widest">Attendance Policy</h4>
                        <p className="text-[11px] text-amber-600/70 font-bold mt-2 leading-relaxed px-4 uppercase">
                            Minimum 80% attendance is required for exams. Please contact the class teacher for medical leaves.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ParentAttendance;
