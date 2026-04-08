import React, { useState, useEffect } from "react";
import { ArrowLeft, UserPlus, Eye, ChevronDown, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { generateClasses } from "../utils/classGenerator";

const ClassDetails = () => {
  const navigate = useNavigate();

  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const classesRes = await axios.get(
          "http://127.0.0.1:5000/api/admin/classes",
        );

        const classesData =
          classesRes.data && classesRes.data.length > 0
            ? classesRes.data
            : generateClasses(); // ✅ fallback

        setClasses(classesData);

        // Fetch all students
        const studentsRes = await axios.get(
          "http://localhost:5000/api/admin/students",
        );
        const studentsData =
          studentsRes.data && studentsRes.data.length > 0
            ? studentsRes.data
            : [
                {
                  _id: "1",
                  studentId: "SD001",
                  name: "Kasuni Bandara",
                  className: "Grade 10 - Mathematics",
                  parent: "Sunil Bandara",
                  phone: "0771111111",
                  status: "Paid",
                },
                {
                  _id: "2",
                  studentId: "SD201",
                  name: "Dilini Jayasinghe",
                  className: "Grade 11 - Science",
                  parent: "Ranjith Jayasinghe",
                  phone: "0772222222",
                  status: "Unpaid",
                },
                {
                  _id: "3",
                  studentId: "SD409",
                  name: "Thisara Wickramasinghe",
                  className: "Grade 9 - English",
                  parent: "Ajith Wickramasinghe",
                  phone: "0773333333",
                  status: "Paid",
                },
                {
                  _id: "4",
                  studentId: "SD908",
                  name: "Nethmi Gunasekara",
                  className: "Grade 8 - Sinhala",
                  parent: "Kumara Gunasekara",
                  phone: "0774444444",
                  status: "Partial",
                },
                {
                  _id: "5",
                  studentId: "SD398",
                  name: "Sahan Mendis",
                  className: "Grade 10 - Mathematics",
                  parent: "Pradeep Mendis",
                  phone: "0775555555",
                  status: "Unpaid",
                },
                {
                  _id: "6",
                  studentId: "SD988",
                  name: "Kavindi Silva",
                  className: "Grade 11 - Science",
                  parent: "Chaminda Silva",
                  phone: "0776666666",
                  status: "Paid",
                },
              ];
        setStudents(studentsData);
      } catch (err) {
        console.error("Backend Error, using dummy data:", err);

        setClasses(generateClasses());

        setStudents([
          {
            _id: "1",
            studentId: "SD001",
            name: "Kasuni Bandara",
            className: "Grade 10 - Mathematics",
            parent: "Sunil Bandara",
            phone: "0771111111",
            status: "Paid",
          },
          {
            _id: "2",
            studentId: "SD201",
            name: "Dilini Jayasinghe",
            className: "Grade 11 - Science",
            parent: "Ranjith Jayasinghe",
            phone: "0772222222",
            status: "Unpaid",
          },
          {
            _id: "3",
            studentId: "SD409",
            name: "Thisara Wickramasinghe",
            className: "Grade 9 - English",
            parent: "Ajith Wickramasinghe",
            phone: "0773333333",
            status: "Paid",
          },
          {
            _id: "4",
            studentId: "SD908",
            name: "Nethmi Gunasekara",
            className: "Grade 8 - Sinhala",
            parent: "Kumara Gunasekara",
            phone: "0774444444",
            status: "Partial",
          },
          {
            _id: "5",
            studentId: "SD398",
            name: "Sahan Mendis",
            className: "Grade 10 - Mathematics",
            parent: "Pradeep Mendis",
            phone: "0775555555",
            status: "Unpaid",
          },
          {
            _id: "6",
            studentId: "SD988",
            name: "Kavindi Silva",
            className: "Grade 11 - Science",
            parent: "Chaminda Silva",
            phone: "0776666666",
            status: "Paid",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      const filtered = students.filter(
        (student) => student.className === selectedClass.name,
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents([]);
    }
  }, [selectedClass, students]);

  const handleClassSelect = (classId) => {
    const selected = classes.find((cls) => cls._id === classId);
    setSelectedClass(selected);
  };

  if (loading)
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="space-y-8 fade-in w-full pb-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-xl bg-white border-2 border-gray-100 text-gray-400 hover:text-[#3b82f6] hover:border-[#3b82f6]/30 hover:bg-[#3b82f6]/5 transition-all group"
          >
            <ArrowLeft size={20} strokeWidth={2.5} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-[28px] font-[1000] text-gray-900 tracking-tight leading-none mb-1.5">
              Class Details
            </h1>
            <p className="text-gray-400 font-[800] text-[15px]">
              {selectedClass ? selectedClass.name : "Select a class"}
            </p>
          </div>
        </div>
        <button className="bg-[#3b82f6] hover:bg-blue-600 text-white flex items-center justify-center px-10 py-4 rounded-[18px] text-[16px] font-[1000] transition-all transform shadow-lg hover:scale-[1.02] active:scale-95">
          + Add New Teacher
        </button>
      </div>

      {/* Class Selection Dropdown */}
      <div className="bg-white rounded-[32px] p-10 lg:p-14 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
        <h3 className="text-[18px] font-[1000] text-gray-900 mb-8 uppercase tracking-wide">
          Select Class
        </h3>
        <div className="space-y-4">
          <label className="block text-[16px] font-[1000] text-gray-900">
            Choose a Class
          </label>
          <div className="relative">
            <select
              value={selectedClass ? selectedClass._id : ""}
              onChange={(e) => handleClassSelect(e.target.value)}
              className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
            >
              <option value="">Select a class...</option>
              {classes.map((cls) => (
                <option key={cls._id} value={cls._id}>
                  {cls.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              size={18}
            />
          </div>
        </div>
      </div>

      {selectedClass && (
        <>
          {/* Class Information Card */}
          <div className="bg-white rounded-[32px] p-10 lg:p-14 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
            <h3 className="text-[18px] font-[1000] text-gray-900 mb-12 uppercase tracking-wide">
              Class Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-32 gap-y-12">
              <div className="space-y-2">
                <p className="text-[14px] font-[1000] text-gray-900">
                  Class Name
                </p>
                <p className="text-[14px] font-bold text-gray-400">
                  {selectedClass.name}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[14px] font-[1000] text-gray-900">Subject</p>
                <p className="text-[14px] font-bold text-gray-400">
                  {selectedClass.subject}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[14px] font-[1000] text-gray-900">
                  Assigned Teacher
                </p>
                <p className="text-[14px] font-bold text-gray-400">
                  {selectedClass.teacher}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[14px] font-[1000] text-gray-900">
                  Number of Students
                </p>
                <p className="text-[14px] font-bold text-gray-400">
                  {filteredStudents.length}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[14px] font-[1000] text-gray-900">
                  Monthly Fee
                </p>
                <p className="text-[14px] font-bold text-gray-400">
                  Rs{" "}
                  {selectedClass.fee
                    ? selectedClass.fee.toLocaleString()
                    : "N/A"}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[14px] font-[1000] text-gray-900">
                  Schedule
                </p>
                <p className="text-[14px] font-bold text-gray-400">
                  {selectedClass.schedule || "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Students List Card */}
          <div className="bg-white rounded-[32px] p-10 lg:p-14 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
              <div className="space-y-4">
                <label className="block text-[16px] font-[1000] text-gray-900">
                  Filter Student
                </label>
                <div className="relative">
                  <select className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer">
                    <option>All</option>
                    <option>Paid</option>
                    <option>Unpaid</option>
                  </select>
                  <ChevronDown
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    size={18}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <label className="block text-[16px] font-[1000] text-gray-900 text-right md:text-left">
                  Select Date
                </label>
                {/* Date selection UI could be added here if needed, keeping it simple as per screenshot for now */}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-[18px] font-[1000] text-gray-900">
                Students <span className="ml-1">{filteredStudents.length}</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-center table-auto">
                  <thead>
                    <tr className="border-b-2 border-gray-50">
                      <th className="py-5 font-[1000] text-gray-900 text-[12px] text-left pl-6">
                        Student Name
                      </th>
                      <th className="py-5 font-[1000] text-gray-900 text-[12px]">
                        Parent Phone Number
                      </th>
                      <th className="py-5 font-[1000] text-gray-900 text-[12px]">
                        Fee Status
                      </th>
                      <th className="py-5 font-[1000] text-gray-900 text-[12px]">
                        Attendance Status (2026-02-20)
                      </th>
                      <th className="py-5 font-[1000] text-gray-900 text-[12px] text-right pr-6">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredStudents.map((student) => (
                      <tr
                        key={student._id}
                        className="hover:bg-gray-50/50 transition-colors group"
                      >
                        <td className="py-6 font-[1000] text-gray-900 text-[14px] text-left pl-6">
                          {student.name}
                        </td>
                        <td className="py-6 font-bold text-gray-500 text-[13px]">
                          {student.phone}
                        </td>
                        <td className="py-6">
                          <div className="flex justify-center">
                            <span
                              className={`px-5 py-2 rounded-[12px] text-[12px] font-[1000] shadow-sm min-w-[85px] transition-transform group-hover:scale-105 ${student.status === "Paid" ? "bg-[#10b981] text-white" : student.status === "Unpaid" ? "bg-[#f87171] text-white" : "bg-[#f59e0b] text-white"}`}
                            >
                              {student.status}
                            </span>
                          </div>
                        </td>
                        <td className="py-6">
                          <div className="flex justify-center">
                            <span className="bg-[#10b981] text-white px-5 py-2 rounded-[12px] text-[12px] font-[1000] shadow-sm transition-transform group-hover:scale-105">
                              Present
                            </span>
                          </div>
                        </td>
                        <td className="py-6 text-right pr-6">
                          <Link
                            to={`/admin/students/${student._id}`}
                            className="inline-flex items-center gap-2 font-[1000] text-[13px] text-gray-900 hover:text-[#3b82f6] transition-all"
                          >
                            <Eye size={18} /> View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ClassDetails;
// Test 1
