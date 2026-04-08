import React, { useEffect, useState } from "react";
import { Search, Eye, Edit, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch students
        const studentsRes = await api.get("/students");
        
        if (studentsRes.data && studentsRes.data.success && studentsRes.data.data && studentsRes.data.data.length > 0) {
          // Map backend response to match frontend expectations
          const mappedStudents = studentsRes.data.data.map(student => ({
            _id: student.id,
            id: student.id,
            studentId: student.id.substring(0, 8).toUpperCase(), // Use first 8 chars of UUID as ID
            name: student.name || "N/A",
            className: student.enrolled_classes && student.enrolled_classes.length > 0 
              ? student.enrolled_classes[0].name 
              : "N/A",
            parent: student.parent_name || "N/A",
            phone: student.parent_contact || "N/A",
            status: "Unpaid", // Default - you can enhance this by checking fees table
            profilePicture: null
          }));
          
          setStudents(mappedStudents);
          setFilteredStudents(mappedStudents);
          console.log("Mapped students:", mappedStudents);
        } else {
          setStudents([]);
          setFilteredStudents([]);
        }

        // Fetch classes
        const classesRes = await api.get("/classes");
        
        if (classesRes.data && classesRes.data.success && classesRes.data.data && classesRes.data.data.length > 0) {
          // Map class response
          const mappedClasses = classesRes.data.data.map(cls => ({
            _id: cls.id,
            name: cls.name
          }));
          setClasses(mappedClasses);
        } else {
          setClasses([]);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error("Failed to load students data. Please try again.");
        setStudents([]);
        setFilteredStudents([]);
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();

    // 2 seconds loading for table
    setTimeout(() => {
      setTableLoading(false);
    }, 2000);

    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (selectedClass === "" && searchTerm === "") {
      setFilteredStudents(students);
    } else {
      let filtered = students;
      
      // Filter by class
      if (selectedClass !== "") {
        filtered = filtered.filter(student => student.className === selectedClass);
      }
      
      // Filter by search term
      if (searchTerm !== "") {
        filtered = filtered.filter(student =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      
      setFilteredStudents(filtered);
    }
  }, [selectedClass, searchTerm, students]);

  if (loading)
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  // 👇 ADD SKELETON ROW COMPONENT
  const SkeletonRow = () => (
    <tr className="border-b border-gray-50">
      <td className="py-3">
        <div className="flex justify-center">
          <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
        </div>
      </td>
      <td className="py-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-16 mx-auto"></div>
      </td>
      <td className="py-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28 mx-auto"></div>
      </td>
      <td className="py-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-32 mx-auto"></div>
      </td>
      <td className="py-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-24 mx-auto"></div>
      </td>
      <td className="py-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28 mx-auto"></div>
      </td>
      <td className="py-3">
        <div className="h-7 bg-gray-200 rounded-full animate-pulse w-20 mx-auto"></div>
      </td>
      <td className="py-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-12 mx-auto"></div>
      </td>
    </tr>
  );

  const getStatusStyle = (status) => {
    switch (status) {
      case "Paid":
        return "bg-[#10b981] text-white";
      case "Unpaid":
        return "bg-[#f87171] text-white";
      case "Partial":
        return "bg-[#f59e0b] text-white";
      default:
        return "bg-gray-400 text-white";
    }
  };

  return (
    <div className="space-y-6 fade-in w-full pb-10">
      <div className="flex justify-between items-start mb-6 w-full">
        <div>
          <h1 className="text-[28px] font-[900] text-gray-900 tracking-tight leading-tight">
            Student Management
          </h1>
          <p className="text-gray-500 font-bold text-[13px] mt-0.5 tracking-wider">
            Manage all students in your Institute
          </p>
        </div>
        <Link
          to="/admin/students/add"
          className="bg-[#3b82f6] hover:bg-blue-700 text-white flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold transition-transform transform shadow-sm relative overflow-hidden group"
        >
          <span className="mr-2 text-lg leading-none">+</span> Add New Student
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
        </Link>
      </div>

      <div className="bg-white rounded-[24px] p-6 lg:p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 mt-8">
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 stroke-[3px]"
              />
              <input
                type="text"
                placeholder="Filter By Student Name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#f3f4f6] border-none rounded-full py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 font-bold text-sm text-gray-700 placeholder-gray-400 transition-shadow"
              />
            </div>
            <div className="relative">
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
              >
                <option value="">All Classes</option>
                {classes.map((cls) => (
                  <option key={cls._id} value={cls.name}>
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

        {/* TABLE SECTION WITH LOADING ANIMATION */}
        <div className="overflow-x-auto relative">
          {tableLoading ? (
            // Loading State with Skeleton and Spinner
            <div className="relative min-h-[400px]">
              <table className="w-full text-center table-auto">
                <thead>
                  <tr className="border-b-2 border-gray-100">
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Profile
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Student ID
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Student Name
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Class
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Parent Name
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Parent Phone
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Fee Status
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <SkeletonRow key={item} />
                  ))}
                </tbody>
              </table>

              {/* Centered Spinner Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-[2px]">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <div className="text-gray-500 text-sm font-bold animate-pulse">
                    Loading students data... Please wait
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Actual Table Data
            <table className="w-full text-center table-auto">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Profile
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Student ID
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Student Name
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Class
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Parent Name
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Parent Phone
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Fee Status
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, index) => (
                  <tr
                    key={student._id || index}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-3">
                      <div className="flex justify-center flex-col items-center">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 shadow-sm border border-gray-200">
                          <img
                            src={
                              student.profilePicture ||
                              `https://ui-avatars.com/api/?name=${student.name}&background=eff6ff&color=3b82f6`
                            }
                            alt={student.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 font-semibold text-gray-700 text-[13px]">
                      {student.studentId}
                    </td>
                    <td className="py-3 font-extrabold text-gray-900 text-[14px]">
                      {student.name}
                    </td>
                    <td className="py-3 font-semibold text-gray-600 text-[13px] whitespace-nowrap">
                      {student.className}
                    </td>
                    <td className="py-3 font-semibold text-gray-600 text-[13px]">
                      {student.parent}
                    </td>
                    <td className="py-3 font-semibold text-gray-600 text-[13px]">
                      {student.phone}
                    </td>
                    <td className="py-3">
                      <div className="flex justify-center">
                        <span
                          className={`px-4 py-1.5 rounded-full text-[12px] font-bold shadow-sm inline-block min-w-[70px] text-center ${getStatusStyle(student.status)}`}
                        >
                          {student.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center justify-center gap-4">
                        <Link
                          to={`/admin/students/${student._id || index}`}
                          className="flex items-center gap-1.5 text-gray-900 font-bold text-[13px] hover:text-[#3b82f6] transition-colors"
                        >
                          <Eye size={16} className="stroke-[2.5px]" /> View
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageStudents;
// adding loading animation to student screen
