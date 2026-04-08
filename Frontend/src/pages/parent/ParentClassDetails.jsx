import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BookOpen, User, Calendar, Info, Mail, Phone, MapPin, Clock, GraduationCap, ChevronLeft, UserCircle, Heart, CreditCard, ArrowLeft } from 'lucide-react';

const ParentClassDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Mock data for the specific class
    const classData = {
        name: 'A/L Combined Mathematics',
        grade: 'Grade 11',
        totalStudents: 824,
        monthlyFee: 'Rs. 2,500',
        teacher: {
            name: 'Mr. Kamal Silva',
            subject: 'Combined Mathematics',
            bio: 'Kamal Silva is leading Combined Mathematics specialist with 15+ years experience. He has helped many students achieve island rank in their various exams.',
            qualification: 'B.Sc (Hons) Mathematics University of Colombo',
            email: 'kamals@gmail.com',
            phone: '+071 67 22 434'
        },
        schedule: [
            { day: 'Mo', dayFull: 'Monday', time: '4.00 PM - 6.00 PM', type: 'Main Theory' },
            { day: 'Th', dayFull: 'Thursday', time: '4.00 PM - 6.00 PM', type: 'Paper Discussion' }
        ],
        about: 'Comprehensive A/L Combined Mathematics course covering the complete syllabus with focus on problem solving techniques and exam preparation.',
        location: 'LCO 03-1 Hall A-Second Floor',
        startDate: '18 January 2026'
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] animate-fadeIn pb-12">
            {/* Header Section */}
            <div className="bg-[#4338ca] rounded-b-[40px] pt-8 pb-16 px-6 md:px-12 text-white relative shadow-2xl overflow-hidden">
                <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-indigo-400/10 rounded-full blur-2xl"></div>
                
                <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
                    <div className="w-full flex justify-between items-center mb-8">
                        <button
                            onClick={() => navigate('/parent/dashboard')}
                            className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-indigo-100 hover:text-white hover:bg-white/20 transition-all group shadow-sm"
                        >
                            <ArrowLeft size={18} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="text-[11px] font-black uppercase tracking-[0.2em]">Parent Dashboard</span>
                        </button>
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                            <Heart className="text-emerald-400" size={16} fill="currentColor" />
                            <span className="text-[11px] font-black uppercase tracking-widest">Monitoring: Pasan Weerakodi</span>
                        </div>
                    </div>

                    <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-white/20">
                        <BookOpen size={40} className="text-white" />
                    </div>
                    <div className="flex items-center gap-6 mb-2">
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-center">{classData.name}</h1>
                    </div>
                    <p className="text-indigo-200 font-bold uppercase tracking-widest text-sm mb-10">{classData.grade}</p>

                    <div className="flex gap-4 md:gap-8">
                        <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/20 text-center min-w-[140px] shadow-lg">
                            <p className="text-[28px] font-black leading-none mb-1">{classData.totalStudents}</p>
                            <p className="text-[10px] text-indigo-200 font-black uppercase tracking-widest">Total Students</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/20 text-center min-w-[140px] shadow-lg">
                            <p className="text-[28px] font-black leading-none mb-1">{classData.monthlyFee}</p>
                            <p className="text-[10px] text-indigo-200 font-black uppercase tracking-widest">Monthly Fee</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 md:px-12 mt-12 space-y-12">
                
                {/* Teacher Information */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <User className="text-indigo-600" size={24} strokeWidth={2.5} />
                        <h3 className="text-xl font-black text-gray-900 tracking-tight">Teacher Information</h3>
                    </div>
                    <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="w-20 h-20 md:w-24 md:h-24 bg-indigo-50 rounded-2xl flex items-center justify-center shadow-inner overflow-hidden text-indigo-600 ring-4 ring-indigo-50/50">
                                <UserCircle size={64} strokeWidth={1} />
                            </div>
                            <div className="flex-1">
                                <div className="mb-4">
                                    <h4 className="text-2xl font-black text-gray-900 leading-tight">{classData.teacher.name}</h4>
                                    <p className="text-indigo-600 font-bold text-sm">{classData.teacher.subject}</p>
                                </div>
                                <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 italic">
                                    "{classData.teacher.bio}"
                                </p>
                                <div className="bg-indigo-50/50 rounded-2xl p-4 flex items-center gap-4 mb-6 border border-indigo-50">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                        <GraduationCap className="text-indigo-600" size={20} />
                                    </div>
                                    <p className="text-indigo-800 font-bold text-sm">{classData.teacher.qualification}</p>
                                </div>
                                <div className="flex flex-wrap gap-6">
                                    <div className="flex items-center gap-3 text-gray-400 group cursor-pointer hover:text-indigo-600 transition-colors">
                                        <Mail size={18} />
                                        <span className="text-[13px] font-bold">{classData.teacher.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-400 group cursor-pointer hover:text-indigo-600 transition-colors">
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
                        <Calendar className="text-indigo-600" size={24} strokeWidth={2.5} />
                        <h3 className="text-xl font-black text-gray-900 tracking-tight">Schedule Breakdown</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {classData.schedule.map((slot, index) => (
                            <div key={index} className="bg-white rounded-[35px] overflow-hidden border border-gray-50 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-300 group">
                                <div className="bg-indigo-600 p-6 text-center group-hover:bg-indigo-700 transition-colors">
                                    <p className="text-3xl font-black text-white leading-none mb-1">{slot.day}</p>
                                    <p className="text-[10px] text-indigo-100 font-black uppercase tracking-widest">{slot.dayFull}</p>
                                </div>
                                <div className="p-8 flex flex-col items-center">
                                    <div className="flex items-center gap-3 mb-2 text-gray-900 font-black text-lg">
                                        <Clock size={20} className="text-indigo-600" />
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
                        <Info className="text-indigo-600" size={24} strokeWidth={2.5} />
                        <h3 className="text-xl font-black text-gray-900 tracking-tight">Class Logistics</h3>
                    </div>
                    <div className="bg-white rounded-[40px] p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50 space-y-8">
                        <div>
                            <h4 className="text-[15px] font-black text-gray-900 uppercase tracking-widest mb-4">Course Description</h4>
                            <p className="text-gray-500 font-bold text-[15px] leading-relaxed pr-10">{classData.about}</p>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-indigo-50/50 p-5 rounded-[25px] border border-indigo-50 flex items-center gap-5 group hover:bg-indigo-600 hover:border-transparent transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-all">
                                    <MapPin className="text-indigo-600" size={22} />
                                </div>
                                <span className="text-indigo-900 font-black text-[15px] group-hover:text-white transition-colors">{classData.location}</span>
                            </div>
                            <div className="bg-emerald-50/50 p-5 rounded-[25px] border border-emerald-100 flex items-center gap-5 group hover:bg-emerald-500 hover:border-transparent transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-all">
                                    <Calendar className="text-emerald-500" size={22} />
                                </div>
                                <span className="text-emerald-900 font-black text-[15px] group-hover:text-white transition-colors uppercase tracking-tight">Enrollment Date: {classData.startDate}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="bg-amber-50 rounded-[35px] p-8 border border-amber-100 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-amber-500">
                            <CreditCard size={28} />
                        </div>
                        <div>
                            <h4 className="font-black text-gray-900 uppercase text-[15px] tracking-tight">Payment Status</h4>
                            <p className="text-emerald-600 font-bold text-sm">Fees Paid for February</p>
                        </div>
                    </div>
                    <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-500/20 hover:scale-105 transition-all w-full md:w-auto">
                        View Payment History
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ParentClassDetails;
