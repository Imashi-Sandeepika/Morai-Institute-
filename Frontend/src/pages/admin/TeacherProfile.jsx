import React, { useEffect, useState } from 'react';
import { ArrowLeft, UserPlus, Copy, CheckCircle } from 'lucide-react'; // ADDED: Copy, CheckCircle
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../services/api';

const TeacherProfile = () => {
  const navigate = useNavigate();
  const { id }   = useParams();

  const [teacher,         setTeacher]         = useState(null);
  const [assignedClasses, setAssignedClasses] = useState([]);
  const [loading,         setLoading]         = useState(true);
  const [deleting,        setDeleting]        = useState(false);
  const [copied,          setCopied]          = useState(false); // ADDED: copy state

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const teacherRes = await api.get(`/teachers/profile/${id}`);
        setTeacher(teacherRes.data.data);

        if (teacherRes.data.data.user_id) {
          const classRes = await api.get('/classes');
          const allClasses = classRes.data.data || [];
          const teacherClasses = allClasses.filter(
            c => c.teacher_id === teacherRes.data.data.user_id
          );
          setAssignedClasses(teacherClasses);
        }
      } catch (err) {
        console.error('Failed to load teacher:', err.response?.data);
      } finally {
        setLoading(false);
      }
    };
    fetchTeacherData();
  }, [id]);

  // ADDED: copy registration code to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(teacher.registration_code);
    setCopied(true);
    toast.success('Registration code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${teacher?.name}?`)) return;
    setDeleting(true);
    try {
      await api.delete(`/teachers/profile/${id}`);
      toast.success('Teacher deleted successfully');
      navigate('/admin/teachers');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete teacher');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!teacher) return (
    <div className="flex flex-col items-center justify-center h-[60vh]">
      <h2 className="text-2xl font-bold text-gray-700">Teacher Not Found</h2>
      <button onClick={() => navigate(-1)} className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg">
        Go Back
      </button>
    </div>
  );

  // Check if teacher has registered using the code
  const isRegistered = teacher.code_status === 'used';

  return (
    <div className="space-y-6 fade-in w-full pb-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-[24px] font-[900] text-gray-900 leading-tight">
              Teacher Profile
            </h1>
            <p className="text-gray-500 font-bold text-[13px]">{teacher.name}</p>
          </div>
        </div>
        <Link
          to="/admin/teachers/add"
          className="bg-[#3b82f6] hover:bg-blue-700 text-white flex items-center justify-center px-6 py-2.5 rounded-xl text-sm font-bold transition-transform shadow-sm"
        >
          <UserPlus size={18} className="mr-2" /> Add New Teacher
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
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(teacher.name)}&background=eff6ff&color=3b82f6&size=128&bold=true`}
              alt={teacher.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6 flex-1">
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Full Name</p>
              <p className="text-[14px] font-[700] text-gray-900">{teacher.name}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Phone Number</p>
              <p className="text-[14px] font-[700] text-gray-900">{teacher.phone || '—'}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Subject</p>
              <p className="text-[14px] font-[700] text-gray-900">{teacher.subject || '—'}</p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Monthly Salary</p>
              <p className="text-[14px] font-[700] text-gray-900">
                Rs. {teacher.monthly_salary
                  ? Number(teacher.monthly_salary).toLocaleString()
                  : 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Assigned Classes</p>
              <p className="text-[14px] font-[700] text-gray-900">
                {assignedClasses.length} class{assignedClasses.length !== 1 ? 'es' : ''}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-[900] text-gray-500 uppercase mb-1">Added On</p>
              <p className="text-[14px] font-[700] text-gray-900">
                {teacher.created_at
                  ? new Date(teacher.created_at).toLocaleDateString('en-GB')
                  : '—'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── ADDED: Registration Code Card ── */}
      {teacher.registration_code && (
        <div className={`rounded-[24px] p-8 border-2 ${
          isRegistered
            ? 'bg-[#f0fdf4] border-[#10b981]/30'  // green when registered
            : 'bg-[#eff6ff] border-[#3b82f6]/30'  // blue when pending
        }`}>

          {/* Section Title */}
          <h3 className="text-sm font-[900] text-gray-900 mb-6 uppercase tracking-wider">
            Registration Code
          </h3>

          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">

            {/* Code Box */}
            <div className="bg-white border-2 border-dashed border-[#3b82f6]/30 rounded-2xl px-10 py-6 text-center min-w-[200px]">
              <p className="text-[11px] font-[900] text-gray-400 uppercase tracking-widest mb-2">
                Teacher Code
              </p>
              <p className="text-[36px] font-[900] text-[#3b82f6] tracking-widest">
                {teacher.registration_code}
              </p>
            </div>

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
                  ? `${teacher.name} has successfully registered using this code and can now log into their dashboard.`
                  : `Give this code to ${teacher.name}. They will use it to register and access their teacher dashboard.`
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

      {/* Assigned Classes */}
      <div className="bg-white rounded-[24px] p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
        <h3 className="text-sm font-[900] text-gray-900 mb-6 uppercase tracking-wider">
          Assigned Classes
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-center table-auto">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 font-[900] text-gray-900 text-[12px] uppercase tracking-wide text-left">Class Name</th>
                <th className="py-4 font-[900] text-gray-900 text-[12px] uppercase tracking-wide">Subject</th>
                <th className="py-4 font-[900] text-gray-900 text-[12px] uppercase tracking-wide">Schedule</th>
                <th className="py-4 font-[900] text-gray-900 text-[12px] uppercase tracking-wide text-right">Monthly Fee</th>
              </tr>
            </thead>
            <tbody>
              {assignedClasses.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-gray-400 font-bold text-center">
                    No classes assigned yet
                  </td>
                </tr>
              ) : (
                assignedClasses.map((cls) => (
                  <tr key={cls.id} className="border-b border-gray-50">
                    <td className="py-5 font-[700] text-gray-900 text-[13px] text-left">{cls.name}</td>
                    <td className="py-5 font-[700] text-gray-600 text-[13px]">{cls.subject || '—'}</td>
                    <td className="py-5 font-[700] text-gray-600 text-[13px]">
                      {cls.schedule?.day || cls.schedule?.time || '—'}
                    </td>
                    <td className="py-5 font-[700] text-gray-900 text-[13px] text-right">
                      Rs. {cls.fee_amount ? Number(cls.fee_amount).toLocaleString() : 'N/A'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salary Payment History */}
      <div className="bg-white rounded-[24px] p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
        <h3 className="text-sm font-[900] text-gray-900 mb-6 uppercase tracking-wider text-left">
          Salary Payment History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-center table-auto">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 font-[900] text-gray-900 text-[12px] uppercase tracking-wide text-left">Month</th>
                <th className="py-4 font-[900] text-gray-900 text-[12px] uppercase tracking-wide text-left">Salary Amount</th>
                <th className="py-4 font-[900] text-gray-900 text-[12px] uppercase tracking-wide">Payment Status</th>
                <th className="py-4 font-[900] text-gray-900 text-[12px] uppercase tracking-wide text-right">Payment Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={4} className="py-8 text-gray-400 font-bold text-center">
                  Salary history coming soon
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Link
          to={`/admin/teachers/edit/${id}`}
          className="flex-1 bg-[#3b82f6] hover:bg-blue-700 text-white py-3.5 rounded-xl font-[900] text-sm shadow-sm transition-transform active:scale-95 flex items-center justify-center"
        >
          Edit Teacher
        </Link>
        <Link
          to={`/admin/classes/add`}
          className="flex-1 bg-[#10b981] hover:bg-emerald-600 text-white py-3.5 rounded-xl font-[900] text-sm shadow-sm transition-transform active:scale-95 flex items-center justify-center"
        >
          Assign New Class
        </Link>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex-1 bg-[#f87171] hover:bg-red-600 text-white py-3.5 rounded-xl font-[900] text-sm shadow-sm transition-transform active:scale-95 disabled:opacity-50"
        >
          {deleting ? 'Deleting...' : 'Delete Teacher'}
        </button>
      </div>

    </div>
  );
};

export default TeacherProfile;