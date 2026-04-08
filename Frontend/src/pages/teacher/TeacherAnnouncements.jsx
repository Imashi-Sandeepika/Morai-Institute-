import React, { useState, useEffect } from 'react';
import { Send, Clock, Megaphone, Bell, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const TeacherAnnouncements = () => {
    const { user } = useAuth();
    const [message, setMessage] = useState('');
    const [selectedClass, setSelectedClass] = useState(null);
    const [classes, setClasses] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    // Fetch teacher's classes
    useEffect(() => {
        const fetchClasses = async () => {
            try {
                setLoading(true);
                const response = await api.get('/teacher/classes');
                const classList = response.data.data || [];
                setClasses(classList);
                if (classList.length > 0) {
                    setSelectedClass(classList[0].id);
                }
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

    // Fetch announcements posted by teacher
    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const response = await api.get('/announcements');
                const allAnnouncements = response.data.data || [];
                
                // Filter announcements posted by current user
                const userAnnouncements = allAnnouncements.filter(a => a.posted_by === user?.id);
                
                // Transform data for display
                const transformed = userAnnouncements.map(ann => ({
                    id: ann.id,
                    date: new Date(ann.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                    content: ann.body,
                    title: ann.title,
                    type: 'Announcement',
                    className: ann.class_name || 'General',
                    createdAt: ann.created_at
                }));
                
                // Sort by date descending
                setAnnouncements(transformed.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
            } catch (err) {
                console.error('Error fetching announcements:', err);
            }
        };

        if (user?.id) {
            fetchAnnouncements();
        }
    }, [user]);

    // Handle send announcement
    const handleSendAnnouncement = async () => {
        if (!message.trim() || !selectedClass) {
            setError('Please select a class and enter a message');
            return;
        }

        try {
            setSubmitting(true);
            setError(null);
            
            const response = await api.post('/announcements', {
                class_id: selectedClass,
                title: message.substring(0, 50),
                body: message
            });

            // Add new announcement to list
            const newAnn = response.data.data;
            const transformed = {
                id: newAnn.id,
                date: new Date(newAnn.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                content: newAnn.body,
                title: newAnn.title,
                type: 'Announcement',
                className: classes.find(c => c.id === selectedClass)?.name || 'General',
                createdAt: newAnn.created_at
            };

            setAnnouncements([transformed, ...announcements]);
            setMessage('');
        } catch (err) {
            console.error('Error sending announcement:', err);
            setError(err.response?.data?.message || 'Failed to send announcement');
        } finally {
            setSubmitting(false);
        }
    };

    // Handle delete announcement
    const handleDeleteAnnouncement = async (id) => {
        try {
            await api.delete(`/announcements/${id}`);
            setAnnouncements(announcements.filter(a => a.id !== id));
        } catch (err) {
            console.error('Error deleting announcement:', err);
            setError(err.response?.data?.message || 'Failed to delete announcement');
        }
    };

    // Show loading state
    if (loading) {
        return (
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-gray-700 font-semibold">Loading announcements...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Announcements</h1>
                    <p className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest text-[11px]">Broadcast information to your students</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Send Announcement Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 sticky top-32">
                        <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-3">
                            <Send className="text-blue-600" size={20} /> New Broadcast
                        </h3>
                        
                        <div className="space-y-6">
                            <div>
                                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Select Class</label>
                                <select
                                    value={selectedClass || ''}
                                    onChange={(e) => setSelectedClass(e.target.value)}
                                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-3xl p-5 text-gray-800 font-bold text-sm focus:border-blue-500 focus:bg-white outline-none transition-all"
                                >
                                    <option value="">Select a class</option>
                                    {classes.map(cls => (
                                        <option key={cls.id} value={cls.id}>{cls.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Broadcast Message</label>
                                <textarea
                                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-3xl p-5 text-gray-800 font-bold text-sm focus:border-blue-500 focus:bg-white outline-none transition-all resize-none h-40"
                                    placeholder="Type your message to all students..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                />
                            </div>

                            {error && (
                                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
                                    <AlertCircle className="text-red-500 shrink-0 mt-1" size={18} />
                                    <p className="text-red-700 text-sm">{error}</p>
                                </div>
                            )}

                            <button
                                onClick={handleSendAnnouncement}
                                disabled={!message || !selectedClass || submitting}
                                className={`w-full py-5 rounded-2xl font-black text-[12px] uppercase tracking-[2px] transition-all flex items-center justify-center gap-3 shadow-xl ${
                                    message && selectedClass && !submitting
                                        ? 'bg-blue-600 text-white shadow-blue-500/20 hover:scale-[1.02]'
                                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                            >
                                <Send size={18} /> {submitting ? 'Sending...' : 'Send to all students'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* History List */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                        <div className="flex justify-between items-center mb-8 px-2">
                            <h3 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                                <Clock className="text-blue-600" /> Broadcast History
                            </h3>
                            <button className="text-[11px] font-black text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest">Clear List</button>
                        </div>

                        <div className="space-y-6">
                            {announcements.length > 0 ? (
                                announcements.map((item) => (
                                    <div key={item.id} className="group bg-gray-50/50 hover:bg-white p-8 rounded-[35px] border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:border-transparent cursor-pointer">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <Bell size={18} />
                                                </div>
                                                <div>
                                                    <span className="bg-blue-100 text-blue-600 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter mb-1 inline-block">{item.className}</span>
                                                    <div className="flex items-center gap-2 text-gray-400">
                                                        <Clock size={12} />
                                                        <span className="text-[11px] font-black uppercase tracking-widest">{item.date}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleDeleteAnnouncement(item.id)}
                                                className="p-2 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                        <p className="text-[15px] font-bold text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors">{item.content}</p>
                                        <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                                                    <CheckCircle size={12} className="text-white" />
                                                </div>
                                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Delivered</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12">
                                    <Bell className="mx-auto text-gray-300 mb-4" size={40} />
                                    <p className="text-gray-500 font-bold">No announcements yet</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherAnnouncements;
