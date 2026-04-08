import React, { useState, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Info, TrendingUp, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const StudentAttendance = () => {
    const { user } = useAuth();
    const [currentDate, setCurrentDate] = useState(new Date(2026, 1)); // February 2026
    const [selectedMonth, setSelectedMonth] = useState('February 2026');
    const [attendanceData, setAttendanceData] = useState({});
    const [stats, setStats] = useState({
        total_classes: 0,
        present_days: 0,
        absent_days: 0,
        late_arrivals: 0,
        percentage: 0
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const dates = Array.from({ length: 28 }, (_, i) => i + 1);

    // Fetch attendance data from backend
    useEffect(() => {
        if (!user?.id) return;

        const fetchAttendanceData = async () => {
            try {
                setLoading(true);
                setError(null);
                const month = currentDate.getMonth() + 1;
                const year = currentDate.getFullYear();

                const response = await api.get(`/attendance/student/${user.id}/monthly`, {
                    params: { month, year }
                });

                // Convert response to attendance data format
                const newAttendanceData = {};
                let presentCount = 0;
                let absentCount = 0;

                response.data.data.forEach((record) => {
                    newAttendanceData[record.day] = record.status === 'present' ? 1 : 2;
                    if (record.status === 'present') {
                        presentCount++;
                    } else {
                        absentCount++;
                    }
                });

                setAttendanceData(newAttendanceData);

                // Calculate stats
                const totalClasses = presentCount + absentCount;
                const percentage = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0;

                setStats({
                    total_classes: totalClasses,
                    present_days: presentCount,
                    absent_days: absentCount,
                    late_arrivals: 0,
                    percentage: percentage
                });
            } catch (err) {
                console.error('Error fetching attendance:', err);
                setError(err.response?.data?.message || 'Failed to load attendance data');
            } finally {
                setLoading(false);
            }
        };

        fetchAttendanceData();
    }, [user, currentDate]);

    // Handle month navigation
    const handlePrevMonth = () => {
        const newDate = new Date(currentDate);
        newDate.setMonth(newDate.getMonth() - 1);
        setCurrentDate(newDate);
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        setSelectedMonth(`${monthNames[newDate.getMonth()]} ${newDate.getFullYear()}`);
    };

    const handleNextMonth = () => {
        const newDate = new Date(currentDate);
        newDate.setMonth(newDate.getMonth() + 1);
        setCurrentDate(newDate);
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        setSelectedMonth(`${monthNames[newDate.getMonth()]} ${newDate.getFullYear()}`);
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 1: return 'bg-emerald-500 text-white';
            case 2: return 'bg-red-500 text-white';
            case 3: return 'bg-amber-500 text-white';
            default: return 'bg-transparent text-gray-700 hover:bg-gray-100';
        }
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Loading State */}
            {loading && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin"></div>
                        <p className="text-gray-700 font-semibold">Loading attendance data...</p>
                    </div>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="text-red-500 shrink-0 mt-1" size={20} />
                    <div>
                        <p className="font-semibold text-red-800">Error loading attendance</p>
                        <p className="text-red-700 text-sm">{error}</p>
                    </div>
                </div>
            )}
            {/* Header section Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Attendance Record</h1>
                    <p className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest text-[11px]">Personal academic presence tracking</p>
                </div>
                <div className="bg-emerald-500 text-white px-8 py-5 rounded-[30px] flex items-center gap-6 shadow-xl shadow-emerald-500/20">
                    <div>
                        <p className="text-emerald-100 text-[10px] uppercase font-black tracking-widest">Monthly Status</p>
                        <h2 className="text-3xl font-black">{stats.percentage}%</h2>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                        <TrendingUp size={24} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Calendar View */}
                <div className="lg:col-span-2 bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-black text-gray-900">{selectedMonth}</h3>
                        <div className="flex gap-2">
                            <button 
                                onClick={handlePrevMonth}
                                className="p-2 rounded-xl bg-gray-50 text-gray-400 hover:bg-gray-100 transition-all"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button 
                                onClick={handleNextMonth}
                                className="p-2 rounded-xl bg-gray-50 text-gray-400 hover:bg-gray-100 transition-all"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-2 mb-4">
                        {days.map((day, idx) => (
                            <div key={idx} className="text-center text-[11px] font-black text-gray-400 uppercase tracking-widest py-2">
                                {day}
                            </div>
                        ))}
                        {dates.map((date) => {
                            const status = attendanceData[date] || 0;
                            return (
                                <div key={date} className="aspect-square flex flex-col items-center justify-center relative group">
                                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-bold transition-all ${getStatusStyles(status)} shadow-sm group-hover:scale-110 cursor-default`}>
                                        {date}
                                    </div>
                                    {status === 3 && <div className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full border-2 border-white"></div>}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                            <span className="text-[11px] font-black text-gray-400 uppercase">Present</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <span className="text-[11px] font-black text-gray-400 uppercase">Absent</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                            <span className="text-[11px] font-black text-gray-400 uppercase">Late</span>
                        </div>
                    </div>
                </div>

                {/* Legend & Info Sidebar */}
                <div className="space-y-6">
                    <div className="bg-indigo-900 rounded-[40px] p-8 text-white relative overflow-hidden">
                        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                        <h3 className="text-lg font-black mb-6 flex items-center gap-3">
                            <Calendar className="text-indigo-300" /> Stats Breakdown
                        </h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b border-white/10">
                                <p className="text-indigo-200 font-bold text-sm">Total Classes</p>
                                <p className="font-black">{stats.total_classes} Sessions</p>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-white/10">
                                <p className="text-indigo-200 font-bold text-sm">Present Days</p>
                                <p className="text-emerald-400 font-black">{stats.present_days} Days</p>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-white/10">
                                <p className="text-indigo-200 font-bold text-sm">Total Absent</p>
                                <p className="text-red-400 font-black">{stats.absent_days} Days</p>
                            </div>
                            <div className="flex justify-between items-center py-3">
                                <p className="text-indigo-200 font-bold text-sm">Late arrivals</p>
                                <p className="text-amber-400 font-black">{stats.late_arrivals} Days</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6 flex items-start gap-4">
                        <Info className="text-blue-500 shrink-0" size={20} />
                        <p className="text-[12px] font-bold text-blue-800 leading-relaxed uppercase tracking-tight">
                            Attendance is updated daily by the respective faculty members by 6:00 PM. Contact admin for corrections.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentAttendance;
