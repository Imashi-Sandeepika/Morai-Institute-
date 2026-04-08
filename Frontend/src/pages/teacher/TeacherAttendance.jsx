import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Users, Calendar, Filter, PieChart, ChevronRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const TeacherAttendance = () => {
    const { user } = useAuth();
    const [classes, setClasses] = useState([]);
    const [selectedClassId, setSelectedClassId] = useState(null);
    const [selectedClassName, setSelectedClassName] = useState('Select Class');
    const [attendanceData, setAttendanceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch teacher's classes on mount
    useEffect(() => {
        const fetchClasses = async () => {
            try {
                setLoading(true);
                const response = await api.get('/teacher/classes');
                const classList = response.data.data || [];
                setClasses(classList);
                
                // Auto-select first class
                if (classList.length > 0) {
                    setSelectedClassId(classList[0].id);
                    setSelectedClassName(classList[0].name);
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

    // Fetch attendance data when selected class changes
    useEffect(() => {
        const fetchAttendance = async () => {
            if (!selectedClassId) return;

            try {
                setLoading(true);
                const response = await api.get(`/teacher/classes/${selectedClassId}/attendance`);
                const data = response.data.data || [];

                // Calculate totals
                const presentCount = data.reduce((sum, s) => sum + parseInt(s.attended || 0), 0);
                const totalStudents = data.length;
                const absentCount = totalStudents - presentCount;
                const presentPercentage = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0;

                setAttendanceData({
                    presentCount,
                    absentCount,
                    totalStudents,
                    presentPercentage,
                    students: data
                });
            } catch (err) {
                console.error('Error fetching attendance:', err);
                setError(err.response?.data?.message || 'Failed to load attendance data');
            } finally {
                setLoading(false);
            }
        };

        fetchAttendance();
    }, [selectedClassId]);

    const handleClassSelect = (classItem) => {
        setSelectedClassId(classItem.id);
        setSelectedClassName(classItem.name);
    };

    // Show loading state
    if (loading && !attendanceData) {
        return (
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-gray-700 font-semibold">Loading attendance...</p>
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
                    <p className="font-semibold text-red-800">Error loading attendance</p>
                    <p className="text-red-700 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    const presentPercentage = attendanceData?.presentPercentage || 0;
    const presentCount = attendanceData?.presentCount || 0;
    const absentCount = attendanceData?.absentCount || 0;

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Student Attendance</h1>
                    <p className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest text-[11px]">Track and manage student classroom presence</p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-white border border-gray-100 rounded-2xl px-5 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-all cursor-pointer">
                        <Calendar size={18} className="text-blue-600" />
                        <span className="text-[13px] font-black text-gray-700">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="relative group">
                        <div className="bg-white border border-gray-100 rounded-2xl px-5 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-all cursor-pointer">
                            <Filter size={18} className="text-indigo-600" />
                            <span className="text-[13px] font-black text-gray-700">{selectedClassName}</span>
                        </div>
                        {classes.length > 0 && (
                            <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
                                    {classes.map((classItem) => (
                                        <button
                                            key={classItem.id}
                                            onClick={() => handleClassSelect(classItem)}
                                            className={`w-full text-left px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                                                selectedClassId === classItem.id
                                                    ? 'bg-indigo-600 text-white'
                                                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                                            }`}
                                        >
                                            {classItem.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Visual Analytics */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col items-center text-center">
                        <div className="relative w-48 h-48 mb-6 flex items-center justify-center">
                            {/* Simple CSS Circle Chart */}
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="currentColor"
                                    strokeWidth="20"
                                    fill="transparent"
                                    className="text-red-100"
                                />
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="currentColor"
                                    strokeWidth="20"
                                    fill="transparent"
                                    strokeDasharray={502.4}
                                    strokeDashoffset={502.4 * (1 - presentPercentage / 100)}
                                    strokeLinecap="round"
                                    className="text-emerald-500"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-4xl font-black text-gray-900 leading-none">{presentPercentage}%</span>
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Present</span>
                            </div>
                        </div>

                        <div className="w-full space-y-4 pt-6 border-t border-gray-50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                                    <span className="text-sm font-bold text-gray-600">Present: {presentCount}</span>
                                </div>
                                <span className="text-sm font-black text-gray-900">{presentPercentage.toFixed(1)}%</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <span className="text-sm font-bold text-gray-600">Absent: {absentCount}</span>
                                </div>
                                <span className="text-sm font-black text-gray-900">{(100 - presentPercentage).toFixed(1)}%</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-indigo-900 rounded-[35px] p-8 text-white relative overflow-hidden shadow-2xl">
                        <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
                        <h4 className="text-lg font-black mb-4 flex items-center gap-3">
                            <PieChart className="text-amber-400" size={20} /> Class Insights
                        </h4>
                        <p className="text-indigo-200 text-[13px] leading-relaxed mb-6 font-medium">
                            {selectedClassName} has {presentPercentage}% attendance rate. Keep monitoring to maintain excellence.
                        </p>
                        <button className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-2xl text-[12px] font-black uppercase tracking-widest transition-all">
                            Generate CSV Report
                        </button>
                    </div>
                </div>

                {/* Students List or Main View */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Attendance Summary</h3>
                            <button className="text-blue-600 font-extrabold text-[13px] hover:underline uppercase tracking-widest">Detail View</button>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="bg-emerald-50 rounded-[25px] p-6 flex items-center justify-between group hover:shadow-lg transition-all cursor-pointer border border-emerald-100">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                        <CheckCircle className="text-emerald-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-gray-900 text-[18px]">Present Students</h4>
                                        <p className="text-emerald-600/70 font-bold text-sm mt-0.5">{presentCount} out of {attendanceData?.totalStudents || 0} enrolled</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl font-black text-emerald-600">{presentPercentage}%</span>
                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-emerald-300">
                                        <ChevronRight size={18} />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-red-50 rounded-[25px] p-6 flex items-center justify-between group hover:shadow-lg transition-all cursor-pointer border border-red-100">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                        <XCircle className="text-red-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-gray-900 text-[18px]">Absent Students</h4>
                                        <p className="text-red-600/70 font-bold text-sm mt-0.5">{absentCount} students did not attend</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl font-black text-red-600">{(100 - presentPercentage).toFixed(1)}%</span>
                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-red-300">
                                        <ChevronRight size={18} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 bg-gray-50 border-2 border-dashed border-gray-200 rounded-[35px] py-12 flex flex-col items-center justify-center group hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer">
                            <Users size={40} className="text-gray-300 group-hover:text-blue-200 transition-colors mb-3" />
                            <h4 className="font-black text-gray-500 group-hover:text-blue-600 transition-colors uppercase tracking-widest text-[14px]">Manage All Student Details</h4>
                            <p className="text-[11px] text-gray-400 mt-1 uppercase font-bold tracking-tight">View profile, performance and history</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherAttendance;
