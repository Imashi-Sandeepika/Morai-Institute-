import React, { useState, useEffect } from "react";
import {
  ChevronDown,
  FileDown,
  BarChart3,
  Users,
  Landmark,
} from "lucide-react";
import api from "../../services/api";
import { toast } from "react-toastify";

const Reports = () => {
  const [activeTab, setActiveTab] = useState("Unpaid Fees");
  const [selectedClassFilter, setSelectedClassFilter] = useState("all");
  const [selectedMonthFilter, setSelectedMonthFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [unpaidFeesData, setUnpaidFeesData] = useState([]);
  const [monthlyIncomeData, setMonthlyIncomeData] = useState([]);
  const [attendanceReportData, setAttendanceReportData] = useState([]);
  const [teacherSalaryData, setTeacherSalaryData] = useState([]);

  // Mock data for classes and months
  const classes = [
    { id: 1, name: "Grade 10 - Mathematics" },
    { id: 2, name: "Grade 11 - Science" },
    { id: 3, name: "Grade 9 - English" },
    { id: 4, name: "Grade 8 - Sinhala" },
    { id: 5, name: "Grade 12 - Physics" },
    { id: 6, name: "Grade 7 - History" },
  ];

  const months = [
    { id: 1, name: "January 2026", value: "January 2026" },
    { id: 2, name: "February 2026", value: "February 2026" },
    { id: 3, name: "March 2026", value: "March 2026" },
    { id: 4, name: "April 2026", value: "April 2026" },
    { id: 5, name: "May 2026", value: "May 2026" },
    { id: 6, name: "June 2026", value: "June 2026" },
  ];

  // 👇 FETCH ALL REPORT DATA FROM BACKEND
  useEffect(() => {
    const fetchAllReports = async () => {
      try {
        setLoading(true);
        console.log("Fetching all reports from backend...");

        // Fetch Unpaid Fees
        const unpaidFeesRes = await api.get("/reports/unpaid-fees");
        console.log("Unpaid Fees:", unpaidFeesRes.data);
        setUnpaidFeesData(Array.isArray(unpaidFeesRes.data) ? unpaidFeesRes.data : []);

        // Fetch Monthly Income
        const incomeRes = await api.get("/reports/fee-summary");
        console.log("Monthly Income:", incomeRes.data);
        setMonthlyIncomeData(Array.isArray(incomeRes.data) ? incomeRes.data : []);

        // Fetch Attendance
        const attendanceRes = await api.get("/reports/attendance");
        console.log("Attendance:", attendanceRes.data);
        setAttendanceReportData(Array.isArray(attendanceRes.data) ? attendanceRes.data : []);

        // Fetch Teacher Salary
        const salaryRes = await api.get("/reports/teacher-salary");
        console.log("Teacher Salary:", salaryRes.data);
        setTeacherSalaryData(Array.isArray(salaryRes.data) ? salaryRes.data : []);

        toast.success("Reports loaded successfully");
      } catch (error) {
        console.error("Error fetching reports:", error);
        console.error("Error details:", error.response?.data);
        toast.error("Failed to load reports data");
        // Set empty arrays as fallback
        setUnpaidFeesData([]);
        setMonthlyIncomeData([]);
        setAttendanceReportData([]);
        setTeacherSalaryData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllReports();
  }, []);

  const tabs = [
    { name: "Unpaid Fees", icon: <Landmark size={18} className="mr-2" /> },
    { name: "Monthly Income", icon: <BarChart3 size={18} className="mr-2" /> },
    { name: "Attendance", icon: <Users size={18} className="mr-2" /> },
    { name: "Teacher Salary", icon: <Landmark size={18} className="mr-2" /> },
  ];

  // Filter functions
  const getFilteredUnpaidFees = () => {
    if (selectedClassFilter === "all") return unpaidFeesData;
    return unpaidFeesData.filter(
      (item) => item.classId === parseInt(selectedClassFilter),
    );
  };

  const getFilteredMonthlyIncome = () => {
    if (selectedMonthFilter === "all") return monthlyIncomeData;
    return monthlyIncomeData.filter(
      (item) => item.month === selectedMonthFilter,
    );
  };

  const getFilteredAttendance = () => {
    if (selectedClassFilter === "all") return attendanceReportData;
    return attendanceReportData.filter(
      (item) => item.classId === parseInt(selectedClassFilter),
    );
  };

  const getFilteredTeacherSalary = () => {
    if (selectedMonthFilter === "all") return teacherSalaryData;
    return teacherSalaryData.filter(
      (item) => item.month === selectedMonthFilter,
    );
  };

  // 👇 ADD SKELETON ROW COMPONENTS
  const SkeletonRow = ({ columns }) => (
    <tr className="border-b border-gray-50">
      {Array(columns)
        .fill()
        .map((_, index) => (
          <td key={index} className="py-6 px-4">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-24 mx-auto"></div>
          </td>
        ))}
    </tr>
  );

  const SkeletonUnpaidRow = () => (
    <tr className="border-b border-gray-50">
      <td className="py-6 pl-10">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-40"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28 mx-auto"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto"></div>
      </td>
      <td className="py-6 pr-10">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28"></div>
      </td>
    </tr>
  );

  const SkeletonIncomeRow = () => (
    <tr className="border-b border-gray-50">
      <td className="py-6 pl-32">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-24 mx-auto"></div>
      </td>
      <td className="py-6 pr-32">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-16 ml-auto"></div>
      </td>
    </tr>
  );

  const SkeletonAttendanceRow = () => (
    <tr className="border-b border-gray-50">
      <td className="py-6 pl-10">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-40"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-12 mx-auto"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-16 mx-auto"></div>
      </td>
      <td className="py-6 pr-10">
        <div className="h-8 bg-gray-200 rounded-full animate-pulse w-24 ml-auto"></div>
      </td>
    </tr>
  );

  const SkeletonSalaryRow = () => (
    <tr className="border-b border-gray-50">
      <td className="py-6 pl-10">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28 mx-auto"></div>
      </td>
      <td className="py-6">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto"></div>
      </td>
      <td className="py-6 pr-10">
        <div className="h-8 bg-gray-200 rounded-full animate-pulse w-24 ml-auto"></div>
      </td>
    </tr>
  );

  const renderTableHeader = () => {
    switch (activeTab) {
      case "Unpaid Fees":
        return (
          <tr className="border-b border-gray-50">
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-left pl-10">
              Student Name
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-left">
              Class
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider">
              Month
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider">
              Amount
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-left pr-10">
              Parent Number
            </th>
          </tr>
        );
      case "Monthly Income":
        return (
          <tr className="border-b border-gray-50">
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-left pl-32">
              Month
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider">
              Total Income
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-right pr-32">
              Growth
            </th>
          </tr>
        );
      case "Attendance":
        return (
          <tr className="border-b border-gray-50">
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-left pl-10">
              Student Name
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-left">
              Class
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider">
              Present Days
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider">
              Attendance %
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-right pr-10">
              Status
            </th>
          </tr>
        );
      case "Teacher Salary":
        return (
          <tr className="border-b border-gray-50">
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-left pl-10">
              Teacher Name
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-left">
              Class
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider">
              Month
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider">
              Amount
            </th>
            <th className="py-5 font-[900] text-gray-800 text-[12px] uppercase tracking-wider text-right pr-10">
              Payment Status
            </th>
          </tr>
        );
      default:
        return null;
    }
  };

  const renderTableBody = () => {
    if (loading) {
      // Show skeleton rows based on active tab
      switch (activeTab) {
        case "Unpaid Fees":
          return [1, 2, 3, 4, 5].map((item) => (
            <SkeletonUnpaidRow key={item} />
          ));
        case "Monthly Income":
          return [1, 2, 3, 4].map((item) => <SkeletonIncomeRow key={item} />);
        case "Attendance":
          return [1, 2, 3, 4, 5].map((item) => (
            <SkeletonAttendanceRow key={item} />
          ));
        case "Teacher Salary":
          return [1, 2, 3, 4, 5, 6].map((item) => (
            <SkeletonSalaryRow key={item} />
          ));
        default:
          return null;
      }
    }

    switch (activeTab) {
      case "Unpaid Fees":
        const filteredUnpaid = getFilteredUnpaidFees();
        return filteredUnpaid.map((record) => (
          <tr
            key={record.id}
            className="border-b border-gray-50 hover:bg-gray-50/20 transition-colors"
          >
            <td className="py-6 font-[800] text-gray-900 text-[14px] text-left pl-10">
              {record.name}
            </td>
            <td className="py-6 font-[600] text-gray-600 text-[14px] text-left">
              {record.className}
            </td>
            <td className="py-6 font-[600] text-gray-600 text-[14px]">
              {record.month}
            </td>
            <td className="py-6 font-[900] text-gray-900 text-[15px]">
              Rs {record.amount.toLocaleString()}
            </td>
            <td className="py-6 font-[600] text-gray-600 text-[14px] text-left pr-10">
              {record.phone}
            </td>
          </tr>
        ));
      case "Monthly Income":
        const filteredIncome = getFilteredMonthlyIncome();
        return filteredIncome.map((record) => (
          <tr
            key={record.id}
            className="border-b border-gray-50 hover:bg-gray-50/20 transition-colors"
          >
            <td className="py-6 font-[800] text-gray-900 text-[14px] text-left pl-32">
              {record.month}
            </td>
            <td className="py-6 font-[800] text-gray-600 text-[14px]">
              Rs. {record.totalIncome.toLocaleString()}
            </td>
            <td
              className={`py-6 font-[900] text-[14px] text-right pr-32 ${record.growthColor}`}
            >
              {record.growth}
            </td>
          </tr>
        ));
      case "Attendance":
        const filteredAttendance = getFilteredAttendance();
        return filteredAttendance.map((record) => (
          <tr
            key={record.id}
            className="border-b border-gray-50 hover:bg-gray-50/20 transition-colors"
          >
            <td className="py-6 font-[800] text-gray-900 text-[14px] text-left pl-10">
              {record.name}
            </td>
            <td className="py-6 font-[600] text-gray-600 text-[14px] text-left">
              {record.className}
            </td>
            <td className="py-6 font-[700] text-gray-800 text-[14px]">
              {record.days}
            </td>
            <td className="py-6 font-[700] text-gray-800 text-[14px]">
              {record.percentage}
            </td>
            <td className="py-6 text-right pr-10">
              <span
                className={`px-5 py-1.5 rounded-full text-[11px] font-[900] uppercase tracking-wider shadow-sm ${
                  record.status === "Good"
                    ? "bg-[#10b981] text-white"
                    : record.status === "Average"
                      ? "bg-[#f59e0b] text-white"
                      : "bg-[#f87171] text-white"
                }`}
              >
                {record.status}
              </span>
            </td>
          </tr>
        ));
      case "Teacher Salary":
        const filteredSalary = getFilteredTeacherSalary();
        return filteredSalary.map((record) => (
          <tr
            key={record.id}
            className="border-b border-gray-50 hover:bg-gray-50/20 transition-colors"
          >
            <td className="py-6 font-[800] text-gray-900 text-[14px] text-left pl-10">
              {record.name}
            </td>
            <td className="py-6 font-[600] text-gray-600 text-[14px] text-left">
              {record.className}
            </td>
            <td className="py-6 font-[600] text-gray-600 text-[14px]">
              {record.month}
            </td>
            <td className="py-6 font-[900] text-gray-900 text-[15px]">
              Rs {record.amount.toLocaleString()}
            </td>
            <td className="py-6 text-right pr-10">
              <span
                className={`px-5 py-1.5 rounded-full text-[11px] font-[900] uppercase tracking-wider shadow-sm ${
                  record.status === "Paid"
                    ? "bg-[#10b981] text-white"
                    : "bg-[#f87171] text-white"
                }`}
              >
                {record.status}
              </span>
            </td>
          </tr>
        ));
      default:
        return null;
    }
  };

  // Handle tab change to reset filters
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSelectedClassFilter("all");
    setSelectedMonthFilter("all");
  };

  return (
    <div className="space-y-6 fade-in w-full pb-10">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[28px] font-[900] text-gray-900 tracking-tight leading-tight">
            Reports
          </h1>
          <p className="text-gray-500 font-bold text-[13px] mt-0.5">
            View and export various reports
          </p>
        </div>
      </div>

      {/* Top Tabs */}
      <div className="bg-gray-100 p-1.5 rounded-[22px] flex items-center justify-between w-full max-w-4xl shadow-inner border border-gray-200/50">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => handleTabChange(tab.name)}
            className={`flex items-center justify-center flex-1 py-3 px-6 rounded-[18px] text-[14px] font-[900] transition-all duration-300 ${
              activeTab === tab.name
                ? "bg-white text-gray-900 shadow-lg transform scale-[1.02]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50/30"
            }`}
          >
            {tab.icon}
            {tab.name}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[24px] p-6 lg:p-10 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] border border-gray-100 mt-8 min-h-[550px]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 w-full">
          <div>
            <h2 className="text-[22px] font-[900] text-gray-900 tracking-tight leading-tight mb-2">
              {activeTab} Report
            </h2>

            {/* Dynamic Filter Section */}
            <div className="mt-8">
              <label className="block text-[12px] font-[900] text-gray-900 mb-3 uppercase tracking-wider">
                {activeTab === "Monthly Income" ||
                activeTab === "Teacher Salary"
                  ? "Filter By Month"
                  : "Filter By Class"}
              </label>
              <div className="relative max-w-sm">
                <select
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-4 flex items-center pl-5 pr-12 font-[800] text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
                  value={
                    activeTab === "Monthly Income" ||
                    activeTab === "Teacher Salary"
                      ? selectedMonthFilter
                      : selectedClassFilter
                  }
                  onChange={(e) => {
                    if (
                      activeTab === "Monthly Income" ||
                      activeTab === "Teacher Salary"
                    ) {
                      setSelectedMonthFilter(e.target.value);
                    } else {
                      setSelectedClassFilter(e.target.value);
                    }
                  }}
                >
                  <option value="all">
                    {activeTab === "Monthly Income" ||
                    activeTab === "Teacher Salary"
                      ? "All Months"
                      : "All Classes"}
                  </option>
                  {activeTab === "Monthly Income" ||
                  activeTab === "Teacher Salary"
                    ? months.map((month) => (
                        <option key={month.id} value={month.value}>
                          {month.name}
                        </option>
                      ))
                    : classes.map((cls) => (
                        <option key={cls.id} value={cls.id}>
                          {cls.name}
                        </option>
                      ))}
                </select>
                <ChevronDown
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={20}
                />
              </div>
            </div>
          </div>

          <div className="lg:mt-auto">
            <button className="bg-[#3b82f6] hover:bg-blue-700 text-white flex items-center justify-center px-10 py-4 rounded-2xl text-[15px] font-[900] transition-transform shadow-[0_8px_20px_-5px_rgba(59,130,246,0.6)] hover:-translate-y-1 active:scale-95 group">
              <FileDown
                size={20}
                className="mr-3 group-hover:translate-y-1 transition-transform"
              />
              Export PDF
            </button>
          </div>
        </div>

        <div className="overflow-x-auto w-full relative">
          <table className="w-full text-center table-auto">
            <thead>{renderTableHeader()}</thead>
            <tbody>
              {renderTableBody()}
              {/* Show empty state if no data and not loading */}
              {!loading &&
                ((activeTab === "Unpaid Fees" &&
                  getFilteredUnpaidFees().length === 0) ||
                  (activeTab === "Monthly Income" &&
                    getFilteredMonthlyIncome().length === 0) ||
                  (activeTab === "Attendance" &&
                    getFilteredAttendance().length === 0) ||
                  (activeTab === "Teacher Salary" &&
                    getFilteredTeacherSalary().length === 0)) && (
                  <tr>
                    <td
                      colSpan="5"
                      className="py-10 text-center text-gray-500 font-bold text-[14px]"
                    >
                      No data available for the selected filter
                    </td>
                  </tr>
                )}
            </tbody>
          </table>
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-[2px]">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <div className="text-gray-500 text-sm font-bold animate-pulse">
                  Loading report data... Please wait
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
// adding loading animation
