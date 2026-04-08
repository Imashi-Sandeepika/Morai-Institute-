import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { UploadCloud, ChevronDown } from 'lucide-react';
import api from '../../services/api';

const AddStudent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name:           '',
    parent_name:    '',
    parent_contact: '',
    parent_email:   '',
    grade:          '',
    class_id:       '',
    address:        ''
  });

  const [file,        setFile]        = useState(null);
  const [classes,     setClasses]     = useState([]);
  const [instituteId, setInstituteId] = useState('');
  const [loading,     setLoading]     = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const instituteRes = await api.get('/institutes');
        if (instituteRes.data.data.length > 0) {
          setInstituteId(instituteRes.data.data[0].id);
        }
        const classRes = await api.get('/classes');
        setClasses(classRes.data.data || []);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!instituteId) {
      toast.error('No institute found. Please create an institute first!');
      setLoading(false);
      return;
    }

    try {
      // Step 1 — Create student (backend auto generates ST code)
      const studentRes = await api.post('/students', {
        institute_id:   instituteId,
        name:           formData.name,
        grade:          formData.grade,
        parent_name:    formData.parent_name,
        parent_contact: formData.parent_contact,
        parent_email:   formData.parent_email,
        address:        formData.address
      });

      const newStudent = studentRes.data.data;

      // Step 2 — Auto enroll into selected class
      if (formData.class_id) {
        await api.post('/students/enroll', {
          student_id: newStudent.id,
          class_id:   formData.class_id
        });
      }

      // CHANGED: show code in toast and redirect to profile
      toast.success(
        `Student added! Code: ${newStudent.registration_code}`
      );

      // CHANGED: redirect to student profile to show the ST code
      navigate(`/admin/students/${newStudent.id}`);

    } catch (error) {
      console.log('Error:', error.response?.data);
      toast.error(error.response?.data?.message || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 fade-in w-full pb-10">
      <div className="flex justify-between items-start mb-10 w-full">
        <div>
          <h1 className="text-[28px] font-[900] text-gray-900 tracking-tight leading-tight">
            Add New Student
          </h1>
          {/* ADDED: helpful subtitle */}
          <p className="text-gray-500 font-bold text-[13px] mt-0.5">
            A registration code will be generated automatically
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">

        {/* Profile Picture Upload */}
        <div className="w-full">
          <label className="flex items-center gap-2 text-[14px] font-[900] text-gray-900 mb-4 uppercase tracking-wider cursor-pointer">
            <div className="bg-[#3b82f6] text-white rounded p-0.5">
              <UploadCloud size={18} strokeWidth={3} />
            </div>
            Upload Profile Picture
            <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
          </label>
          <div className="border-2 border-dashed border-gray-200 rounded-[28px] bg-white flex flex-col items-center justify-center py-10 px-4 cursor-pointer hover:border-[#3b82f6]/50 transition-all group relative">
            {file ? (
              <p className="text-blue-600 font-bold">{file.name}</p>
            ) : (
              <>
                <UploadCloud size={24} className="text-gray-400 mb-2" />
                <p className="text-[13px] font-[700] text-gray-500">JPG, PNG (max. 5MB)</p>
              </>
            )}
            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">

          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Student Name
            </label>
            <input
              type="text" name="name" required
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-[700] text-gray-800"
              placeholder="Enter Student Name"
              value={formData.name} onChange={handleChange}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Grade
            </label>
            <input
              type="text" name="grade"
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-[700] text-gray-800"
              placeholder="e.g. Grade 11"
              value={formData.grade} onChange={handleChange}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Parent Name
            </label>
            <input
              type="text" name="parent_name" required
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-[700] text-gray-800"
              placeholder="Enter Parent Name"
              value={formData.parent_name} onChange={handleChange}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Parent Number
            </label>
            <input
              type="tel" name="parent_contact" required
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-[700] text-gray-800"
              placeholder="Enter Parent Number"
              value={formData.parent_contact} onChange={handleChange}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Parent Email
            </label>
            <input
              type="email" name="parent_email"
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-[700] text-gray-800"
              placeholder="Enter Parent Email (Optional)"
              value={formData.parent_email} onChange={handleChange}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Enroll in Class
            </label>
            <div className="relative">
              <select
                name="class_id" value={formData.class_id} onChange={handleChange}
                className="w-full appearance-none border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-[700] text-gray-800 cursor-pointer"
              >
                <option value="">Select a Class (Optional)</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.subject ? `— ${c.subject}` : ''}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
            </div>
          </div>

          <div className="space-y-3 md:col-span-2">
            <label className="block text-[14px] font-[900] text-gray-900 uppercase tracking-wider">
              Address
            </label>
            <input
              type="text" name="address"
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-[700] text-gray-800"
              placeholder="Enter Address (Optional)"
              value={formData.address} onChange={handleChange}
            />
          </div>

        </div>

        <div className="pt-6">
          <button
            type="submit" disabled={loading}
            className="bg-[#3b82f6] hover:bg-blue-700 text-white font-[900] py-4 px-12 rounded-2xl shadow-lg transition-all text-[15px] disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Details & Generate Code'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddStudent;