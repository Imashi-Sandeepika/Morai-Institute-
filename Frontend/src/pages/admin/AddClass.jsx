import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // ADDED
import { toast } from 'react-toastify';
import { ChevronDown } from 'lucide-react';
import api from '../../services/api'; // CHANGED: use api.ts

const AddClass = () => {
  const navigate = useNavigate(); // ADDED

  const [formData, setFormData] = useState({
    name:        '',  // CHANGED: was className
    subject:     '',
    teacher_id:  '',  // CHANGED: was assignTeacher
    fee_amount:  '',  // CHANGED: was monthlyFee
    schedule:    ''
    // REMOVED: numberOfStudent — backend counts automatically
  });

  const [teachers, setTeachers]     = useState([]);
  const [instituteId, setInstituteId] = useState(''); // ADDED
  const [loading, setLoading]       = useState(false); // ADDED

useEffect(() => {
  const fetchData = async () => {
    try {
      const instituteRes = await api.get('/institutes');
      console.log('Institutes response:', instituteRes.data);

      if (instituteRes.data.data.length > 0) {
        setInstituteId(instituteRes.data.data[0].id);
        console.log('Institute ID:', instituteRes.data.data[0].id); // ← confirm this shows a UUID
      } else {
        toast.error('No institute found. Create an institute first!');
      }

      // Get teachers from teacher profile table
      try {
        const teachersRes = await api.get('/teachers/profile');
        const teacherProfiles = teachersRes.data.data || [];
        const assignableTeachers = teacherProfiles.filter((t) => t.linked_user_id);

        setTeachers(assignableTeachers);

        if (teacherProfiles.length === 0) {
          toast.info('No teacher profiles found. Add teacher profiles first.');
        } else if (assignableTeachers.length === 0) {
          toast.info('No teacher accounts are activated yet. Ask teachers to register using their code first.');
        }
      } catch {
        toast.error('Failed to load teacher profiles');
      }

    } catch (err) {
      console.log('Fetch error:', err.response?.data);
    }
  };
  fetchData();
}, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  // ADDED: check institute_id before sending
  if (!instituteId) {
    toast.error('No institute found. Please create an institute first.');
    setLoading(false);
    return;
  }

  try {
    await api.post('/classes', {
      institute_id: instituteId,
      name:         formData.name,
      subject:      formData.subject,
      teacher_id:   formData.teacher_id || undefined, // CHANGED: undefined instead of null
      fee_amount:   Number(formData.fee_amount),
      schedule: {
        day:  formData.schedule, // CHANGED: store in day field
        time: formData.schedule
      }
    });

    toast.success('Class Added Successfully');
    setFormData({
      name: '', subject: '', teacher_id: '', fee_amount: '', schedule: ''
    });
    navigate('/admin/classes');

  } catch (error) {
    console.log('Error:', error.response?.data);
    toast.error(error.response?.data?.message || 'Failed to add class');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="space-y-6 fade-in w-full pb-10">
      <div className="flex justify-between items-start mb-10 w-full">
        <div>
          <h1 className="text-[28px] font-[900] text-gray-900 tracking-tight leading-tight">
            Add New Class
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">

          {/* Class Name — CHANGED: name="name" */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Class Name
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[700] text-gray-800 placeholder-gray-400"
              placeholder="Enter Class Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* Subject — unchanged */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              required
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[700] text-gray-800 placeholder-gray-400"
              placeholder="Enter Subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

          {/* Assign Teacher — CHANGED: name="teacher_id", loads real teachers */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Assign Teacher
            </label>
            <div className="relative">
              <select
                name="teacher_id"
                value={formData.teacher_id}
                onChange={handleChange}
                className="w-full appearance-none border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[700] text-gray-800 cursor-pointer"
              >
                <option value="">Select a Teacher (Optional)</option>
                {teachers.map((t) => (
                  <option key={t.id} value={t.linked_user_id}>
                    {t.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                size={20}
              />
            </div>
          </div>

          {/* Monthly Fee — CHANGED: name="fee_amount" */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Monthly Fee (Rs.)
            </label>
            <input
              type="number"
              name="fee_amount"
              required
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[700] text-gray-800 placeholder-gray-400"
              placeholder="Enter Monthly Fee"
              value={formData.fee_amount}
              onChange={handleChange}
            />
          </div>

          {/* Schedule — unchanged */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Schedule
            </label>
            <input
              type="text"
              name="schedule"
              required
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[700] text-gray-800 placeholder-gray-400"
              placeholder="e.g. Saturday 9:00 AM"
              value={formData.schedule}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={loading} // ADDED
            className="bg-[#3b82f6] hover:bg-blue-700 text-white font-[900] py-4 px-12 rounded-2xl shadow-[0_8px_25px_-5px_rgba(59,130,246,0.5)] transition-all hover:-translate-y-1 active:scale-[0.98] text-[15px] disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Details'} {/* CHANGED */}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddClass;

// This file was edited to connect the form to the real backend API, load real teachers for assignment,
//  and handle loading states and errors properly.