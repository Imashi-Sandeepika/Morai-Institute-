import React, { useEffect, useState } from "react";
import { Plus, Search, Eye, Edit } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

const ManageTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await api.get("/teachers/profile");
        if (res.data && res.data.success && res.data.data.length > 0) {
          // Map backend response to match frontend expectations
          const mappedTeachers = res.data.data.map(teacher => ({
            id: teacher.id,
            name: teacher.name,
            nic: teacher.nic || "N/A",
            subject: teacher.subject || "N/A",
            phone: teacher.phone || "N/A",
            salary: teacher.monthly_salary || 0,
            status: teacher.status || "Active",
            profilePicture: null
          }));
          setTeachers(mappedTeachers);
        } else {
          setTeachers([]);
          toast.info("No teachers found in the system");
        }
      } catch (err) {
        console.error("Error fetching teachers:", err);
        toast.error("Failed to load teachers data. Please try again.");
        setTeachers([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTeachers();

    // 2 seconds loading for table
    setTimeout(() => {
      setTableLoading(false);
    }, 2000); // 2 seconds

    // eslint-disable-next-line
  }, []);

  if (loading)
    return (
      <div className="h-full flex items-center justify-center font-bold text-gray-500 tracking-widest uppercase text-xs">
        Loading Institute Data...
      </div>
    );

  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Skeleton Row Component
  const SkeletonRow = () => (
    <tr className="group">
      <td className="py-5">
        <div className="flex items-center gap-4 pl-6 text-left">
          <div className="w-12 h-12 rounded-[18px] bg-gray-200 animate-pulse"></div>
          <div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-32 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded animate-pulse w-24"></div>
          </div>
        </div>
      </td>
      <td className="py-5">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-24 mx-auto"></div>
      </td>
      <td className="py-5">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28 mx-auto"></div>
      </td>
      <td className="py-5">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto"></div>
      </td>
      <td className="py-5">
        <div className="h-8 bg-gray-200 rounded-full animate-pulse w-24 mx-auto"></div>
      </td>
      <td className="py-5">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-12 mx-auto"></div>
      </td>
    </tr>
  );

  return (
    <div className="space-y-6 fade-in w-full pb-10">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[28px] font-[1000] text-gray-900 tracking-tight leading-tight">
            Teacher Management
          </h1>
          <p className="text-gray-500 font-bold text-[13px] mt-0.5 tracking-wider uppercase">
            Overview of your Institute's Faculty
          </p>
        </div>
        <Link
          to="/admin/teachers/add"
          className="bg-[#3b82f6] hover:bg-blue-700 text-white flex items-center justify-center px-8 py-3.5 rounded-xl text-sm font-[1000] transition-all transform hover:scale-[1.02] shadow-[0_8px_25px_-5px_rgba(59,130,246,0.4)] uppercase tracking-wider relative overflow-hidden group"
        >
          <span className="mr-2 text-lg">+</span> Add New Teacher
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-[-20deg]"></div>
        </Link>
      </div>

      <div className="bg-white rounded-[32px] p-6 lg:p-10 shadow-[0px_4px_30px_rgba(0,0,0,0.03)] border border-gray-100 mt-8">
        <div className="mb-10">
          <div className="relative group max-w-xl">
            <Search
              size={18}
              className="absolute left-7 top-1/2 -translate-y-1/2 text-gray-400 stroke-[3.5px] group-focus-within:text-[#3b82f6] transition-colors"
            />
            <input
              type="text"
              placeholder="Find Teacher by Name or Subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#f8fafc] border-2 border-transparent rounded-[20px] py-4.5 pl-16 pr-8 focus:outline-none focus:border-[#3b82f6]/20 focus:bg-white font-bold text-[14px] text-gray-700 placeholder-gray-400 transition-all shadow-inner"
            />
          </div>
        </div>

        <div className="overflow-x-auto relative">
          {tableLoading ? (
            // Loading State with Skeleton and Spinner
            <div className="relative min-h-[400px]">
              <table className="w-full text-center table-auto border-separate border-spacing-y-0">
                <thead>
                  <tr className="border-b-2 border-gray-100">
                    <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                      Faculty Profile
                    </th>
                    <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                      Department
                    </th>
                    <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                      NIC Number
                    </th>
                    <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                      Monthly Stipend
                    </th>
                    <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                      Contract Status
                    </th>
                    <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                      Operations
                    </th>
                  </tr>
                </thead>
                <tbody className="before:block before:h-4">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <SkeletonRow key={item} />
                  ))}
                </tbody>
              </table>
              {/* Centered Spinner Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-[2px]">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <div className="text-gray-500 text-sm font-bold animate-pulse">
                    Loading teachers data... Please wait
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Actual Table Data
            <table className="w-full text-center table-auto border-separate border-spacing-y-0">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                    Faculty Profile
                  </th>
                  <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                    Department
                  </th>
                  <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                    NIC Number
                  </th>
                  <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                    Monthly Stipend
                  </th>
                  <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                    Contract Status
                  </th>
                  <th className="pb-6 font-[1000] text-gray-900 text-[11px] uppercase tracking-widest opacity-50">
                    Operations
                  </th>
                </tr>
              </thead>
              <tbody className="before:block before:h-4">
                {filteredTeachers.map((teacher, index) => (
                  <tr
                    key={teacher.id || teacher._id}
                    className="group hover:bg-[#f8fafc] transition-all duration-300"
                  >
                    <td className="py-5">
                      <div className="flex items-center gap-4 pl-6 text-left">
                        <div className="w-12 h-12 rounded-[18px] overflow-hidden bg-white shadow-md border border-gray-100 p-0.5">
                          <img
                            src={
                              teacher.profilePicture ||
                              `https://ui-avatars.com/api/?name=${teacher.name}&background=eff6ff&color=3b82f6&bold=true`
                            }
                            alt={teacher.name}
                            className="w-full h-full object-cover rounded-[15px]"
                          />
                        </div>
                        <div>
                          <p className="font-[1000] text-gray-900 text-[14px] leading-tight">
                            {teacher.name}
                          </p>
                          <p className="text-gray-400 font-bold text-[11px] mt-0.5">
                            {teacher.phone}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 font-bold text-gray-700 text-[12px] uppercase tracking-tight">
                      {teacher.subject}
                    </td>
                    <td className="py-5 font-bold text-[#3b82f6] text-[12px] tracking-widest">
                      {teacher.nic}
                    </td>
                    <td className="py-5 font-semibold text-gray-600 text-sm tracking-wide">
                      Rs{" "}
                      {teacher.salary ? teacher.salary.toLocaleString() : "N/A"}
                    </td>
                    <td className="py-5">
                      <span
                        className={`px-5 py-2.5 rounded-full text-[11px] font-[900] uppercase tracking-wider ${
                          teacher.status === "Inactive"
                            ? "bg-red-50 text-red-500"
                            : "bg-[#10b981]/10 text-[#10b981]"
                        }`}
                      >
                        {teacher.status || "Active"}
                      </span>
                    </td>
                    <td className="py-5">
                      <div className="flex items-center justify-center gap-4">
                        <Link
                          to={`/admin/teachers/${teacher.id || teacher._id}`}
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

export default ManageTeachers;
// adding loading animation to teacher
