import React, { useState, useEffect } from 'react';
import { Calendar, ChevronRight, Clock, Monitor, Laptop, Server, ChevronLeft, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const TeacherClasses = () => {
    const { user } = useAuth();
    const [viewMode, setViewMode] = useState('Day');
    const [selectedDate, setSelectedDate] = useState(new Date().getDate());
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dates = Array.from({ length: 28 }, (_, i) => i + 1);
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Fetch teacher's classes
    useEffect(() => {
        const fetchClasses = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await api.get('/teacher/classes');
                const classList = response.data.data || [];
                
                // Transform backend data to include icons based on subject
                const transformedClasses = classList.map((classItem) => ({
                    id: classItem.id,
                    name: classItem.name,
                    subject: classItem.subject,
                    schedule: classItem.schedule,
                    totalStudents: classItem.total_students,
                    time: formatScheduleTime(classItem.schedule),
                    icon: getSubjectIcon(classItem.subject)
                }));
                
                setClasses(transformedClasses);
            } catch (err) {
                console.error('Error fetching classes:', err);
                setError(err.response?.data?.message || 'Failed to load classes');
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) {
            fetchClasses();
        }
    }, [user]);

    // Get icon based on subject
    const getSubjectIcon = (subject) => {
        const lowerSubject = subject?.toLowerCase() || '';
        if (lowerSubject.includes('ict') || lowerSubject.includes('computer')) {
            return Math.random() > 0.5 ? 
                <Monitor className="text-blue-600" /> : 
                <Laptop className="text-indigo-600" />;
        } else if (lowerSubject.includes('science')) {
            return <Server className="text-emerald-600" />;
        }
        return <Monitor className="text-blue-600" />;
    };

    // Format schedule time
    const formatScheduleTime = (schedule) => {
        if (typeof schedule === 'string') return schedule;
        if (Array.isArray(schedule) && schedule.length > 0) {
            return `${schedule[0]?.start || 'TBA'} - ${schedule[0]?.end || 'TBA'}`;
        }
        return 'Time TBA';
    };

    // Filter classes for selected date
    const getClassesForDate = () => {
        return classes.filter((classItem) => {
            if (!classItem.schedule) return false;
            if (typeof classItem.schedule === 'string') return true;
            if (Array.isArray(classItem.schedule) && classItem.schedule.length > 0) return true;
            return false;
        });
    };

    // Show loading state
    if (loading) {
        return (
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-gray-700 font-semibold">Loading classes...</p>
                </div>
            </div>
        );
    }

    // Show error state
    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 mb-8">
                <AlertCircle className="text-red-500 shrink-0 mt-1" size={20} />
                <div>
                    <p className="font-semibold text-red-800">Error loading classes</p>
                    <p className="text-red-700 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    const classesForSelectedDate = getClassesForDate();

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Academic Schedule</h1>
                    <p className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest text-[11px]">Manage your teaching sessions and times</p>
                </div>
                <div className="bg-gray-100/50 p-1.5 rounded-2xl flex gap-1 border border-gray-100">
                    {['Day', 'Week', 'Month'].map((mode) => (
                        <button
                            key={mode}
                            onClick={() => setViewMode(mode)}
                            className={`px-6 py-2.5 rounded-xl font-black text-[12px] uppercase tracking-widest transition-all ${viewMode === mode ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            {mode}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Calendar Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-lg font-black text-gray-900">{new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
                            <div className="flex gap-2 text-gray-400">
                                <ChevronLeft size={20} className="hover:text-blue-600 cursor-pointer" />
                                <ChevronRight size={20} className="hover:text-blue-600 cursor-pointer" />
                            </div>
                        </div>

                        <div className="grid grid-cols-7 gap-1 mb-4">
                            {days.map(day => (
                                <div key={day} className="text-center text-[10px] font-black text-gray-400 uppercase tracking-widest py-2">
                                    {day}
                                </div>
                            ))}
                            {dates.map(date => (
                                <button
                                    key={date}
                                    onClick={() => setSelectedDate(date)}
                                    className={`aspect-square flex items-center justify-center rounded-2xl text-sm font-bold transition-all ${selectedDate === date ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-600 hover:bg-gray-50'}`}
                                >
                                    {date}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Classes for selected date */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 relative overflow-hidden">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                                <Calendar className="text-blue-600" /> Planned Sessions
                            </h3>
                            <span className="bg-blue-50 text-blue-600 text-[11px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                                {classesForSelectedDate.length} {classesForSelectedDate.length === 1 ? 'Class' : 'Classes'} Today
                            </span>
                        </div>

                        <div className="space-y-6 relative z-10">
                            {classesForSelectedDate.length > 0 ? (
                                classesForSelectedDate.map((item) => (
                                <div key={item.id} className="group bg-gray-50/50 hover:bg-white p-6 rounded-[30px] border border-gray-100 flex items-center justify-between transition-all duration-300 hover:shadow-2xl hover:border-transparent cursor-pointer">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-gray-900 text-[20px] mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{item.name}</h4>
                                            <div className="flex items-center gap-2 text-gray-400">
                                                <Clock size={16} />
                                                <span className="text-[14px] font-bold">{item.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-all">
                                        <ChevronRight size={24} />
                                    </button>
                                </div>
                            ))
                            ) : (
                                <div className="text-center py-12">
                                    <Calendar className="mx-auto text-gray-300 mb-4" size={40} />
                                    <p className="text-gray-500 font-bold">No classes scheduled for this date</p>
                                </div>
                            )}
                            
                            <button className="w-full py-5 border-2 border-dashed border-gray-200 rounded-[30px] text-gray-400 font-black uppercase text-[12px] tracking-[2px] transition-all hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 flex items-center justify-center gap-3">
                                <Monitor size={18} /> Add Extra Session
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherClasses;
