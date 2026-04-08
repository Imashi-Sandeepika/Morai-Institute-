import React, { useState, useEffect } from 'react';
import { Bell, CreditCard, Info, Calendar, FileText, ChevronRight, Trash2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const StudentNotifications = () => {
    
    const { user } = useAuth();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getNotificationType = (title) => {
        const lowerTitle = title.toLowerCase();
        if (lowerTitle.includes('fee') || lowerTitle.includes('payment')) {
            return { type: 'Fee Reminder', icon: <CreditCard className="text-red-600" />, color: 'bg-red-50 border-red-100 shadow-red-500/10' };
        } else if (lowerTitle.includes('exam') || lowerTitle.includes('test')) {
            return { type: 'Exam Schedule', icon: <FileText className="text-indigo-600" />, color: 'bg-indigo-50 border-indigo-100 shadow-indigo-500/10' };
        } else if (lowerTitle.includes('absent') || lowerTitle.includes('attendance')) {
            return { type: 'Attendance Alert', icon: <Calendar className="text-amber-600" />, color: 'bg-amber-50 border-amber-100 shadow-amber-500/10' };
        } else {
            return { type: 'School Notice', icon: <Info className="text-blue-600" />, color: 'bg-blue-50 border-blue-100 shadow-blue-500/10' };
        }
    };
    // Fetch announcements from backend
    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await api.get('/announcements');
                const announcementsData = response.data.data || [];

                const transformedNotifications = announcementsData.map((announcement) => {
                    const typeInfo = getNotificationType(announcement.title);
                    const date = new Date(announcement.created_at);
                    const formattedDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

                    return {
                        id: announcement.id,
                        type: typeInfo.type,
                        message: announcement.body,
                        date: formattedDate,
                        icon: typeInfo.icon,
                        color: typeInfo.color
                    };
                }).sort((a, b) => new Date(b.date) - new Date(a.date));

                setNotifications(transformedNotifications);
            } catch (err) {
                console.error('Error fetching notifications:', err);
                setError(err.response?.data?.message || 'Failed to load notifications');
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) {
            fetchNotifications();
        }
    }, [user]);

    const handleArchive = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            {loading && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                        <p className="text-gray-700 font-semibold">Loading notifications...</p>
                    </div>
                </div>
            )}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="text-red-500 shrink-0 mt-1" size={20} />
                    <div>
                        <p className="font-semibold text-red-800">Error loading notifications</p>
                        <p className="text-red-700 text-sm">{error}</p>
                    </div>
                </div>
            )}
            {!loading && !error && (
                <>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">System Notifications</h1>
                        <p className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest text-[11px]">Stay updated with all institute activities</p>
                    </div>

                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 max-w-4xl mx-auto overflow-hidden relative">
                        <div className="flex justify-between items-center mb-10 px-2">
                            <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                                <Bell className="text-blue-600" /> Recent Updates
                            </h3>
                            <div className="flex gap-4">
                                <button className="text-[11px] font-black text-blue-600 uppercase tracking-widest hover:underline underline-offset-4">Read All</button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {notifications.length === 0 ? (
                                <div className="text-center py-12">
                                    <Bell className="mx-auto text-gray-300 mb-4" size={40} />
                                    <p className="text-gray-500 font-bold">No notifications yet</p>
                                </div>
                            ) : (
                                notifications.map((item) => (
                                    <div key={item.id} className={`group ${item.color} p-6 rounded-[30px] border-2 flex items-center justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-transparent cursor-pointer relative overflow-hidden`}>
                                        <div className="absolute top-[-10px] right-[-10px] w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
                                        <div className="flex items-center gap-6 relative z-10">
                                            <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:rotate-6 transition-transform">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <h4 className="font-extrabold text-gray-900 text-[18px] mb-1 uppercase tracking-tight">{item.type}</h4>
                                                <p className="text-[14px] font-bold text-gray-600 leading-tight pr-8">{item.message}</p>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">{item.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6 relative z-10">
                                            <button onClick={() => handleArchive(item.id)} className="p-3 bg-white text-gray-400 rounded-2xl shadow-sm text-[12px] font-black uppercase tracking-widest hover:bg-gray-100 hover:text-gray-900 transition-all opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0">
                                                Archive
                                            </button>
                                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                                <ChevronRight size={18} />
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default StudentNotifications;
