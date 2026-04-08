import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Calendar,
  X,
  ClipboardList,
  QrCode,
  Search,
  FileText,
  CheckCircle2,
  History,
  User,
  Info,
  Check,
  ArrowLeft,
} from "lucide-react";

const ManageAttendance = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState("scanner"); // 'scanner' or 'records'
  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(true); // 👈 ADD THIS
  const [filters, setFilters] = useState({
    class: "All Classes",
    date: "",
    teacher: "All Teacher",
  });

  // State for manual marking filters
  const [manualFilters, setManualFilters] = useState({
    searchQuery: "",
    class: "Grade 10 - Mathematics",
    date: "2026-03-05",
  });

  // State for attendance records (mutable)
  const [attendanceRecords, setAttendanceRecords] = useState([
    {
      id: 1,
      name: "Kasuni Bandara",
      studentId: "SD001",
      className: "Grade 10 - Mathematics",
      date: "2026-03-05",
      status: "Present",
      time: "8.30 AM",
      teacher: "Nimal Perera",
    },
    {
      id: 2,
      name: "Anupa Madushanka",
      studentId: "SD002",
      className: "Grade 10 - Mathematics",
      date: "2026-03-05",
      status: "Absent",
      time: "-",
      teacher: "Nimal Perera",
    },
    {
      id: 3,
      name: "Chathura Wickramasingha",
      studentId: "SD003",
      className: "Grade 10 - Mathematics",
      date: "2026-03-05",
      status: "Present",
      time: "8.35 AM",
      teacher: "Nimal Perera",
    },
    {
      id: 4,
      name: "Lakshitha Perera",
      studentId: "SD004",
      className: "Grade 10 - Mathematics",
      date: "2026-03-05",
      status: "Absent",
      time: "-",
      teacher: "Nimal Perera",
    },
    {
      id: 5,
      name: "Gihan Dilshan",
      studentId: "SD005",
      className: "Grade 10 - Mathematics",
      date: "2026-03-05",
      status: "Present",
      time: "8.40 AM",
      teacher: "Nimal Perera",
    },
    {
      id: 6,
      name: "Kasuni Bandara",
      studentId: "SD001",
      className: "Grade 10 - Mathematics",
      date: "2026-03-06",
      status: "Present",
      time: "8.32 AM",
      teacher: "Nimal Perera",
    },
    {
      id: 7,
      name: "Anupa Madushanka",
      studentId: "SD002",
      className: "Grade 10 - Mathematics",
      date: "2026-03-06",
      status: "Present",
      time: "8.33 AM",
      teacher: "Nimal Perera",
    },
    {
      id: 8,
      name: "Chathura Wickramasingha",
      studentId: "SD003",
      className: "Grade 10 - Mathematics",
      date: "2026-03-06",
      status: "Absent",
      time: "-",
      teacher: "Nimal Perera",
    },
    {
      id: 9,
      name: "Dilini Jayasinghe",
      studentId: "SD201",
      className: "Grade 11 - Science",
      date: "2026-03-05",
      status: "Present",
      time: "8.45 AM",
      teacher: "Kamala Silva",
    },
    {
      id: 10,
      name: "Kavindi Silva",
      studentId: "SD988",
      className: "Grade 11 - Science",
      date: "2026-03-05",
      status: "Present",
      time: "8.46 AM",
      teacher: "Kamala Silva",
    },
    {
      id: 11,
      name: "Dilini Jayasinghe",
      studentId: "SD201",
      className: "Grade 11 - Science",
      date: "2026-03-06",
      status: "Absent",
      time: "-",
      teacher: "Kamala Silva",
    },
    {
      id: 12,
      name: "Kavindi Silva",
      studentId: "SD988",
      className: "Grade 11 - Science",
      date: "2026-03-06",
      status: "Present",
      time: "8.47 AM",
      teacher: "Kamala Silva",
    },
    {
      id: 13,
      name: "Thisara Wickramasinghe",
      studentId: "SD409",
      className: "Grade 9 - English",
      date: "2026-03-05",
      status: "Present",
      time: "9.00 AM",
      teacher: "Ruwan Fernando",
    },
    {
      id: 14,
      name: "Thisara Wickramasinghe",
      studentId: "SD409",
      className: "Grade 9 - English",
      date: "2026-03-06",
      status: "Present",
      time: "9.02 AM",
      teacher: "Ruwan Fernando",
    },
  ]);

  const [selectedStudent, setSelectedStudent] = useState({
    name: "Kasuni Bandara",
    id: "SD001",
    class: "Grade 10 - Mathematics",
    parentPhone: "0771122331",
    parentName: "Sunil Bandara",
    feeStatus: "Paid",
    totalPresent: "82",
    totalAbsent: "2",
    attendancePercentage: "97 %",
  });

  const [showScanner, setShowScanner] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Simulate loading on component mount
  useEffect(() => {
    // Simulate initial data loading
    setTimeout(() => {
      setLoading(false);
    }, 1000);

    // 👇 ADD THIS - 25 seconds loading for tables
    setTimeout(() => {
      setTableLoading(false);
    }, 25000);
  }, []);

  // Filter records for records view
  const getFilteredRecords = () => {
    return attendanceRecords.filter((record) => {
      const classMatch =
        filters.class === "All Classes" || record.className === filters.class;
      const dateMatch = filters.date === "" || record.date === filters.date;
      const teacherMatch =
        filters.teacher === "All Teacher" || record.teacher === filters.teacher;
      return classMatch && dateMatch && teacherMatch;
    });
  };

  // Filter records for manual marking table
  const getManualFilteredRecords = () => {
    let filtered = attendanceRecords.filter(
      (record) =>
        record.className === manualFilters.class &&
        record.date === manualFilters.date,
    );

    // Apply search filter
    if (manualFilters.searchQuery.trim() !== "") {
      const query = manualFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (record) =>
          record.name.toLowerCase().includes(query) ||
          record.studentId.toLowerCase().includes(query),
      );
    }

    return filtered;
  };

  // Calculate statistics for records view
  const getFilteredStats = () => {
    const filtered = getFilteredRecords();
    const totalPresent = filtered.filter(
      (record) => record.status === "Present",
    ).length;
    const totalAbsent = filtered.filter(
      (record) => record.status === "Absent",
    ).length;
    const totalRecords = filtered.length;
    const attendancePercentage =
      totalRecords > 0 ? Math.round((totalPresent / totalRecords) * 100) : 0;

    return {
      totalPresent,
      totalAbsent,
      attendancePercentage,
      totalRecords,
    };
  };

  // Handle status change for manual marking
  const handleStatusChange = (recordId, newStatus) => {
    setAttendanceRecords((prevRecords) =>
      prevRecords.map((record) =>
        record.id === recordId
          ? {
            ...record,
            status: newStatus,
            time:
              newStatus === "Present"
                ? new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
                : "-",
          }
          : record,
      ),
    );
  };

  const handleClassChange = (e) => {
    setFilters({ ...filters, class: e.target.value });
  };

  const handleDateChange = (e) => {
    setFilters({ ...filters, date: e.target.value });
  };

  const handleTeacherChange = (e) => {
    setFilters({ ...filters, teacher: e.target.value });
  };

  const handleManualClassChange = (e) => {
    setManualFilters({ ...manualFilters, class: e.target.value });
  };

  const handleManualDateChange = (e) => {
    setManualFilters({ ...manualFilters, date: e.target.value });
  };

  const handleSearchChange = (e) => {
    setManualFilters({ ...manualFilters, searchQuery: e.target.value });
  };

  const clearFilters = () => {
    setFilters({
      class: "All Classes",
      date: "",
      teacher: "All Teacher",
    });
  };

  // Start camera scanner
  const startScanner = async () => {
    setShowScanner(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Unable to access camera. Please check permissions.");
      setShowScanner(false);
    }
  };

  // Stop camera scanner
  const stopScanner = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setShowScanner(false);
  };

  // Simulate scanning a QR code (for demo purposes)
  const simulateScan = () => {
    stopScanner();
    alert(
      `Attendance marked for ${selectedStudent.name} (${selectedStudent.id})`,
    );
  };

  // 👇 ADD SKELETON ROW COMPONENTS
  const SkeletonRow = ({ columns }) => (
    <tr className="border-b border-gray-50">
      {Array(columns)
        .fill()
        .map((_, index) => (
          <td key={index} className="py-5 px-4">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-24 mx-auto"></div>
          </td>
        ))}
    </tr>
  );

  const SkeletonManualRow = () => (
    <tr className="border-b border-gray-50">
      <td className="py-5 pl-2">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
      </td>
      <td className="py-5">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto"></div>
      </td>
      <td className="py-5">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-24 mx-auto"></div>
      </td>
      <td className="py-5">
        <div className="flex items-center justify-center gap-2">
          <div className="h-8 bg-gray-200 rounded animate-pulse w-20"></div>
          <div className="h-8 bg-gray-200 rounded animate-pulse w-20"></div>
        </div>
      </td>
      <td className="py-5">
        <div className="h-6 bg-gray-200 rounded-full animate-pulse w-20 mx-auto"></div>
      </td>
      <td className="py-5 pr-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-16 ml-auto"></div>
      </td>
    </tr>
  );

  const filteredRecords = getFilteredRecords();
  const manualFilteredRecords = getManualFilteredRecords();
  const stats = getFilteredStats();

  if (loading)
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#3b82f6] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  const renderScanner = () => (
    <div className="space-y-8 fade-in w-full pb-10">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-[28px] font-[900] text-gray-900 tracking-tight leading-tight">
            Bar Code Scanner
          </h1>
          <p className="text-gray-500 font-bold text-[13px] mt-0.5">
            Scan student cards for attendance and view details
          </p>
        </div>
        <button
          onClick={() => setViewMode("records")}
          className="bg-[#1e1b4b] hover:bg-[#2e2a6b] text-white px-6 py-3 rounded-2xl font-bold text-[14px] flex items-center gap-2 shadow-lg transition-all active:scale-95"
        >
          <FileText size={18} />
          View Attendance Records
        </button>
      </div>

      {/* Scanner Area */}
      <div className="flex flex-col items-center">
        {!showScanner ? (
          <div className="w-full max-w-2xl bg-[#3b82f6] rounded-[32px] p-12 flex flex-col items-center justify-center text-white shadow-[0px_20px_40px_rgba(59,130,246,0.2)] border-4 border-white">
            <div className="mb-6 relative">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center animate-pulse">
                <QrCode size={48} strokeWidth={2.5} />
              </div>
            </div>
            <h2 className="text-3xl font-[1000] tracking-tight mb-2">
              Ready to Scan
            </h2>
            <p className="text-white/80 font-bold text-[15px] text-center max-w-xs leading-relaxed">
              Click the button below to open camera and scan student QR code
            </p>
          </div>
        ) : (
          <div className="w-full max-w-2xl bg-black rounded-[32px] overflow-hidden shadow-[0px_20px_40px_rgba(0,0,0,0.3)] border-4 border-white relative">
            <video
              ref={videoRef}
              className="w-full h-[400px] object-cover"
              autoPlay
              playsInline
            />
            <canvas ref={canvasRef} style={{ display: "none" }} />
            <div className="absolute inset-0 border-2 border-white/30 rounded-[28px] pointer-events-none">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-white rounded-lg"></div>
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-8">
          {!showScanner ? (
            <button
              onClick={startScanner}
              className="bg-[#3b82f6] hover:bg-blue-600 text-white px-10 py-4 rounded-2xl font-[900] text-[16px] flex items-center gap-3 shadow-[0px_10px_30px_rgba(59,130,246,0.3)] transition-all active:scale-95 group"
            >
              <QrCode
                size={20}
                className="group-hover:scale-110 transition-transform"
              />
              Scan Card
            </button>
          ) : (
            <>
              <button
                onClick={simulateScan}
                className="bg-[#10b981] hover:bg-emerald-600 text-white px-10 py-4 rounded-2xl font-[900] text-[16px] flex items-center gap-3 shadow-lg transition-all active:scale-95"
              >
                <Check size={20} />
                Simulate Scan
              </button>
              <button
                onClick={stopScanner}
                className="bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-2xl font-[900] text-[16px] flex items-center gap-3 shadow-lg transition-all active:scale-95"
              >
                <X size={20} />
                Close Camera
              </button>
            </>
          )}
        </div>
      </div>

      {/* Success Alert & Student Details */}
      {selectedStudent && (
        <div className="bg-white rounded-[32px] overflow-hidden shadow-[0px_15px_45px_rgba(0,0,0,0.05)] border border-gray-100/50 animate-slideUp">
          <div className="p-1 mx-2 mt-2">
            <div className="bg-[#10b981]/5 rounded-[28px] p-6 border border-[#10b981]/10 flex justify-between items-center">
              <h3 className="text-[#10b981] font-[1000] text-[16px] tracking-tight flex items-center gap-2">
                <span className="w-2 h-2 bg-[#10b981] rounded-full animate-ping"></span>
                Attendance Marked Successfully
              </h3>
              <div className="bg-[#10b981] text-white px-5 py-1.5 rounded-xl font-bold text-[13px] uppercase tracking-wider">
                PRESENT
              </div>
            </div>
          </div>

          <div className="p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Basic Info */}
              <div>
                <h4 className="text-[14px] font-[1000] text-gray-400 uppercase tracking-widest mb-6">
                  Basic Information
                </h4>
                <div className="flex items-center gap-8">
                  <div className="w-28 h-28 rounded-[28px] overflow-hidden ring-4 ring-gray-50 shadow-lg flex-shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80"
                      alt="Student"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-x-12 gap-y-6 flex-1">
                    <div>
                      <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider mb-1">
                        Full Name
                      </p>
                      <p className="font-[1000] text-gray-900 text-[16px]">
                        {selectedStudent.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider mb-1">
                        Student ID
                      </p>
                      <p className="font-[1000] text-gray-900 text-[16px]">
                        {selectedStudent.id}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider mb-1">
                        Class
                      </p>
                      <p className="font-bold text-gray-700 text-[14px] leading-tight">
                        {selectedStudent.class}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider mb-1">
                        Parent Name
                      </p>
                      <p className="font-bold text-gray-700 text-[14px]">
                        {selectedStudent.parentName}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider mb-1">
                        Parent Phone
                      </p>
                      <p className="font-bold text-gray-700 text-[14px]">
                        {selectedStudent.parentPhone}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider mb-1">
                        Fee Status
                      </p>
                      <div className="inline-flex px-4 py-1.5 bg-[#10b981] text-white rounded-lg font-[1000] text-[12px] shadow-sm uppercase">
                        {selectedStudent.feeStatus}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between group hover:border-[#10b981]/30 transition-all">
                <div>
                  <p className="text-gray-500 font-extrabold text-[12px] uppercase tracking-wider mb-1">
                    Total Present
                  </p>
                  <p className="text-[#10b981] font-[1000] text-[22px]">
                    {selectedStudent.totalPresent}
                  </p>
                </div>
                <div className="w-12 h-12 bg-[#10b981]/10 rounded-xl flex items-center justify-center text-[#10b981]">
                  <CheckCircle2 size={24} />
                </div>
              </div>
              <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between group hover:border-red-200 transition-all">
                <div>
                  <p className="text-gray-500 font-extrabold text-[12px] uppercase tracking-wider mb-1">
                    Total Absent
                  </p>
                  <p className="text-red-500 font-[1000] text-[22px]">
                    {selectedStudent.totalAbsent}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-500">
                  <X size={24} />
                </div>
              </div>
              <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition-all">
                <div>
                  <p className="text-gray-500 font-extrabold text-[12px] uppercase tracking-wider mb-1">
                    Attendance %
                  </p>
                  <p className="text-[#3b82f6] font-[1000] text-[22px]">
                    {selectedStudent.attendancePercentage}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#3b82f6]">
                  <FileText size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mark Manually Section */}
      <div className="space-y-6">
        <h3 className="text-xl font-[1000] text-gray-900 tracking-tight">
          Mark Manually
        </h3>

        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex gap-4 items-start">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#3b82f6] shadow-sm flex-shrink-0">
            <Info size={20} />
          </div>
          <div>
            <p className="text-[#1e3a8a] font-bold text-[14px] leading-relaxed">
              Manual Attendance Marking: Use this for classes that don't have
              the barcode system. Select a class and date, then mark each
              student's attendance individually.
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div>
              <label className="block text-[13px] font-[900] text-gray-900 mb-3 uppercase tracking-wider">
                Filter Student Name Or Student ID
              </label>
              <div className="relative">
                <Search
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Enter Student ID or Name"
                  value={manualFilters.searchQuery}
                  onChange={handleSearchChange}
                  className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-4 pl-14 pr-6 font-bold text-[15px] text-gray-800 focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/50 transition-all shadow-inner"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-[900] text-gray-900 mb-3 uppercase tracking-wider">
                  Filter By Classes
                </label>
                <div className="relative">
                  <select
                    value={manualFilters.class}
                    onChange={handleManualClassChange}
                    className="w-full appearance-none bg-gray-50/50 border border-gray-200 rounded-xl py-4 pl-4 pr-10 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 cursor-pointer"
                  >
                    <option>Grade 10 - Mathematics</option>
                    <option>Grade 11 - Science</option>
                    <option>Grade 9 - English</option>
                  </select>
                  <ChevronDown
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    size={18}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-[900] text-gray-900 mb-3 uppercase tracking-wider">
                  Filter By Date
                </label>
                <input
                  type="date"
                  value={manualFilters.date}
                  onChange={handleManualDateChange}
                  className="w-full bg-gray-50/50 border border-gray-200 rounded-xl py-4 px-4 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 overflow-hidden relative">
          <h4 className="text-[16px] font-[1000] text-gray-900 mb-6 tracking-tight">
            Attendance History -{" "}
            <span className="text-gray-500 font-bold">
              {manualFilters.class}
            </span>
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left table-auto">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide pl-2">
                    Student Name
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Student ID
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                    Date
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide text-center">
                    Attendance Status
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide text-center">
                    Status
                  </th>
                  <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide text-right pr-4">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableLoading ? (
                  <>
                    {[1, 2, 3, 4, 5].map((item) => (
                      <SkeletonManualRow key={item} />
                    ))}
                  </>
                ) : manualFilteredRecords.length > 0 ? (
                  manualFilteredRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-5 pl-2">
                        <p className="font-[1000] text-gray-900 text-[14px]">
                          {record.name}
                        </p>
                      </td>
                      <td className="py-5 font-bold text-gray-500 text-[13px]">
                        {record.studentId}
                      </td>
                      <td className="py-5 font-bold text-gray-400 text-[13px] tracking-tight">
                        {record.date}
                      </td>
                      <td className="py-5">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() =>
                              handleStatusChange(record.id, "Present")
                            }
                            className={`px-4 py-1.5 rounded-lg font-extrabold text-[12px] transition-all flex items-center gap-1.5 ${record.status === "Present"
                                ? "bg-[#10b981] text-white shadow-md"
                                : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                              }`}
                          >
                            <Check size={14} strokeWidth={3} />
                            Present
                          </button>
                          <button
                            onClick={() =>
                              handleStatusChange(record.id, "Absent")
                            }
                            className={`px-4 py-1.5 rounded-lg font-extrabold text-[12px] transition-all flex items-center gap-1.5 ${record.status === "Absent"
                                ? "bg-[#f87171] text-white shadow-md"
                                : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                              }`}
                          >
                            <X size={14} strokeWidth={3} />
                            Absent
                          </button>
                        </div>
                      </td>
                      <td className="py-5 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider ${record.status === "Present"
                              ? "bg-emerald-50 text-[#10b981] border border-emerald-100"
                              : "bg-red-50 text-[#f87171] border border-red-100"
                            }`}
                        >
                          {record.status}
                        </span>
                      </td>
                      <td className="py-5 text-right pr-4 font-extrabold text-gray-900 text-[13px]">
                        {record.time}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-10 text-center">
                      <p className="text-gray-400 font-bold text-[14px]">
                        No attendance records found for the selected filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {tableLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-[2px]">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <div className="text-gray-500 text-sm font-bold animate-pulse">
                  Loading attendance data... Please wait
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderRecords = () => (
    <div className="space-y-6 fade-in w-full pb-10">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-xl bg-white border-2 border-gray-100 text-gray-400 hover:text-[#3b82f6] hover:border-[#3b82f6]/30 hover:bg-[#3b82f6]/5 transition-all group"
          >
            <ArrowLeft size={20} strokeWidth={2.5} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-[28px] font-[900] text-gray-900 tracking-tight leading-tight">
              Attendance Management
            </h1>
            <p className="text-gray-500 font-bold text-[13px] mt-0.5">
              Monitor and manage student attendance
            </p>
          </div>
        </div>
        <button
          onClick={() => setViewMode("scanner")}
          className="bg-[#3b82f6] hover:bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-[14px] flex items-center gap-2 shadow-lg transition-all active:scale-95"
        >
          <QrCode size={18} />
          Open Scanner
        </button>
      </div>

      {/* Filter Status Indicator */}
      {(filters.class !== "All Classes" ||
        filters.date !== "" ||
        filters.teacher !== "All Teacher") && (
          <div className="bg-blue-50 rounded-2xl p-4 flex items-center justify-between">
            <p className="text-sm font-bold text-blue-700">
              Showing filtered results: {stats.totalRecords} record(s) found
            </p>
            <button
              onClick={clearFilters}
              className="text-xs font-bold text-blue-700 hover:text-blue-900 underline"
            >
              Clear Filters
            </button>
          </div>
        )}

      {/* Top Metric Cards - Filtered by selected criteria */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-4">
        <div className="bg-white rounded-[20px] p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col justify-between">
          <p className="text-[15px] font-[800] text-gray-900 mb-4">
            Total Present
          </p>
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-[900] text-[#10b981]">
              {stats.totalPresent}
            </h3>
          </div>
          {stats.totalRecords > 0 && (
            <p className="text-xs text-gray-400 font-bold mt-2">
              From {stats.totalRecords} records
            </p>
          )}
        </div>

        <div className="bg-white rounded-[20px] p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col justify-between relative">
          <p className="text-[15px] font-[800] text-gray-900 mb-4">
            Total Absent
          </p>
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-[900] text-[#f87171]">
              {stats.totalAbsent}
            </h3>
          </div>
          {stats.totalRecords > 0 && (
            <p className="text-xs text-gray-400 font-bold mt-2">
              From {stats.totalRecords} records
            </p>
          )}
          <X
            className="absolute right-6 bottom-6 text-[#f87171]"
            size={28}
            strokeWidth={3}
          />
        </div>

        <div className="bg-white rounded-[20px] p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col justify-between relative">
          <p className="text-[15px] font-[800] text-gray-900 mb-4">
            Attendance %
          </p>
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-[900] text-[#3b82f6]">
              {stats.attendancePercentage} %
            </h3>
          </div>
          {stats.totalRecords > 0 && (
            <p className="text-xs text-gray-400 font-bold mt-2">
              Based on {stats.totalRecords} records
            </p>
          )}
          <ClipboardList
            className="absolute right-6 bottom-6 text-[#3b82f6]"
            size={28}
            strokeWidth={2.5}
          />
        </div>
      </div>

      <div className="bg-white rounded-[24px] p-6 lg:p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 mt-6">
        {/* Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block text-[13px] font-[900] text-gray-900 mb-2">
              Filter By Class
            </label>
            <div className="relative">
              <select
                value={filters.class}
                onChange={handleClassChange}
                className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
              >
                <option>All Classes</option>
                <option>Grade 10 - Mathematics</option>
                <option>Grade 11 - Science</option>
                <option>Grade 9 - English</option>
              </select>
              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                size={18}
              />
            </div>
          </div>
          <div>
            <label className="block text-[13px] font-[900] text-gray-900 mb-2">
              Filter By Date
            </label>
            <input
              type="date"
              value={filters.date}
              onChange={handleDateChange}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-[13px] font-[900] text-gray-900 mb-2">
              Filter By Teacher
            </label>
            <div className="relative">
              <select
                value={filters.teacher}
                onChange={handleTeacherChange}
                className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
              >
                <option>All Teacher</option>
                <option>Nimal Perera</option>
                <option>Kamala Silva</option>
                <option>Ruwan Fernando</option>
              </select>
              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                size={18}
              />
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4 px-2">
          <p className="text-sm font-bold text-gray-500">
            Showing {filteredRecords.length} record(s)
          </p>
        </div>

        <div className="overflow-x-auto relative">
          <table className="w-full text-center table-auto">
            <thead>
              <tr className="border-b-2 border-gray-100">
                <th className="py-4 font-bold text-gray-900 text-[12px] tracking-wide text-left pl-2 w-[18%]">
                  Student Name
                </th>
                <th className="py-4 font-bold text-gray-900 text-[12px] tracking-wide text-left w-[12%]">
                  Student ID
                </th>
                <th className="py-4 font-bold text-gray-900 text-[12px] tracking-wide text-left w-[22%]">
                  Class
                </th>
                <th className="py-4 font-bold text-gray-900 text-[12px] tracking-wide text-left w-[15%]">
                  Date
                </th>
                <th className="py-4 font-bold text-gray-900 text-[12px] tracking-wide w-[18%] text-left">
                  Attendance Status
                </th>
                <th className="py-4 font-bold text-gray-900 text-[12px] tracking-wide text-left w-[15%]">
                  Time
                </th>
              </tr>
            </thead>
            <tbody>
              {tableLoading ? (
                <>
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <SkeletonRow key={item} columns={6} />
                  ))}
                </>
              ) : filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-5 font-[800] text-gray-900 text-[13px] text-left pl-2">
                      {record.name}
                    </td>
                    <td className="py-5 font-[600] text-gray-700 text-[12px] text-left">
                      {record.studentId}
                    </td>
                    <td className="py-5 font-[600] text-gray-600 text-[12px] text-left">
                      {record.className}
                    </td>
                    <td className="py-5 font-[600] text-gray-600 text-[12px] text-left">
                      {record.date}
                    </td>
                    <td className="py-5 text-left">
                      <span
                        className={`px-4 py-1.5 rounded-[10px] text-[11px] font-[800] shadow-sm inline-block min-w-[70px] text-center ${record.status === "Present"
                            ? "bg-[#10b981] text-white"
                            : "bg-[#f87171] text-white"
                          }`}
                      >
                        {record.status}
                      </span>
                    </td>
                    <td className="py-5 font-[800] text-gray-900 text-[12px] text-left">
                      {record.time}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-10 text-center">
                    <p className="text-gray-400 font-bold text-[14px]">
                      No attendance records found for the selected filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {tableLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-[2px]">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <div className="text-gray-500 text-sm font-bold animate-pulse">
                  Loading attendance records... Please wait
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return viewMode === "scanner" ? renderScanner() : renderRecords();
};

export default ManageAttendance;
// adding loading animation to manageattendence
