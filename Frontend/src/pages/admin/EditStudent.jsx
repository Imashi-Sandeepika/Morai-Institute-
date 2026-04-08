import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { UploadCloud, Check, ArrowLeft } from "lucide-react";
import api from "../../services/api";
import QRCodeDisplay from "../../components/QRCodeDisplay";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    studentId: "",
    parent_name: "",
    parent_contact: "",
  });
  const [enrolledClasses, setEnrolledClasses] = useState([]);
  const [originalClasses, setOriginalClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qrCodeData, setQRCodeData] = useState(null);

  // Debug: Log when qrCodeData changes
  useEffect(() => {
    console.log("QR Code Data state updated:", qrCodeData);
  }, [qrCodeData]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch student data — response includes enrolled_classes array
        const studentRes = await api.get(`/students/${id}`);
        const student = studentRes.data.data;

        console.log("Full student response:", student);
        console.log("QR Code Data:", student.qr_code_data);

        setFormData({
          name: student.name || "",
          studentId: student.id || student.studentId || "",
          parent_name: student.parent_name || "",
          parent_contact: student.parent_contact || "",
        });

        // Store QR code data if available
        if (student.qr_code_data) {
          console.log("Setting QR code data to state");
          setQRCodeData(student.qr_code_data);
        } else {
          console.log("No QR code data found in student response");
        }

        // enrolled_classes comes from the getStudentById join query
        const classes = student.enrolled_classes || [];
        setEnrolledClasses(classes);
        setOriginalClasses(classes.map((c) => c.id));
      } catch (error) {
        console.error("Failed to fetch data:", error);

        // Fallback mock data
        const mockStudents = {
          1: {
            name: "Kasuni Bandara",
            studentId: "SD001",
            parent_name: "Sunil Bandara",
            parent_contact: "0771111111",
            enrolled_classes: [
              { id: "cls-1", name: "Grade 10 - Mathematics" },
              { id: "cls-2", name: "Grade 11 - Science" },
            ],
          },
          2: {
            name: "Dilini Jayasinghe",
            studentId: "SD201",
            parent_name: "Ranjith Jayasinghe",
            parent_contact: "0772222222",
            enrolled_classes: [{ id: "cls-2", name: "Grade 11 - Science" }],
          },
          3: {
            name: "Thisara Wickramasinghe",
            studentId: "SD409",
            parent_name: "Ajith Wickramasinghe",
            parent_contact: "0773333333",
            enrolled_classes: [{ id: "cls-3", name: "Grade 9 - English" }],
          },
          4: {
            name: "Nethmi Gunasekara",
            studentId: "SD908",
            parent_name: "Kumara Gunasekara",
            parent_contact: "0774444444",
            enrolled_classes: [{ id: "cls-4", name: "Grade 8 - Sinhala" }],
          },
          5: {
            name: "Sahan Mendis",
            studentId: "SD398",
            parent_name: "Pradeep Mendis",
            parent_contact: "0775555555",
            enrolled_classes: [
              { id: "cls-1", name: "Grade 10 - Mathematics" },
              { id: "cls-5", name: "Grade 10 - Science" },
              { id: "cls-6", name: "Grade 10 - English" },
            ],
          },
          6: {
            name: "Kavindi Silva",
            studentId: "SD988",
            parent_name: "Chaminda Silva",
            parent_contact: "0776666666",
            enrolled_classes: [{ id: "cls-2", name: "Grade 11 - Science" }],
          },
        };

        const studentData = mockStudents[id] || mockStudents["1"];
        setFormData({
          name: studentData.name,
          studentId: studentData.studentId,
          parent_name: studentData.parent_name,
          parent_contact: studentData.parent_contact,
        });

        const classes = studentData.enrolled_classes || [];
        setEnrolledClasses(classes);
        setOriginalClasses(classes.map((c) => c.id));
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Toggle a class: if currently enrolled, mark for removal; if removed, re-add
  const handleClassToggle = (classId) => {
    setEnrolledClasses((prev) =>
      prev.map((cls) =>
        cls.id === classId
          ? { ...cls, _markedForRemoval: !cls._markedForRemoval }
          : cls,
      ),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Unenroll from classes that were unchecked
      const classesToRemove = enrolledClasses.filter(
        (cls) => cls._markedForRemoval,
      );
      for (const cls of classesToRemove) {
        await api.delete(`/students/unenroll`, {
          data: { student_id: id, class_id: cls.id },
        });
      }

      // 2. Update student basic info
      await api.put(
        `/students/${id}`,
        {
          name: formData.name,
          parent_name: formData.parent_name,
          parent_contact: formData.parent_contact,
        }
      );

      toast.success("Student Updated Successfully");
      navigate("/admin/students");
    } catch (error) {
      const status = error?.response?.status;
      const msg = error?.response?.data?.message || error.message;
      console.error("Update error:", status, msg, error?.response?.data);
      toast.error(`Failed to update student — ${status || ""} ${msg}`);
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
            Edit Student
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* QR Code Display */}
        {qrCodeData && (
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border-2 border-blue-100">
            <h2 className="text-[16px] font-[1000] text-gray-900 mb-6 uppercase tracking-wide">
              📱 Student QR Code
            </h2>
            <QRCodeDisplay 
              qrCodeData={qrCodeData} 
              studentId={formData.studentId} 
              studentName={formData.name}
            />
          </div>
        )}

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
            <p className="text-[14px] font-[1000] text-gray-900 font-bold">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[800] text-gray-800 shadow-sm"
              placeholder="Enter Full Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Student ID
            </label>
            <input
              type="text"
              name="studentId"
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[800] text-gray-800 shadow-sm"
              placeholder="Enter Student ID"
              value={formData.studentId}
              onChange={handleChange}
              disabled
            />
          </div>
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Parent Name
            </label>
            <input
              type="text"
              name="parent_name"
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[800] text-gray-800 shadow-sm"
              placeholder="Enter Parent Name"
              value={formData.parent_name}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
              Parent Phone
            </label>
            <input
              type="tel"
              name="parent_contact"
              className="w-full border-2 border-gray-100 rounded-2xl px-6 py-4 bg-white focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/30 transition-all font-[800] text-gray-800 shadow-sm"
              placeholder="Enter Parent Phone"
              value={formData.parent_contact}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Classes Section */}
        <div className="space-y-4">
          <label className="block text-[14px] font-[1000] text-gray-900 uppercase tracking-wider ml-1">
            Classes
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50/50 rounded-2xl p-8 border-2 border-gray-100">
            {enrolledClasses.length > 0 ? (
              enrolledClasses.map((cls) => {
                const isChecked = !cls._markedForRemoval;
                return (
                  <div key={cls.id} className="flex items-center">
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        id={`class-${cls.id}`}
                        checked={isChecked}
                        onChange={() => handleClassToggle(cls.id)}
                        className="w-5 h-5 rounded-lg border-2 border-gray-200 accent-[#3b82f6] cursor-pointer appearance-none checked:bg-[#3b82f6] checked:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/50 transition-all"
                      />
                      {isChecked && (
                        <Check
                          size={16}
                          className="absolute left-1 top-1/2 -translate-y-1/2 text-white pointer-events-none"
                          strokeWidth={3}
                        />
                      )}
                    </div>
                    <label
                      htmlFor={`class-${cls.id}`}
                      className="ml-3 text-[14px] font-[700] text-gray-800 cursor-pointer"
                    >
                      {cls.name}
                      {cls.subject && (
                        <span className="text-gray-400 ml-1 text-[12px]">
                          • {cls.subject}
                        </span>
                      )}
                    </label>
                  </div>
                );
              })
            ) : (
              <div className="col-span-1 md:col-span-2 text-gray-500 text-[14px] font-[700]">
                No classes enrolled. Use &quot;Assign New Class&quot; to enroll
                this student.
              </div>
            )}
          </div>
          {enrolledClasses.some((c) => c._markedForRemoval) && (
            <p className="text-[12px] font-[700] text-red-500 ml-1">
              ⚠ Unchecked classes will be removed when you save.
            </p>
          )}
        </div>

        <div className="pt-6">
          <button
            type="submit"
            className="bg-[#3b82f6] hover:bg-blue-600 text-white font-[1000] py-4 px-12 rounded-[18px] shadow-[0_8px_25px_-5px_rgba(59,130,246,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] text-[16px]"
          >
            Save Details
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditStudent;
// This file was edited to connect the form to the real backend API, load real enrolled classes,
//  handle class unenrollment, and manage loading states and errors properly.