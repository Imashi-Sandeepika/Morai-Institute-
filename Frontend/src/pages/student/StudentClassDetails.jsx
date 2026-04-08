import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BookOpen, User, Calendar, Info, Mail, Phone, MapPin, Clock, GraduationCap, ChevronLeft, UserCircle, ArrowLeft, AlertCircle } from 'lucide-react';
import api from '../../services/api';

const StudentClassDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [classData, setClassData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch class details from backend
    useEffect(() => {
        const fetchClassDetails = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await api.get(`/classes/${id}`);
                const data = response.data.data;

                // Transform backend data to component format
                const transformedData = {
                    name: data.name || 'N/A',
                    subject: data.subject || 'N/A',
                    grade: data.grade || 'N/A',
                    totalStudents: data.total_students || 0,
                    monthlyFee: `Rs. ${data.fee_amount || 0}`,
                    teacher: {
                        name: data.teacher_name || 'Not Assigned',
                        subject: data.subject || 'N/A',
                        bio: 'Experienced educator dedicated to student success.',
                        qualification: 'Education Professional',
                        email: 'contact@institute.com',
                        phone: 'Not Available'
                    },
                    schedule: Array.isArray(data.schedule) ? data.schedule : [],
                    about: data.description || `Comprehensive ${data.subject || 'subject'} course covering the complete syllabus with focus on problem solving and exam preparation.`,
                    location: data.location || 'Institute Campus',
                    startDate: data.created_at ? new Date(data.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: '2-digit' }) : 'Not Set'
                };

                setClassData(transformedData);
            } catch (err) {
                console.error('Error fetching class details:', err);
                setError(err.response?.data?.message || 'Failed to load class details. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchClassDetails();
        }
    }, [id]);

    return (
        <div className="min-h-screen bg-[#f8fafc] animate-fadeIn pb-12">
            {/* Loading State */}
            {loading && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                        <p className="text-gray-700 font-semibold">Loading class details...</p>
                    </div>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 m-6 flex items-start gap-3">
                    <AlertCircle className="text-red-500 shrink-0 mt-1" size={20} />
                    <div>
                        <p className="font-semibold text-red-800">Error loading class details</p>
                        <p className="text-red-700 text-sm">{error}</p>
                    </div>
                </div>
            )}

            {/* Content - Only show if data is loaded */}
            {classData && (
            <div>
            {/* Header Section */}
            <div className="bg-[#1e40af] rounded-b-[40px] pt-8 pb-16 px-6 md:px-12 text-white relative shadow-2xl overflow-hidden">
                <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-blue-400/10 rounded-full blur-2xl"></div>
                
                <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
                    <button
                        onClick={() => navigate('/student/dashboard')}
                        className="self-start flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-blue-100 hover:text-white hover:bg-white/20 transition-all group mb-8 shadow-sm"
                    >
                        <ArrowLeft size={18} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[11px] font-black uppercase tracking-[0.2em]">Back to Dashboard</span>
                    </button>

                    <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-white/20">
                        <BookOpen size={40} className="text-white" />
                    </div>
                    <div className="flex items-center gap-6 mb-2">
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-center">{classData.name}</h1>
                    </div>
                    <p className="text-blue-200 font-bold uppercase tracking-widest text-sm mb-10">{classData.grade}</p>

                    <div className="flex gap-4 md:gap-8">
                        <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/20 text-center min-w-[140px] shadow-lg">
                            <p className="text-[28px] font-black leading-none mb-1">{classData.totalStudents}</p>
                            <p className="text-[10px] text-blue-200 font-black uppercase tracking-widest">Total Students</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/20 text-center min-w-[140px] shadow-lg">
                            <p className="text-[28px] font-black leading-none mb-1">{classData.monthlyFee}</p>
                            <p className="text-[10px] text-blue-200 font-black uppercase tracking-widest">Monthly Fee</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 md:px-12 mt-12 space-y-12">
                
                {/* Teacher Information */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <User className="text-blue-600" size={24} strokeWidth={2.5} />
                        <h3 className="text-xl font-black text-gray-900 tracking-tight">Teacher Information</h3>
                    </div>
                    <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="w-20 h-20 md:w-24 md:h-24 bg-blue-50 rounded-2xl flex items-center justify-center shadow-inner overflow-hidden text-blue-600 ring-4 ring-blue-50/50">
                                <UserCircle size={64} strokeWidth={1} />
                            </div>
                            <div className="flex-1">
                                <div className="mb-4">
                                    <h4 className="text-2xl font-black text-gray-900 leading-tight">{classData.teacher.name}</h4>
                                    <p className="text-blue-600 font-bold text-sm">{classData.teacher.subject}</p>
                                </div>
                                <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 italic">
                                    "{classData.teacher.bio}"
                                </p>
                                <div className="bg-blue-50/50 rounded-2xl p-4 flex items-center gap-4 mb-6 border border-blue-50">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                        <GraduationCap className="text-blue-600" size={20} />
                                    </div>
                                    <p className="text-blue-800 font-bold text-sm">{classData.teacher.qualification}</p>
                                </div>
                                <div className="flex flex-wrap gap-6">
                                    <div className="flex items-center gap-3 text-gray-400 group cursor-pointer hover:text-blue-600 transition-colors">
                                        <Mail size={18} />
                                        <span className="text-[13px] font-bold">{classData.teacher.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-400 group cursor-pointer hover:text-blue-600 transition-colors">
                                        <Phone size={18} />
                                        <span className="text-[13px] font-bold">{classData.teacher.phone}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Class Schedule */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Calendar className="text-blue-600" size={24} strokeWidth={2.5} />
                        <h3 className="text-xl font-black text-gray-900 tracking-tight">Class Schedule</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {classData.schedule.map((slot, index) => (
                            <div key={index} className="bg-white rounded-[35px] overflow-hidden border border-gray-50 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-300 group">
                                <div className="bg-blue-600 p-6 text-center group-hover:bg-blue-700 transition-colors">
                                    <p className="text-3xl font-black text-white leading-none mb-1">{slot.day}</p>
                                    <p className="text-[10px] text-blue-100 font-black uppercase tracking-widest">{slot.dayFull}</p>
                                </div>
                                <div className="p-8 flex flex-col items-center">
                                    <div className="flex items-center gap-3 mb-2 text-gray-900 font-black text-lg">
                                        <Clock size={20} className="text-blue-600" />
                                        {slot.time}
                                    </div>
                                    <p className="text-gray-400 font-bold text-[12px] uppercase tracking-widest">{slot.type}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Class Information */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Info className="text-blue-600" size={24} strokeWidth={2.5} />
                        <h3 className="text-xl font-black text-gray-900 tracking-tight">Class Information</h3>
                    </div>
                    <div className="bg-white rounded-[40px] p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 space-y-8">
                        <div>
                            <h4 className="text-[15px] font-black text-gray-900 uppercase tracking-widest mb-4">About this Class</h4>
                            <p className="text-gray-500 font-bold text-[15px] leading-relaxed pr-10">{classData.about}</p>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-blue-50/50 p-5 rounded-[25px] border border-blue-50 flex items-center gap-5 group hover:bg-blue-600 hover:border-transparent transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-all">
                                    <MapPin className="text-blue-600" size={22} />
                                </div>
                                <span className="text-blue-900 font-black text-[15px] group-hover:text-white transition-colors">{classData.location}</span>
                            </div>
                            <div className="bg-emerald-50/50 p-5 rounded-[25px] border border-emerald-100 flex items-center gap-5 group hover:bg-emerald-500 hover:border-transparent transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-all">
                                    <Calendar className="text-emerald-500" size={22} />
                                </div>
                                <span className="text-emerald-900 font-black text-[15px] group-hover:text-white transition-colors uppercase tracking-tight">Started On {classData.startDate}</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bottom Syllabus/Unit Row */}
                <Link to="#" className="block bg-white rounded-[30px] p-6 border-2 border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-blue-600 font-black uppercase text-[13px] tracking-widest text-center transition-all group">
                    <span className="flex items-center justify-center gap-3">
                        <BookOpen size={18} className="text-blue-300 group-hover:text-blue-600 transition-colors" />
                        Applied Mathematics : Mechanics
                    </span>
                </Link>

            </div>
        </div>
            )}
        </div>
    );
};

export default StudentClassDetails;
