import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { UploadCloud, ArrowLeft } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

const EditTeacher = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "",
    monthly_salary: "",
    status: "Active",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get(`/teachers/profile/${id}`);
        if (res.data && res.data.data) {
          setFormData(res.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch teacher:", error);
        setError(error.response?.data?.message || "Failed to load teacher data");
        toast.error("Failed to load teacher data");
      } finally {
        setLoading(false);
      }
    };
    fetchTeacher();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      await api.put(`/teachers/profile/${id}`, formData);
      toast.success("Teacher Updated Successfully");
      navigate("/admin/teachers");
    } catch (error) {
      console.error("Failed to update teacher:", error);
      const errorMessage = error.response?.data?.message || "Failed to update teacher";
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  if (loading)
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="space-y-6 fade-in w-full pb-10 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6 w-full">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-xl bg-white border-2 border-gray-100 text-gray-400 hover:text-[#3b82f6] hover:border-[#3b82f6]/30 hover:bg-[#3b82f6]/5 transition-all group"
          >
            <ArrowLeft size={20} strokeWidth={2.5} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <h1 className="text-[28px] font-[1000] text-gray-900 tracking-tight leading-tight">
            Edit Teacher
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Upload Profile Picture */}
        <div className="w-full">
          <label className="flex items-center gap-2 text-[14px] font-[1000] text-gray-900 mb-4 uppercase tracking-wider">
            <div className="bg-[#3b82f6] text-white rounded p-0.5">
              <UploadCloud size={16} strokeWidth={3} />
            </div>
            Upload Profile Picture
          </label>
          <div className="border-2 border-dashed border-gray-100 rounded-[28px] bg-white flex flex-col items-center justify-center py-12 px-4 cursor-pointer hover:border-[#3b82f6]/50 transition-all group">
            <div className="bg-[#3b82f6] text-white rounded-xl p-2.5 mb-3 shadow-[0_8px_20px_-5px_rgba(59,130,246,0.4)] group-hover:scale-110 transition-transform">
              <UploadCloud size={24} strokeWidth={2.5} />
            </div>
            <p className="text-[14px] font-[1000] text-gray-900">
              Click to upload
            </p>
            <p className="text-[12px] font-[700] text-gray-400 mt-1 text-center">
              or drag and drop your file here
              <br />
              JPG, PNG or PDF (max. 5MB)
            </p>
          </div>
        </div>

        {/* Form Fields Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              className="w-full border-2 border-gray-50 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-bold text-gray-800 placeholder-gray-300 shadow-sm"
              placeholder="Enter Full Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              className="w-full border-2 border-gray-50 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-bold text-gray-800 placeholder-gray-300 shadow-sm"
              placeholder="Enter Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              className="w-full border-2 border-gray-50 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-bold text-gray-800 placeholder-gray-300 shadow-sm"
              placeholder="Enter Subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Monthly Salary
            </label>
            <input
              type="text"
              name="monthly_salary"
              className="w-full border-2 border-gray-50 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-bold text-gray-800 placeholder-gray-300 shadow-sm"
              placeholder="Enter Salary Amount"
              value={formData.monthly_salary}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Status
            </label>
            <select
              name="status"
              className="w-full border-2 border-gray-50 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-bold text-gray-800 shadow-sm cursor-pointer"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="pt-6">
          <button
            type="submit"
            className="bg-[#3b82f6] hover:bg-blue-600 text-white font-[1000] py-4 px-14 rounded-[18px] shadow-[0_8px_25px_-5px_rgba(59,130,246,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] text-[16px]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTeacher;
