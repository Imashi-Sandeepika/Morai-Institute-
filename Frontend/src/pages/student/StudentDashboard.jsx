import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api"; // ADDED: use api.ts
import {
  Calendar, CreditCard, Clock, Users,
  BookOpen, Award, Bell,
} from "lucide-react";
import { Link } from "react-router-dom";

const StudentDashboard = () => {
  const { user } = useAuth();

  // ADDED: real data states
  const [student,       setStudent]       = useState(null);
  const [myClasses,     setMyClasses]     = useState([]);
  const [attendance,    setAttendance]    = useState({ percentage: 0, attended: 0, total_sessions: 0 });
  const [fees,          setFees]          = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading,       setLoading]       = useState(true);

  // ADDED: class icon/color based on index
  const classStyles = [
    { icon: <BookOpen className="text-blue-600"    />, bgColor: "bg-blue-50"    },
    { icon: <Award    className="text-indigo-600"  />, bgColor: "bg-indigo-50"  },
    { icon: <Award    className="text-emerald-600" />, bgColor: "bg-emerald-50" },
    { icon: <BookOpen className="text-purple-600"  />, bgColor: "bg-purple-50"  },
    { icon: <Award    className="text-rose-600"    />, bgColor: "bg-rose-50"    },
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Step 1 — Get student portal dashboard
        const dashRes = await api.get('/portal/dashboard');
        const dash    = dashRes.data.data;

        setStudent(dash.student);

        // Step 2 — Set enrolled classes with styling
        const classes = (dash.enrolled_classes || []).map((cls, i) => ({
          ...cls,
          ...classStyles[i % classStyles.length]
        }));
        setMyClasses(classes);

        // Step 3 — Set current month fees
        setFees(dash.current_month_fees || []);

        // Step 4 — Set attendance
        if (dash.attendance_overview) {
          setAttendance({
            percentage:     parseFloat(dash.attendance_overview.percentage || 0),
            attended:       parseInt(dash.attendance_overview.attended      || 0),
            total_sessions: parseInt(dash.attendance_overview.total_sessions || 0)
          });
        }

        // Step 5 — Get announcements
        const announcementsRes = await api.get('/portal/announcements');
        setAnnouncements(announcementsRes.data.data?.slice(0, 2) || []); // show max 2

      } catch (err) {
        console.error('Student dashboard error:', err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // ADDED: calculate fee status
  const pendingFees     = fees.filter(f => f.status !== 'paid');
  const hasPendingFees  = pendingFees.length > 0;

  // ADDED: time ago helper
  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    const days = Math.floor(hours / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fadeIn">

      {/* Top Section: Welcome & Overview */}
      <div className="flex flex-col md:flex-row gap-6">

        {/* Welcome Card — CHANGED: real student name + grade */}
        <div className="flex-1 bg-gradient-to-br from-indigo-700 via-blue-600 to-blue-500 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden flex items-center gap-6 group hover:translate-y-[-4px] transition-all duration-300">
          <div className="absolute top-[-100px] right-[-100px] w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
          <div className="relative z-10 w-24 h-24 rounded-full border-4 border-white/20 shadow-xl overflow-hidden bg-white/10 backdrop-blur-md">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(student?.name || user?.name || 'Student')}&background=ffffff&color=3b82f6&size=128&bold=true`}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10">
            <p className="text-blue-100 font-bold uppercase tracking-widest text-[11px] mb-1">
              Welcome Back,
            </p>
            {/* CHANGED: real student name from portal dashboard */}
            <h2 className="text-3xl font-black tracking-tight">
              {student?.name || user?.name || 'Student'}
            </h2>
            <div className="flex items-center gap-4 mt-3 flex-wrap">
              {/* CHANGED: real grade */}
              {student?.grade && (
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {student.grade}
                </span>
              )}
              {/* CHANGED: real institute name */}
              {student?.institute_name && (
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {student.institute_name}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards Row */}
        <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto md:min-w-[450px]">

          {/* Attendance Card — CHANGED: real attendance % */}
          <Link
            to="/student/attendance"
            className="flex-1 bg-white rounded-[35px] p-6 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.1)] border border-gray-50 flex flex-col justify-between group hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <Calendar size={22} strokeWidth={2.5} />
              </div>
              {/* CHANGED: real percentage */}
              <span className="text-4xl font-black text-emerald-600">
                {attendance.percentage || 0}%
              </span>
            </div>
            <div>
              <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">
                Overall Attendance
              </p>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${attendance.percentage || 0}%` }}
                ></div>
              </div>
              {/* ADDED: show attended / total */}
              <p className="text-[10px] text-gray-400 font-bold mt-2">
                {attendance.attended} / {attendance.total_sessions} sessions
              </p>
            </div>
          </Link>

          {/* Fees Status Card — CHANGED: real fee status */}
          <Link
            to="/student/fees"
            className="flex-1 bg-white rounded-[35px] p-6 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.1)] border border-gray-50 flex flex-col justify-between group hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <CreditCard size={22} strokeWidth={2.5} />
              </div>
              {/* CHANGED: real pending count */}
              {hasPendingFees ? (
                <div className="bg-amber-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg shadow-amber-500/30">
                  {pendingFees.length} Pending
                </div>
              ) : (
                <div className="bg-emerald-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg shadow-emerald-500/30">
                  All Paid ✅
                </div>
              )}
            </div>
            <div>
              <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">
                Fee Status
              </p>
              {/* CHANGED: dynamic message */}
              <p className="text-sm font-bold text-gray-800">
                {hasPendingFees ? 'Action Required' : 'Up to Date'}
              </p>
              {hasPendingFees && (
                <p className="text-[10px] text-amber-600 font-black flex items-center gap-1 mt-1 uppercase tracking-tight">
                  Pay now &rarr;
                </p>
              )}
            </div>
          </Link>

        </div>
      </div>

      {/* My Classes Section — CHANGED: real enrolled classes */}
      <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">My Classes</h3>
            {/* CHANGED: real class count */}
            <span className="bg-blue-50 text-blue-600 text-[12px] font-black px-3 py-1 rounded-full">
              {myClasses.length} Active
            </span>
          </div>
          <Link
            to="/student/attendance"
            className="text-[12px] font-black text-blue-600 hover:text-blue-800 hover:underline underline-offset-4 uppercase tracking-widest transition-all"
          >
            View All Classes
          </Link>
        </div>

        {myClasses.length === 0 ? (
          <div className="text-center py-10 text-gray-400 font-bold">
            No classes enrolled yet
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* CHANGED: real class data */}
            {myClasses.map((item, index) => (
              <div
                key={item.id}
                className="bg-gray-50/50 border border-gray-100 rounded-[30px] p-6 hover:bg-white hover:shadow-2xl hover:border-transparent transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col"
              >
                <div className="flex items-start gap-4 mb-6 relative z-10">
                  <div className={`w-14 h-14 ${item.bgColor} rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    {/* CHANGED: real class name */}
                    <h4 className="text-[16px] font-black text-gray-900 leading-tight mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                      {item.name}
                    </h4>
                    {/* CHANGED: real subject */}
                    <p className="text-[13px] font-bold text-gray-500">
                      {item.subject || '—'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 mb-6 relative z-10 flex-wrap">
                  {/* CHANGED: real schedule */}
                  {item.schedule?.day && (
                    <div className="bg-white px-3 py-1.5 rounded-xl border border-gray-100 flex items-center gap-2 text-[11px] font-bold text-gray-600 shadow-sm">
                      <Clock size={12} className="text-blue-500" />
                      {item.schedule.day}
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100 relative z-10 mt-auto">
                  <div className="flex items-center gap-2 text-gray-400 text-[11px] font-bold uppercase tracking-wider">
                    <Calendar size={14} />
                    {item.schedule?.time || 'See schedule'}
                  </div>
                  {/* CHANGED: real fee amount */}
                  <span className="text-blue-600 font-extrabold text-[15px]">
                    Rs. {Number(item.fee_amount || 0).toLocaleString()}/month
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Notifications / Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Announcements — CHANGED: real data */}
        <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
          <h3 className="text-xl font-black text-gray-900 tracking-tight mb-6 flex items-center gap-3">
            <Bell className="text-amber-500" /> Announcements
          </h3>
          <div className="space-y-4">
            {announcements.length === 0 ? (
              <p className="text-gray-400 font-bold text-center py-4">
                No announcements yet
              </p>
            ) : (
              announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-4 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Award size={18} />
                  </div>
                  <div>
                    {/* CHANGED: real announcement title */}
                    <h5 className="font-bold text-gray-800 text-[14px] group-hover:text-blue-600">
                      {ann.title}
                    </h5>
                    {/* CHANGED: real announcement body */}
                    <p className="text-[12px] text-gray-500 mt-1 line-clamp-2">
                      {ann.body}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {/* CHANGED: real class name and time */}
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                        {timeAgo(ann.created_at)}
                      </p>
                      {ann.class_name && (
                        <span className="text-[10px] bg-blue-50 text-blue-600 font-bold px-2 py-0.5 rounded-full">
                          {ann.class_name}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Support Card — UI kept exactly same */}
        <div className="bg-indigo-900 rounded-[40px] p-8 text-white relative overflow-hidden flex flex-col justify-center">
          <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-4">Need Help or Support?</h3>
            <p className="text-indigo-200 font-medium mb-6 leading-relaxed">
              If you have any questions regarding your classes, fees, or technical issues, reach out to our institute support team.
            </p>
            <button className="bg-white text-indigo-900 px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-400 hover:text-white transition-all shadow-xl active:scale-95 flex items-center gap-3">
              Contact Admin Office{" "}
              <span className="bg-indigo-100 text-indigo-900 w-6 h-6 rounded-lg flex items-center justify-center text-[10px]">&rarr;</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentDashboard;