import React, { useEffect, useState } from 'react';
import { ArrowLeft, UserPlus, Eye, Copy, CheckCircle, Download } from 'lucide-react'; // ADDED: Copy, CheckCircle, Download
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify'; // ADDED: for copy toast
import api from '../../services/api';
import QRCodeDisplay from '../../components/QRCodeDisplay';

const StudentProfile = () => {
  const navigate = useNavigate();
  const { id }   = useParams();

  const [student,            setStudent]            = useState(null);
  const [paymentHistory,     setPaymentHistory]     = useState([]);
  const [attendance,         setAttendance]         = useState({});
  const [calendarAttendance, setCalendarAttendance] = useState({});
  const [enrolledClasses,    setEnrolledClasses]    = useState([]);
  const [loading,            setLoading]            = useState(true);
  const [copied,             setCopied]             = useState(false); // ADDED: copy state

  const currentMonth    = new Date().toLocaleString('default', { month: 'long' });
  const currentYear     = new Date().getFullYear();
  const currentM        = new Date().getMonth() + 1;
  const daysInMonth     = new Date(currentYear, currentM, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentM - 1, 1).getDay();

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const studentRes = await api.get(`/students/${id}`);
        const data = studentRes.data.data;
        console.log("Full student data from API:", data);
        console.log("QR Code Data in StudentProfile:", data.qr_code_data);
        setStudent(data);
        setEnrolledClasses(data.enrolled_classes || []);

        const feeRes = await api.get(`/fees?student_id=${id}`);
        setPaymentHistory(feeRes.data.data || []);

        const attendanceRes = await api.get(`/attendance/summary/${id}`);
        setAttendance(attendanceRes.data.data || {});

        try {
          const monthlyRes = await api.get(
            `/attendance/student/${id}/monthly?month=${currentM}&year=${currentYear}`
          );
          const calendarData = {};
          monthlyRes.data.data.forEach(record => {
            calendarData[record.day] = record.status;
          });
          setCalendarAttendance(calendarData);
        } catch {
          console.log('Monthly attendance not available yet');
        }
      } catch (err) {
        console.error('Failed to load student:', err.response?.data);
      } finally {
        setLoading(false);
      }
    };
    fetchStudentData();
  }, [id]);

  // ADDED: copy registration code
  const handleCopy = () => {
    navigator.clipboard.writeText(student.registration_code);
    setCopied(true);
    toast.success('Registration code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const getFeeColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid':    return 'bg-[#10b981] text-white';
      case 'unpaid':  return 'bg-[#f87171] text-white';
      case 'partial': return 'bg-[#f59e0b] text-white';
      default:        return 'bg-gray-400 text-white';
    }
  };

  const getDayColor = (status) => {
    switch (status) {
      case 'present': return 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20';
      case 'absent':  return 'bg-[#f87171]/10 text-[#f87171] border-[#f87171]/20';
      default:        return 'bg-gray-50 text-gray-300 border-gray-100';
    }
  };

  const getDotColor = (status) => {
    switch (status) {
      case 'present': return 'bg-[#10b981]';
      case 'absent':  return 'bg-[#f87171]';
      default:        return '';
    }
  };

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!student) return (
    <div className="flex flex-col items-center justify-center h-[60vh]">
      <h2 className="text-2xl font-bold text-gray-700">Student Not Found</h2>
      <button onClick={() => navigate(-1)} className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg">
        Go Back
      </button>
    </div>
  );

  const latestFee    = paymentHistory[0];
  const isRegistered = student.code_status === 'used'; // ADDED: check if student registered

  return (
    <div className="space-y-6 fade-in w-full pb-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-[24px] font-[900] text-gray-900 leading-tight">Student Profile</h1>
            <p className="text-gray-500 font-bold text-[13px]">{student.name}</p>
          </div>
        </div>
        <Link
          to="/admin/students/add"
          className="bg-[#3b82f6] hover:bg-blue-700 text-white flex items-center justify-center px-6 py-2.5 rounded-xl text-sm font-bold transition-transform shadow-sm"
        >
          <UserPlus size={18} className="mr-2" /> Add New Student
        </Link>
      </div>

      {/* Basic Information */}
      <div className="bg-white rounded-[24px] p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
        <h3 className="text-sm font-[900] text-gray-900 mb-6 uppercase tracking-wider">
          Basic Information
        </h3>
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="w-32 h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200 shadow-sm">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=eff6ff&color=3b82f6&size=128`}
              alt={student.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6 flex-1">
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Full Name</p>
              <p className="text-[14px] font-[700] text-gray-900">{student.name}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Grade</p>
              <p className="text-[14px] font-[700] text-gray-900">{student.grade || '—'}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Enrolled Classes</p>
              <p className="text-[14px] font-[700] text-gray-900">
                {enrolledClasses.length > 0 ? enrolledClasses.map(c => c.name).join(', ') : '—'}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Parent Name</p>
              <p className="text-[14px] font-[700] text-gray-900">{student.parent_name || '—'}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Parent Phone</p>
              <p className="text-[14px] font-[700] text-gray-900">{student.parent_contact || '—'}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Fee Status</p>
              <span className={`px-3 py-1 rounded-full text-[10px] font-[900] uppercase tracking-wider ${getFeeColor(latestFee?.status)}`}>
                {latestFee?.status || 'No fees'}
              </span>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Parent Email</p>
              <p className="text-[14px] font-[700] text-gray-900">{student.parent_email || '—'}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Address</p>
              <p className="text-[14px] font-[700] text-gray-900">{student.address || '—'}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Attendance</p>
              <p className="text-[14px] font-[700] text-gray-900">
                {attendance.percentage ? `${attendance.percentage}%` : '—'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── ADDED: Registration Code Card ── */}
      {student.registration_code && (
        <div className={`rounded-[24px] p-8 border-2 ${
          isRegistered
            ? 'bg-[#f0fdf4] border-[#10b981]/30'  // green — registered
            : 'bg-[#eff6ff] border-[#3b82f6]/30'  // blue — pending
        }`}>

          <h3 className="text-sm font-[900] text-gray-900 mb-6 uppercase tracking-wider">
            Registration Code
          </h3>

          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">

            {/* Code Box */}
            <div className="bg-white border-2 border-dashed border-[#3b82f6]/30 rounded-2xl px-10 py-6 text-center min-w-[200px]">
              <p className="text-[11px] font-[900] text-gray-400 uppercase tracking-widest mb-2">
                Student Code
              </p>
              <p className="text-[36px] font-[900] text-[#3b82f6] tracking-widest">
                {student.registration_code}
              </p>
            </div>

            {/* QR Code (Compact) */}
            {student.qr_code_data && (
              <div className="bg-white rounded-xl border-2 border-gray-100 p-3">
                <p className="text-[10px] font-[900] text-gray-400 uppercase tracking-widest mb-2 text-center">
                  QR Code
                </p>
                <QRCodeDisplay 
                  qrCodeData={student.qr_code_data} 
                  studentId={student.id} 
                  studentName={student.name}
                  compact={true}
                />
              </div>
            )}

            {/* Status + Info + Actions */}
            <div className="flex flex-col gap-4 flex-1">

              {/* Status Badge */}
              <div>
                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-[900] uppercase tracking-wider ${
                  isRegistered
                    ? 'bg-[#10b981] text-white'
                    : 'bg-[#fbbf24] text-white'
                }`}>
                  {isRegistered ? (
                    <><CheckCircle size={14} /> Registered</>
                  ) : (
                    <>⏳ Pending Registration</>
                  )}
                </span>
              </div>

              {/* Info Message */}
              <p className="text-[13px] font-bold text-gray-500">
                {isRegistered
                  ? `${student.name} has successfully registered using this code and can now log into their student portal.`
                  : `Give this code to ${student.name}. They will use it to register and access their student portal.`
                }
              </p>

              {/* Copy Button — only show if not yet registered */}
              {!isRegistered && (
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-[900] text-[13px] transition-all w-fit shadow-sm ${
                    copied
                      ? 'bg-[#10b981] text-white'
                      : 'bg-[#3b82f6] hover:bg-blue-700 text-white'
                  }`}
                >
                  {copied ? (
                    <><CheckCircle size={16} /> Copied!</>
                  ) : (
                    <><Copy size={16} /> Copy Code</>
                  )}
                </button>
              )}

            </div>
          </div>
        </div>
      )}
      {/* ── END Registration Code Card ── */}

      {/* Payment History */}
      <div className="bg-white rounded-[24px] p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
        <h3 className="text-sm font-[900] text-gray-900 mb-6 uppercase tracking-wider">
          Payment History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-center table-auto">
            <thead>
              <tr className="border-b border-gray-100 text-gray-800">
                <th className="py-4 font-[900] text-[12px] uppercase">Month</th>
                <th className="py-4 font-[900] text-[12px] uppercase">Class</th>
                <th className="py-4 font-[900] text-[12px] uppercase">Amount</th>
                <th className="py-4 font-[900] text-[12px] uppercase">Status</th>
                <th className="py-4 font-[900] text-[12px] uppercase text-right">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-gray-400 font-bold">
                    No payment records found
                  </td>
                </tr>
              ) : (
                paymentHistory.map((p) => (
                  <tr key={p.id} className="border-b border-gray-50">
                    <td className="py-5 font-[700] text-gray-600 text-[13px]">{p.month} {p.year}</td>
                    <td className="py-5 font-[700] text-gray-600 text-[13px]">{p.class_name || '—'}</td>
                    <td className="py-5 font-[700] text-gray-900 text-[13px]">Rs. {Number(p.amount).toLocaleString()}</td>
                    <td className="py-5">
                      <span className={`px-4 py-1.5 rounded-lg text-[10px] font-[900] uppercase tracking-wider ${getFeeColor(p.status)}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-5 text-right font-[700] text-[13px]">
                      <button
                        onClick={async () => {
                          try {
                            const res = await api.get(`/fees/${p.id}/receipt`);
                            alert(JSON.stringify(res.data.data, null, 2));
                          } catch {
                            alert('Receipt not available');
                          }
                        }}
                        className="flex items-center gap-1.5 ml-auto text-gray-900 hover:text-[#3b82f6] transition-colors"
                      >
                        <Eye size={16} /> View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Attendance Calendar */}
      <div className="bg-white rounded-[24px] p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-sm font-[900] text-gray-900 uppercase tracking-wider">
            Attendance Calendar — {currentMonth} {currentYear}
          </h3>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></div>
              <span className="text-[11px] font-[900] text-gray-500 uppercase">Present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#f87171]"></div>
              <span className="text-[11px] font-[900] text-gray-500 uppercase">Absent</span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-[#10b981]/10 rounded-2xl p-4 text-center">
            <p className="text-[24px] font-[900] text-[#10b981]">{attendance.attended || 0}</p>
            <p className="text-[11px] font-[900] text-gray-500 uppercase mt-1">Present</p>
          </div>
          <div className="bg-[#f87171]/10 rounded-2xl p-4 text-center">
            <p className="text-[24px] font-[900] text-[#f87171]">
              {(attendance.total_sessions || 0) - (attendance.attended || 0)}
            </p>
            <p className="text-[11px] font-[900] text-gray-500 uppercase mt-1">Absent</p>
          </div>
          <div className="bg-[#3b82f6]/10 rounded-2xl p-4 text-center">
            <p className="text-[24px] font-[900] text-[#3b82f6]">{attendance.percentage || 0}%</p>
            <p className="text-[11px] font-[900] text-gray-500 uppercase mt-1">Rate</p>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="max-w-md mx-auto">
          <div className="grid grid-cols-7 gap-3 mb-4 text-center">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
              <div key={day} className="text-[11px] font-[900] text-gray-400 uppercase">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-3">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square"></div>
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const status = calendarAttendance[day];
              return (
                <div
                  key={day}
                  className={`aspect-square flex items-center justify-center text-[13px] font-[800] rounded-xl relative cursor-default transition-all duration-200 border ${getDayColor(status)}`}
                >
                  {day}
                  {status && (
                    <div className={`absolute -bottom-1 w-1 h-1 rounded-full ${getDotColor(status)}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Link
          to={`/admin/students/edit/${id}`}
          className="flex-1 bg-[#3b82f6] hover:bg-blue-700 text-white py-3.5 rounded-xl font-[900] text-sm shadow-sm transition-transform active:scale-95 flex items-center justify-center"
        >
          Edit Student
        </Link>
        <Link
          to={`/admin/students/assign-class/${id}`}
          className="flex-1 bg-[#10b981] hover:bg-emerald-600 text-white py-3.5 rounded-xl font-[900] text-sm shadow-sm transition-transform active:scale-95 flex items-center justify-center"
        >
          Assign New Class
        </Link>
      </div>

    </div>
  );
};

export default StudentProfile;