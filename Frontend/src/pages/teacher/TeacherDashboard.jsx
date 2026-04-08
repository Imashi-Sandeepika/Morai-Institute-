import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { BookOpen, Users, CheckCircle, Calendar, Laptop, Server, Monitor, ChevronRight, Search, Bell, PieChart, AlertCircle, Calculator, Beaker } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const TeacherDashboard = () => {
    const { user } = useAuth();
    const [dashboardData, setDashboardData] = useState({
        totalClasses: 0,
        totalStudents: 0,
        todaysClasses: [],
        recentAnnouncements: []
    });
    const [avgPresence, setAvgPresence] = useState(98);
    const [performance, setPerformance] = useState(4.2);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Map class subject to icon
    const getClassIcon = (subject) => {
        const lowerSubject = subject?.toLowerCase() || '';
        if (lowerSubject.includes('ict') || lowerSubject.includes('computer')) {
            return Math.random() > 0.5 ? <Monitor className="text-blue-600" /> : <Laptop className="text-indigo-600" />;
        } else if (lowerSubject.includes('math')) {
            return <Calculator className="text-cyan-600" />;
        } else if (lowerSubject.includes('science')) {
            return <Beaker className="text-green-600" />;
        } else if (lowerSubject.includes('english') || lowerSubject.includes('language')) {
            return <BookOpen className="text-purple-600" />;
        }
        return <Server className="text-emerald-600" />;
    };

    // Format time from schedule object
    const formatTime = (schedule) => {
        if (typeof schedule === 'string') return schedule;
        if (Array.isArray(schedule) && schedule.length > 0) {
            return `${schedule[0]?.start || '??'} - ${schedule[0]?.end || '??'}`;
        }
        return 'Time TBA';
    };

    // Fetch dashboard data
    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await api.get('/teacher/dashboard');
                const data = response.data.data;

                // Transform todays_classes to component format
                const formattedTodaysClasses = data.todays_classes.map((classItem, idx) => ({
                    id: classItem.id,
                    name: classItem.name,
                    time: formatTime(classItem.schedule),
                    icon: getClassIcon(classItem.subject),
                    students: 35 + Math.random() * 20 // Placeholder until we fetch actual session data
                }));

                setDashboardData({
                    totalClasses: data.total_classes || 0,
                    totalStudents: data.total_students || 0,
                    todaysClasses: formattedTodaysClasses,
                    recentAnnouncements: data.recent_announcements || []
                });
            } catch (err) {
                console.error('Error fetching dashboard:', err);
                setError(err.response?.data?.message || 'Failed to load dashboard data');
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) {
            fetchDashboard();
        }
    }, [user]);

    // Show loading state
    if (loading) {
        return (
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-gray-700 font-semibold">Loading dashboard...</p>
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
                    <p className="font-semibold text-red-800">Error loading dashboard</p>
                    <p className="text-red-700 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    const { totalClasses, totalStudents, todaysClasses, recentAnnouncements } = dashboardData;

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Welcome & Quick Action Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <p className="text-[14px] text-gray-400 font-bold uppercase tracking-widest mb-1">Teacher Portal</p>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Welcome back, {user?.name || 'Mr. Amila Perera'}</h1>
                </div>
                <Link to="/teacher/classes" className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                    <Calendar size={18} /> View Full Schedule
                </Link>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-[35px] p-6 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.1)] border border-gray-50 group hover:shadow-2xl transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Users size={22} strokeWidth={2.5} />
                    </div>
                    <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Students</p>
                    <h3 className="text-3xl font-black text-gray-900">{totalStudents}</h3>
                </div>

                <Link to="/teacher/attendance" className="bg-white rounded-[35px] p-6 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.1)] border border-gray-50 group hover:shadow-2xl transition-all duration-300">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <CheckCircle size={22} strokeWidth={2.5} />
                    </div>
                    <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Avg. Presence</p>
                    <h3 className="text-3xl font-black text-gray-900">{avgPresence}%</h3>
                </Link>

                <div className="bg-white rounded-[35px] p-6 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.1)] border border-gray-50 group hover:shadow-2xl transition-all duration-300">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <BookOpen size={22} strokeWidth={2.5} />
                    </div>
                    <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Today's Classes</p>
                    <h3 className="text-3xl font-black text-gray-900">{todaysClasses.length}</h3>
                </div>

                <div className="bg-white rounded-[35px] p-6 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.1)] border border-gray-50 group hover:shadow-2xl transition-all duration-300">
                    <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <PieChart size={22} strokeWidth={2.5} />
                    </div>
                    <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Performance</p>
                    <h3 className="text-3xl font-black text-gray-900">+{performance}%</h3>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
                {/* Today's Classes List */}
                <div className="lg:col-span-4 bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                    <div className="flex justify-between items-center mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">Today's Classes</h3>
                            <span className="bg-indigo-50 text-indigo-600 text-[12px] font-black px-3 py-1 rounded-full">{todaysClasses.length} Sessions</span>
                        </div>
                        <Link to="/teacher/classes" className="text-[12px] font-black text-indigo-600 hover:underline uppercase tracking-widest">See All</Link>
                    </div>

                    <div className="space-y-4">
                        {todaysClasses.length > 0 ? (
                            todaysClasses.map((item) => (
                                <div key={item.id} className="group bg-gray-50/50 hover:bg-white p-5 rounded-[25px] border border-gray-100 flex items-center justify-between transition-all duration-300 hover:shadow-xl hover:border-transparent cursor-pointer">
                                    <div className="flex items-center gap-5">
                                        <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-gray-900 text-[17px] group-hover:text-blue-600 transition-colors">{item.name}</h4>
                                            <div className="flex items-center gap-3 mt-1.5">
                                                <span className="text-[12px] text-gray-400 font-bold flex items-center gap-1.5">
                                                    <Calendar size={14} className="text-gray-300" /> {item.time}
                                                </span>
                                                <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-full font-black uppercase tracking-tighter">
                                                    {Math.round(item.students)} Students
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                        <ChevronRight size={18} />
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <Calendar className="mx-auto text-gray-300 mb-4" size={40} />
                                <p className="text-gray-500 font-bold">No classes scheduled for today</p>
                            </div>
                        )}
                    </div>

                    <Link to="/teacher/attendance" className="w-full mt-8 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white py-5 rounded-3xl font-black text-[15px] transition-all flex items-center justify-center gap-3 group">
                        <Search size={20} className="group-hover:scale-110 transition-transform" /> Manage Student Records
                    </Link>
                </div>

                {/* Side Content: Announcements & Schedule Snapshot */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="bg-indigo-900 rounded-[40px] p-8 text-white relative overflow-hidden shadow-2xl">
                        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                        <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                            <Bell className="text-amber-400" /> Recent Announcements
                        </h3>
                        <div className="space-y-6">
                            {recentAnnouncements.length > 0 ? (
                                recentAnnouncements.map((announcement) => (
                                    <Link to="/teacher/announcements" key={announcement.id} className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/10 hover:bg-white/15 transition-all cursor-pointer group">
                                        <p className="text-amber-300 text-[10px] font-black uppercase tracking-[2px] mb-2">{announcement.class_name || 'Announcement'}</p>
                                        <h4 className="font-bold text-[14px] leading-snug">{announcement.title}</h4>
                                        <p className="text-indigo-200 text-[12px] mt-2 line-clamp-2">{announcement.body || 'No description available'}</p>
                                        <div className="mt-4 flex justify-between items-center">
                                            <span className="text-[11px] text-indigo-300 font-bold tracking-widest uppercase">Institute</span>
                                            <span className="text-[15px] transition-transform group-hover:translate-x-2">&rarr;</span>
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <Bell className="mx-auto text-white/30 mb-2" size={30} />
                                    <p className="text-indigo-200 text-sm">No announcements yet</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col items-center justify-center text-center">
                        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                            <Calendar size={40} className="text-blue-200" />
                        </div>
                        <h4 className="text-xl font-black text-gray-800 mb-2">Academic Calendar</h4>
                        <p className="text-gray-400 text-sm mb-6">Plan your lessons and track institute holidays here.</p>
                        <Link to="/teacher/classes" className="w-full py-4 border-2 border-dashed border-gray-200 rounded-3xl hover:border-blue-300 hover:bg-blue-50 text-gray-400 hover:text-blue-600 font-bold text-sm transition-all flex items-center justify-center">
                            Open Institute Calendar
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
