import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ChevronDown,
  Check,
  X,
  QrCode,
  Search,
  FileText,
  CheckCircle2,
  History,
  CreditCard,
  User,
  Eye,
  Calendar,
  Users,
  ThumbsUp,
  ThumbsDown,
  Save,
  XCircle,
  Eye as EyeIcon,
  Clock,
  ArrowLeft,
} from "lucide-react";

const ManageFees = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState("scanner"); // 'scanner' or 'records'
  const [paymentMode, setPaymentMode] = useState("online"); // 'online' or 'manual'
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(true); // 👈 ADD THIS
  const [filters, setFilters] = useState({
    class: "All Classes",
    month: "February 2026",
    status: "All Status",
    selectedMonth: "February 2026",
    selectedDate: "2026-02-15",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showStudentDetails, setShowStudentDetails] = useState(false);
  const [showManualPopup, setShowManualPopup] = useState(false);
  const [manualSearchQuery, setManualSearchQuery] = useState("");
  const [selectedManualStudent, setSelectedManualStudent] = useState(null);
  const [manualPaymentData, setManualPaymentData] = useState({
    studentName: "",
    studentId: "",
    paymentAmount: "",
    otherPaymentAmount: "",
    keepNote: "",
    paymentType: "main",
  });

  const [paymentNotes, setPaymentNotes] = useState({});
  const [manualPayments, setManualPayments] = useState([]);
  const [manualOtherPayments, setManualOtherPayments] = useState([]);

  const [showCamera, setShowCamera] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [onlinePaymentsData, setOnlinePaymentsData] = useState([]);

  const otherPaymentsData = [];

  const studentsData = [
    {
      name: "Kasuni Bandara",
      id: "SD001",
      class: "Grade 10 - Mathematics",
      parentPhone: "0771122331",
      parentId: "SD001",
      parentName: "Sunil Bandara",
      feeStatus: "Paid",
      totalPaid: "15,500",
      totalUnpaid: "3,500",
      records: "4",
      attendanceHistory: [
        { date: "2026-02-25", status: "Present" },
        { date: "2026-02-24", status: "Present" },
        { date: "2026-02-23", status: "Absent" },
      ],
      paymentHistory: [
        {
          month: "February 2026",
          amount: "3,500",
          method: "Online",
          paymentDate: "2026-02-15",
          status: "Paid",
        },
        {
          month: "January 2026",
          amount: "3,500",
          method: "Cash",
          paymentDate: "2026-01-20",
          status: "Paid",
        },
        {
          month: "December 2025",
          amount: "3,500",
          method: "Online",
          paymentDate: "2025-12-10",
          status: "Paid",
        },
        {
          month: "November 2025",
          amount: "3,500",
          method: "Online",
          paymentDate: "2025-11-05",
          status: "Paid",
        },
      ],
    },
    {
      name: "Dilini Jayasinghe",
      id: "SD201",
      class: "Grade 11 - Science",
      parentPhone: "0772233445",
      parentId: "SD201",
      parentName: "Kamal Jayasinghe",
      feeStatus: "Unpaid",
      totalPaid: "2,000",
      totalUnpaid: "6,500",
      records: "2",
      attendanceHistory: [
        { date: "2026-02-25", status: "Present" },
        { date: "2026-02-24", status: "Absent" },
        { date: "2026-02-23", status: "Present" },
      ],
      paymentHistory: [
        {
          month: "February 2026",
          amount: "2,000",
          method: "Online",
          paymentDate: "2026-02-15",
          status: "Paid",
        },
        {
          month: "January 2026",
          amount: "3,500",
          method: "Cash",
          paymentDate: "2026-01-20",
          status: "Paid",
        },
        {
          month: "December 2025",
          amount: "3,500",
          method: "Online",
          paymentDate: "2025-12-10",
          status: "Unpaid",
        },
      ],
    },
    {
      name: "Thisara Wickramasinghe",
      id: "SD409",
      class: "Grade 9 - English",
      parentPhone: "0773344556",
      parentId: "SD409",
      parentName: "Nimal Wickramasinghe",
      feeStatus: "Paid",
      totalPaid: "12,000",
      totalUnpaid: "0",
      records: "3",
      attendanceHistory: [
        { date: "2026-02-25", status: "Present" },
        { date: "2026-02-24", status: "Present" },
        { date: "2026-02-23", status: "Present" },
      ],
      paymentHistory: [
        {
          month: "February 2026",
          amount: "3,000",
          method: "Online",
          paymentDate: "2026-02-15",
          status: "Paid",
        },
        {
          month: "January 2026",
          amount: "3,000",
          method: "Cash",
          paymentDate: "2026-01-20",
          status: "Paid",
        },
        {
          month: "December 2025",
          amount: "3,000",
          method: "Online",
          paymentDate: "2025-12-10",
          status: "Paid",
        },
        {
          month: "November 2025",
          amount: "3,000",
          method: "Online",
          paymentDate: "2025-11-05",
          status: "Paid",
        },
      ],
    },
    {
      name: "Nethmi Gunasekara",
      id: "SD908",
      class: "Grade 8 - Sinhala",
      parentPhone: "0774455667",
      parentId: "SD908",
      parentName: "Priya Gunasekara",
      feeStatus: "Partial",
      totalPaid: "8,500",
      totalUnpaid: "3,000",
      records: "5",
      attendanceHistory: [
        { date: "2026-02-25", status: "Present" },
        { date: "2026-02-24", status: "Present" },
        { date: "2026-02-23", status: "Absent" },
      ],
      paymentHistory: [
        {
          month: "February 2026",
          amount: "3,000",
          method: "Online",
          paymentDate: "2026-02-15",
          status: "Paid",
        },
        {
          month: "January 2026",
          amount: "3,000",
          method: "Cash",
          paymentDate: "2026-01-20",
          status: "Paid",
        },
        {
          month: "December 2025",
          amount: "2,500",
          method: "Online",
          paymentDate: "2025-12-10",
          status: "Partial",
        },
        {
          month: "November 2025",
          amount: "3,000",
          method: "Online",
          paymentDate: "2025-11-05",
          status: "Unpaid",
        },
      ],
    },
    {
      name: "Sahan Mendis",
      id: "SD398",
      class: "Grade 10 - Mathematics",
      parentPhone: "0775566778",
      parentId: "SD398",
      parentName: "Champa Mendis",
      feeStatus: "Unpaid",
      totalPaid: "0",
      totalUnpaid: "9,500",
      records: "1",
      attendanceHistory: [
        { date: "2026-02-25", status: "Absent" },
        { date: "2026-02-24", status: "Absent" },
        { date: "2026-02-23", status: "Present" },
      ],
      paymentHistory: [
        {
          month: "February 2026",
          amount: "1,500",
          method: "Online",
          paymentDate: "2026-02-15",
          status: "Unpaid",
        },
        {
          month: "January 2026",
          amount: "4,000",
          method: "Cash",
          paymentDate: "2026-01-20",
          status: "Unpaid",
        },
        {
          month: "December 2025",
          amount: "4,000",
          method: "Online",
          paymentDate: "2025-12-10",
          status: "Unpaid",
        },
      ],
    },
    {
      name: "Kavindi Silva",
      id: "SD988",
      class: "Grade 11 - Science",
      parentPhone: "0776677889",
      parentId: "SD988",
      parentName: "Mahinda Silva",
      feeStatus: "Paid",
      totalPaid: "11,000",
      totalUnpaid: "0",
      records: "4",
      attendanceHistory: [
        { date: "2026-02-25", status: "Present" },
        { date: "2026-02-24", status: "Present" },
        { date: "2026-02-23", status: "Present" },
      ],
      paymentHistory: [
        {
          month: "February 2026",
          amount: "2,200",
          method: "Online",
          paymentDate: "2026-02-15",
          status: "Paid",
        },
        {
          month: "January 2026",
          amount: "2,200",
          method: "Cash",
          paymentDate: "2026-01-20",
          status: "Paid",
        },
        {
          month: "December 2025",
          amount: "2,200",
          method: "Online",
          paymentDate: "2025-12-10",
          status: "Paid",
        },
        {
          month: "November 2025",
          amount: "2,200",
          method: "Online",
          paymentDate: "2025-11-05",
          status: "Paid",
        },
        {
          month: "October 2025",
          amount: "2,200",
          method: "Online",
          paymentDate: "2025-10-01",
          status: "Paid",
        },
      ],
    },
  ];

  const kasuniPayments = [
    {
      class: "Grade 10 - Mathematics",
      amount: "2,500",
      method: "Online",
      month: "February 2026",
      paymentDate: "2026-02-15",
      status: "Paid",
    },
    {
      class: "Grade 10 - English",
      amount: "1,500",
      method: "Manual",
      month: "February 2026",
      paymentDate: "2026-02-20",
      status: "Unpaid",
    },
    {
      class: "Grade 10 - Mathematics",
      amount: "2,500",
      method: "Online",
      month: "January 2026",
      paymentDate: "2026-01-10",
      status: "Paid",
    },
    {
      class: "Grade 10 - Mathematics",
      amount: "2,500",
      method: "Cash",
      month: "December 2025",
      paymentDate: "2025-12-05",
      status: "Paid",
    },
  ];

  const dummyFees = [
    {
      _id: "1",
      studentName: "Kasuni Bandara",
      studentId: "SD001",
      className: "Grade 10 - Mathematics",
      month: "February 2026",
      amount: 2500,
      status: "Paid",
    },
    {
      _id: "2",
      studentName: "Dilini Jayasinghe",
      studentId: "SD201",
      className: "Grade 11 - Science",
      month: "February 2026",
      amount: 2000,
      status: "Unpaid",
    },
    {
      _id: "3",
      studentName: "Thisara Wickramasinghe",
      studentId: "SD409",
      className: "Grade 9 - English",
      month: "February 2026",
      amount: 3000,
      status: "Paid",
    },
    {
      _id: "4",
      studentName: "Nethmi Gunasekara",
      studentId: "SD908",
      className: "Grade 8 - Sinhala",
      month: "February 2026",
      amount: 3000,
      status: "Partial",
    },
    {
      _id: "5",
      studentName: "Sahan Mendis",
      studentId: "SD398",
      className: "Grade 10 - Mathematics",
      month: "February 2026",
      amount: 1500,
      status: "Unpaid",
    },
    {
      _id: "6",
      studentName: "Kavindi Silva",
      studentId: "SD988",
      className: "Grade 11 - Science",
      month: "February 2026",
      amount: 2200,
      status: "Paid",
    },
  ];

  useEffect(() => {
    const initialNotes = {};
    otherPaymentsData.forEach((payment) => {
      initialNotes[`${payment.studentId}_${payment.paymentId}`] =
        payment.keepNote;
    });
    setPaymentNotes(initialNotes);
  }, []);

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/fees");
        if (res.data && res.data.length > 0) {
          setFees(res.data);
        } else {
          setFees(dummyFees);
        }
      } catch (err) {
        console.error(err);
        setFees(dummyFees);
      } finally {
        setLoading(false);
      }
    };
    fetchFees();

    // 👇 ADD THIS - 25 seconds loading for tables
    setTimeout(() => {
      setTableLoading(false);
    }, 25000);
  }, []);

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

  const SkeletonPaymentRow = () => (
    <tr className="border-b border-gray-100">
      <td className="py-4 px-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28"></div>
      </td>
      <td className="py-4 px-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto"></div>
      </td>
      <td className="py-4 px-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-16 mx-auto"></div>
      </td>
      <td className="py-4 px-4">
        <div className="h-10 bg-gray-200 rounded animate-pulse w-32 mx-auto"></div>
      </td>
    </tr>
  );

  const SkeletonOtherPaymentRow = () => (
    <tr className="border-b border-gray-100">
      <td className="py-4 px-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-28"></div>
      </td>
      <td className="py-4 px-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto"></div>
      </td>
      <td className="py-4 px-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-16 mx-auto"></div>
      </td>
      <td className="py-4 px-4">
        <div className="h-10 bg-gray-200 rounded animate-pulse w-48"></div>
      </td>
      <td className="py-4 px-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-24 mx-auto"></div>
      </td>
      <td className="py-4 px-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto"></div>
      </td>
    </tr>
  );

  const startCamera = async () => {
    setCameraError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setShowCamera(true);
    } catch (err) {
      console.error("Camera error:", err);
      setCameraError("Unable to access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
    setCameraError("");
  };

  const captureAndScan = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      simulateQRScan();
    }
  };

  const simulateQRScan = () => {
    const randomStudent =
      studentsData[Math.floor(Math.random() * studentsData.length)];
    setSearchQuery(randomStudent.name);
    setSelectedStudent(randomStudent);
    setShowStudentDetails(true);
    stopCamera();
  };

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

  const getFilteredFees = () => {
    return fees.filter((fee) => {
      const classMatch =
        filters.class === "All Classes" || fee.className === filters.class;
      const monthMatch =
        filters.month === "All Months" || fee.month === filters.month;
      const statusMatch =
        filters.status === "All Status" || fee.status === filters.status;
      return classMatch && monthMatch && statusMatch;
    });
  };

  const getSummaryStats = () => {
    const filteredFees = getFilteredFees();
    const totalPaid = filteredFees
      .filter((fee) => fee.status === "Paid")
      .reduce((sum, fee) => sum + (fee.amount || 0), 0);
    const totalUnpaid = filteredFees
      .filter((fee) => fee.status === "Unpaid")
      .reduce((sum, fee) => sum + (fee.amount || 0), 0);
    const totalPartial = filteredFees
      .filter((fee) => fee.status === "Partial")
      .reduce((sum, fee) => sum + (fee.amount || 0), 0);
    return {
      totalPaid,
      totalUnpaid,
      totalPartial,
      totalRecords: filteredFees.length,
    };
  };

  const calculateFilteredTotals = (student, selectedDate) => {
    if (!student) return { paid: 0, unpaid: 0, records: 0 };
    let paymentsToUse = [];
    if (student.id === "SD001") {
      paymentsToUse = kasuniPayments;
    } else {
      paymentsToUse = student.paymentHistory || [];
    }
    const datePayments = paymentsToUse.filter(
      (payment) => payment.paymentDate === selectedDate,
    );
    const totalPaid = datePayments
      .filter((payment) => payment.status === "Paid")
      .reduce(
        (sum, payment) => sum + parseInt(payment.amount.replace(/,/g, "")),
        0,
      );
    const totalUnpaid = datePayments
      .filter((payment) => payment.status === "Unpaid")
      .reduce(
        (sum, payment) => sum + parseInt(payment.amount.replace(/,/g, "")),
        0,
      );
    return {
      paid: totalPaid,
      unpaid: totalUnpaid,
      records: datePayments.length,
    };
  };

  const getFilteredPaymentHistory = (student, selectedDate) => {
    if (!student) return [];
    if (student.id === "SD001") {
      return kasuniPayments.filter(
        (payment) => payment.paymentDate === selectedDate,
      );
    }
    return (student.paymentHistory || []).filter(
      (payment) => payment.paymentDate === selectedDate,
    );
  };

  const handleClassChange = (e) => {
    setFilters({ ...filters, class: e.target.value });
  };
  const handleMonthChange = (e) => {
    setFilters({ ...filters, month: e.target.value });
  };
  const handleStatusChange = (e) => {
    setFilters({ ...filters, status: e.target.value });
  };
  const handleDateFilterChange = (e) => {
    setFilters({ ...filters, selectedDate: e.target.value });
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim() === "") {
      setShowStudentDetails(false);
      setSelectedStudent(null);
    } else {
      const foundStudent = studentsData.find(
        (student) =>
          student.name.toLowerCase().includes(query.toLowerCase()) ||
          student.id.toLowerCase().includes(query.toLowerCase()),
      );
      if (foundStudent) {
        setSelectedStudent(foundStudent);
        setShowStudentDetails(true);
      } else {
        setShowStudentDetails(false);
        setSelectedStudent(null);
      }
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setShowStudentDetails(false);
    setSelectedStudent(null);
  };

  const handlePaymentStatusChange = (studentId, newStatus) => {
    const updatedPayments = onlinePaymentsData.map((payment) => {
      if (payment.studentId === studentId) {
        return { ...payment, paymentStatus: newStatus };
      }
      return payment;
    });
    setOnlinePaymentsData(updatedPayments);
  };

  const handleNoteChange = (studentId, paymentId, value) => {
    setPaymentNotes((prev) => ({
      ...prev,
      [`${studentId}_${paymentId}`]: value,
    }));
  };

  const handleManualSearchChange = (e) => {
    const query = e.target.value;
    setManualSearchQuery(query);
    if (query.trim() === "") {
      setSelectedManualStudent(null);
    } else {
      const foundStudent = studentsData.find(
        (student) =>
          student.name.toLowerCase().includes(query.toLowerCase()) ||
          student.id.toLowerCase().includes(query.toLowerCase()),
      );
      if (foundStudent) {
        setSelectedManualStudent(foundStudent);
        setManualPaymentData({
          ...manualPaymentData,
          studentName: foundStudent.name,
          studentId: foundStudent.id,
        });
      } else {
        setSelectedManualStudent(null);
      }
    }
  };

  const handleManualPaymentSubmit = (e) => {
    e.preventDefault();

    const currentDateTime = new Date();
    const currentDate = currentDateTime.toISOString().split("T")[0];
    const currentTime = currentDateTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    if (
      manualPaymentData.paymentType === "main" &&
      manualPaymentData.paymentAmount
    ) {
      const newPayment = {
        studentName: manualPaymentData.studentName,
        studentId: manualPaymentData.studentId,
        PaymentAmount: manualPaymentData.paymentAmount,
        paymentStatus: "Approved",
        class: selectedManualStudent?.class || "Grade 10 - Mathematics",
        month: filters.month,
        payedBy: "Manual",
        yearSlip: "View Receipt",
        _id: Date.now().toString(),
        date: currentDate,
        time: currentTime,
      };

      setManualPayments([newPayment, ...manualPayments]);
    }

    if (
      manualPaymentData.paymentType === "other" &&
      manualPaymentData.otherPaymentAmount
    ) {
      const newOtherPayment = {
        studentName: manualPaymentData.studentName,
        studentId: manualPaymentData.studentId,
        paymentId: `MANUAL_${Date.now()}`,
        PaymentAmount: manualPaymentData.otherPaymentAmount,
        keepNote: manualPaymentData.keepNote,
        class: selectedManualStudent?.class || "Grade 10 - Mathematics",
        date: currentDate,
        time: currentTime,
      };

      setManualOtherPayments([newOtherPayment, ...manualOtherPayments]);

      setPaymentNotes((prev) => ({
        ...prev,
        [`${manualPaymentData.studentId}_MANUAL_${Date.now()}`]:
          manualPaymentData.keepNote,
      }));
    }

    setManualPaymentData({
      studentName: "",
      studentId: "",
      paymentAmount: "",
      otherPaymentAmount: "",
      keepNote: "",
      paymentType: "main",
    });

    setSelectedManualStudent(null);
    setManualSearchQuery("");
    setShowManualPopup(false);

    alert("Payment recorded successfully!");
  };

  const getFilteredOnlinePayments = () => {
    let filtered = [...onlinePaymentsData, ...manualPayments];

    if (filters.class !== "All Classes") {
      filtered = filtered.filter((payment) => payment.class === filters.class);
    }
    if (filters.month !== "All Months") {
      filtered = filtered.filter((payment) => payment.month === filters.month);
    }
    return filtered;
  };

  const getFilteredOtherPayments = () => {
    let filtered = [...otherPaymentsData, ...manualOtherPayments];

    if (filters.class !== "All Classes") {
      filtered = filtered.filter((payment) => payment.class === filters.class);
    }
    return filtered;
  };

  const getFilteredStats = () => {
    const filteredPayments = getFilteredOnlinePayments();
    const totalStudents = filteredPayments.length;
    const approved = filteredPayments.filter(
      (p) => p.paymentStatus === "Approved",
    ).length;
    const notApproved = filteredPayments.filter(
      (p) => p.paymentStatus === "Not Approved",
    ).length;
    return { totalStudents, approved, notApproved };
  };

  const stats = getSummaryStats();

  if (loading)
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#3b82f6] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  const renderScanner = () => {
    const filteredTotals = calculateFilteredTotals(
      selectedStudent,
      filters.selectedDate,
    );
    const filteredPayments = getFilteredPaymentHistory(
      selectedStudent,
      filters.selectedDate,
    );

    return (
      <div className="space-y-8 fade-in w-full pb-10">
        {/* Scanner content remains the same */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-[28px] font-[900] text-gray-900 tracking-tight leading-tight">
              Bar Code Scanner
            </h1>
            <p className="text-gray-500 font-bold text-[13px] mt-0.5">
              Scan student cards for verification and fees details
            </p>
          </div>
          <button
            onClick={() => setViewMode("records")}
            className="bg-[#1e1b4b] hover:bg-[#2e2a6b] text-white px-6 py-3 rounded-2xl font-bold text-[14px] flex items-center gap-2 shadow-lg transition-all active:scale-95"
          >
            <FileText size={18} /> View Payment Records
          </button>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-full max-w-2xl bg-[#10b981] rounded-[32px] p-12 flex flex-col items-center justify-center text-white shadow-[0px_20px_40px_rgba(16,185,129,0.2)] border-4 border-white">
            <div className="mb-6 relative">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center animate-pulse">
                <QrCode size={48} strokeWidth={2.5} />
              </div>
            </div>
            <h2 className="text-3xl font-[1000] tracking-tight mb-2">
              Ready to Scan
            </h2>
            <p className="text-white/80 font-bold text-[15px] text-center max-w-xs leading-relaxed">
              Type a student name or ID below to view their details
            </p>
          </div>
          <button
            onClick={startCamera}
            className="mt-8 bg-[#10b981] hover:bg-[#059669] text-white px-10 py-4 rounded-2xl font-[900] text-[16px] flex items-center gap-3 shadow-[0px_10px_30px_rgba(16,185,129,0.3)] transition-all active:scale-95 group"
          >
            <QrCode
              size={20}
              className="group-hover:scale-110 transition-transform"
            />{" "}
            Scan Card
          </button>
        </div>

        {showCamera && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[32px] max-w-2xl w-full max-h-[90vh] overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-[1000] text-gray-900">
                  Scan QR Code
                </h3>
                <button
                  onClick={stopCamera}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XCircle size={24} />
                </button>
              </div>
              <div className="p-6">
                <div className="relative bg-black rounded-2xl overflow-hidden aspect-video">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <canvas ref={canvasRef} className="hidden" />
                </div>
                {cameraError && (
                  <p className="mt-3 text-red-500 text-sm font-bold text-center">
                    {cameraError}
                  </p>
                )}
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={captureAndScan}
                    className="flex-1 bg-[#10b981] hover:bg-[#059669] text-white py-3 rounded-xl font-bold text-[14px] transition-all"
                  >
                    Capture & Scan
                  </button>
                  <button
                    onClick={stopCamera}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-bold text-[14px] transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-3xl mx-auto w-full">
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100">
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
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Type student name or ID (e.g., Kasuni Bandara or SD001)"
                className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-4 pl-14 pr-12 font-bold text-[15px] text-gray-800 focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/50 transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>
            {searchQuery && !showStudentDetails && (
              <p className="mt-2 text-sm text-gray-500 font-bold">
                No student found matching "{searchQuery}"
              </p>
            )}
            {searchQuery && showStudentDetails && selectedStudent && (
              <p className="mt-2 text-sm text-[#10b981] font-bold">
                Student found: {selectedStudent.name} ({selectedStudent.id})
              </p>
            )}
          </div>
        </div>
        {showStudentDetails && selectedStudent && (
          <div className="bg-white rounded-[32px] overflow-hidden shadow-[0px_15px_45px_rgba(0,0,0,0.05)] border border-gray-100/50 animate-slideUp">
            <div className="p-1 mx-2 mt-2">
              <div className="bg-[#10b981]/5 rounded-[28px] p-6 border border-[#10b981]/10 flex justify-between items-center">
                <h3 className="text-[#10b981] font-[1000] text-[16px] tracking-tight flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#10b981] rounded-full animate-ping"></span>
                  Fee Payment Details - {selectedStudent.name}
                </h3>
                <button className="bg-[#10b981] hover:bg-[#059669] text-white px-5 py-2.5 rounded-xl font-bold text-[13px] flex items-center gap-2 shadow-sm transition-all active:scale-95">
                  <CreditCard size={16} />
                  Add Manual Payment
                </button>
              </div>
            </div>
            <div className="p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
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
                        <div
                          className={`inline-flex px-4 py-1.5 ${getStatusStyle(selectedStudent.feeStatus)} rounded-lg font-[1000] text-[12px] shadow-sm uppercase`}
                        >
                          {selectedStudent.feeStatus}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 font-extrabold text-[12px] uppercase tracking-wider mb-1">
                      Total Paid ({filters.selectedDate})
                    </p>
                    <p className="text-[#10b981] font-[1000] text-[22px]">
                      Rs. {filteredTotals.paid.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-400 font-bold mt-1">
                      For {filters.selectedDate}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-[#10b981]/10 rounded-xl flex items-center justify-center text-[#10b981]">
                    <CheckCircle2 size={24} />
                  </div>
                </div>
                <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 font-extrabold text-[12px] uppercase tracking-wider mb-1">
                      Total Unpaid ({filters.selectedDate})
                    </p>
                    <p className="text-red-500 font-[1000] text-[22px]">
                      Rs. {filteredTotals.unpaid.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-400 font-bold mt-1">
                      For {filters.selectedDate}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-500">
                    <X size={24} />
                  </div>
                </div>
                <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 font-extrabold text-[12px] uppercase tracking-wider mb-1">
                      Records ({filters.selectedDate})
                    </p>
                    <p className="text-[#3b82f6] font-[1000] text-[22px]">
                      {filteredTotals.records}
                    </p>
                    <p className="text-xs text-gray-400 font-bold mt-1">
                      For {filters.selectedDate}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#3b82f6]">
                    <FileText size={24} />
                  </div>
                </div>
              </div>
              <div className="mt-10 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center text-[#3b82f6]">
                      <Calendar size={20} />
                    </div>
                    <h4 className="text-[18px] font-[1000] text-gray-900 tracking-tight">
                      Payment History - {filters.selectedDate}
                    </h4>
                  </div>
                  <div className="relative w-64">
                    <div className="relative">
                      <Calendar
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                        size={18}
                      />
                      <input
                        type="date"
                        value={filters.selectedDate}
                        onChange={handleDateFilterChange}
                        className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mt-4">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50/80 border-b border-gray-200">
                        <th className="py-4 px-6 font-[900] text-gray-700 text-[13px] text-left">
                          Class
                        </th>
                        <th className="py-4 px-6 font-[900] text-gray-700 text-[13px] text-left">
                          Amount (Rs)
                        </th>
                        <th className="py-4 px-6 font-[900] text-gray-700 text-[13px] text-left">
                          Payment Method
                        </th>
                        <th className="py-4 px-6 font-[900] text-gray-700 text-[13px] text-left">
                          Payment Date
                        </th>
                        <th className="py-4 px-6 font-[900] text-gray-700 text-[13px] text-left">
                          Status
                        </th>
                        <th className="py-4 px-6 font-[900] text-gray-700 text-[13px] text-left">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPayments.length > 0 ? (
                        filteredPayments.map((payment, index) => (
                          <tr
                            key={index}
                            className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                          >
                            <td className="py-4 px-6 font-bold text-gray-800 text-[14px]">
                              {payment.class || selectedStudent.class}
                            </td>
                            <td className="py-4 px-6 font-bold text-gray-800 text-[14px]">
                              Rs {payment.amount}
                            </td>
                            <td className="py-4 px-6 font-semibold text-gray-600 text-[14px]">
                              {payment.method}
                            </td>
                            <td className="py-4 px-6 font-semibold text-gray-600 text-[14px]">
                              {payment.paymentDate}
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex gap-2">
                                <span
                                  className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-sm inline-block ${payment.status === "Paid" ? "bg-[#10b981] text-white" : "bg-gray-200 text-gray-400 opacity-50"}`}
                                >
                                  Paid
                                </span>
                                <span
                                  className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-sm inline-block ${payment.status === "Unpaid" ? "bg-[#f87171] text-white" : "bg-gray-200 text-gray-400 opacity-50"}`}
                                >
                                  Unpaid
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <button className="flex items-center gap-1.5 text-[#3b82f6] hover:text-blue-700 font-bold text-[12px] transition-colors">
                                <Eye size={14} />
                                View
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="py-8 text-center">
                            <p className="text-gray-400 font-bold text-[14px]">
                              No payment records found for{" "}
                              {filters.selectedDate}.
                            </p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
        {!showStudentDetails && (
          <div className="bg-white rounded-[32px] p-12 text-center shadow-[0px_15px_45px_rgba(0,0,0,0.05)] border border-gray-100/50">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-[1000] text-gray-700 mb-2">
              No Student Selected
            </h3>
            <p className="text-gray-400 font-bold text-[14px] max-w-md mx-auto">
              Type a student name or ID in the search bar above to view their
              fee payment details.
            </p>
          </div>
        )}
      </div>
    );
  };

  const renderRecords = () => {
    const filteredPayments = getFilteredOnlinePayments();
    const filteredOtherPayments = getFilteredOtherPayments();
    const currentStats = getFilteredStats();

    return (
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
                Fee Management
              </h1>
              <p className="text-gray-500 font-bold text-[13px] mt-0.5">
                Manage and Monitor student payments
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          <div className="bg-white rounded-[24px] p-8 flex items-center justify-between shadow-[0px_10px_30px_rgba(0,0,0,0.04)] border border-gray-50 group hover:border-emerald-100 transition-all duration-300">
            <div className="space-y-1">
              <p className="text-gray-500 font-extrabold text-[16px] tracking-wide">
                Total Paid
              </p>
              <p className="text-[#10b981] font-[1000] text-[28px] tracking-tight">
                Rs. {stats.totalPaid.toLocaleString()}
              </p>
              <p className="text-xs text-gray-400 font-bold">
                {stats.totalPaid > 0
                  ? `From ${stats.totalRecords} records`
                  : "No paid records"}
              </p>
            </div>
            <div className="w-14 h-14 bg-[#10b981]/10 rounded-full flex items-center justify-center text-[#10b981] group-hover:scale-110 transition-transform duration-300 shadow-sm border border-emerald-200/50">
              <Check size={32} strokeWidth={3.5} />
            </div>
          </div>
          <div className="bg-white rounded-[24px] p-8 flex items-center justify-between shadow-[0px_10px_30px_rgba(0,0,0,0.04)] border border-gray-100 group hover:border-red-100 transition-all duration-300">
            <div className="space-y-1">
              <p className="text-gray-500 font-extrabold text-[16px] tracking-wide">
                Total Unpaid
              </p>
              <p className="text-[#f87171] font-[1000] text-[28px] tracking-tight">
                Rs. {stats.totalUnpaid.toLocaleString()}
              </p>
              <p className="text-xs text-gray-400 font-bold">
                {stats.totalUnpaid > 0
                  ? `From ${stats.totalRecords} records`
                  : "No unpaid records"}
              </p>
            </div>
            <div className="w-14 h-14 bg-[#f87171]/10 rounded-full flex items-center justify-center text-[#f87171] group-hover:scale-110 transition-transform duration-300 shadow-sm border border-red-200/50">
              <X size={32} strokeWidth={3.5} />
            </div>
          </div>
          <div className="bg-white rounded-[24px] p-8 flex items-center justify-between shadow-[0px_10px_30px_rgba(0,0,0,0.04)] border border-gray-100 group hover:border-amber-100 transition-all duration-300">
            <div className="space-y-1">
              <p className="text-gray-500 font-extrabold text-[16px] tracking-wide">
                Total Partial
              </p>
              <p className="text-[#f59e0b] font-[1000] text-[28px] tracking-tight">
                Rs. {stats.totalPartial.toLocaleString()}
              </p>
              <p className="text-xs text-gray-400 font-bold">
                {stats.totalPartial > 0
                  ? `From ${stats.totalRecords} records`
                  : "No partial payments"}
              </p>
            </div>
            <div className="w-14 h-14 bg-[#f59e0b]/10 rounded-full flex items-center justify-center text-[#f59e0b] group-hover:scale-110 transition-transform duration-300 shadow-sm border border-amber-200/50">
              <FileText size={32} strokeWidth={3.5} />
            </div>
          </div>
        </div>

        {(filters.class !== "All Classes" ||
          filters.month !== "All Months" ||
          filters.status !== "All Status") && (
          <div className="bg-blue-50 rounded-2xl p-4 mb-4 flex items-center justify-between">
            <p className="text-sm font-bold text-blue-700">
              Showing filtered results: {stats.totalRecords} record(s) found
            </p>
            <button
              onClick={() =>
                setFilters({
                  class: "All Classes",
                  month: "All Months",
                  status: "All Status",
                  selectedMonth: "February 2026",
                  selectedDate: "2026-02-15",
                })
              }
              className="text-xs font-bold text-blue-700 hover:text-blue-900 underline"
            >
              Clear Filters
            </button>
          </div>
        )}

        <div className="bg-white rounded-[32px] p-8 lg:p-10 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-sm font-[900] text-gray-900 mb-2">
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
                  <option>Grade 8 - Sinhala</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={18}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-[900] text-gray-900 mb-2">
                Filter By Month
              </label>
              <div className="relative">
                <select
                  value={filters.month}
                  onChange={handleMonthChange}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
                >
                  <option>All Months</option>
                  <option>February 2026</option>
                  <option>January 2026</option>
                  <option>December 2025</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={18}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-[900] text-gray-900 mb-2">
                Filter By Status
              </label>
              <div className="relative">
                <select
                  value={filters.status}
                  onChange={handleStatusChange}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
                >
                  <option>All Status</option>
                  <option>Paid</option>
                  <option>Unpaid</option>
                  <option>Partial</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={18}
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="max-h-[400px] overflow-y-auto relative">
              <table className="w-full text-center table-auto">
                <thead className="sticky top-0 bg-white z-10">
                  <tr className="border-b-2 border-gray-100">
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide text-left pl-4 w-[18%]">
                      Student Name
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide w-[12%]">
                      Student ID
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide text-left w-[25%]">
                      Class
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Month
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Amount
                    </th>
                    <th className="py-4 font-bold text-gray-900 text-[13px] tracking-wide">
                      Payment Status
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
                  ) : getFilteredFees().length > 0 ? (
                    getFilteredFees().map((fee, index) => (
                      <tr
                        key={fee._id || index}
                        className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="py-5 font-extrabold text-gray-900 text-[14px] text-left pl-4">
                          {fee.studentName}
                        </td>
                        <td className="py-5 font-semibold text-gray-700 text-[13px]">
                          {fee.studentId}
                        </td>
                        <td className="py-5 font-semibold text-gray-600 text-[13px] text-left">
                          {fee.className}
                        </td>
                        <td className="py-5 font-semibold text-gray-600 text-[13px]">
                          {fee.month}
                        </td>
                        <td className="py-5 font-bold text-gray-600 text-[14px]">
                          Rs {fee.amount ? fee.amount.toLocaleString() : "N/A"}
                        </td>
                        <td className="py-5">
                          <div className="flex justify-center">
                            <span
                              className={`px-4 py-1.5 rounded-full text-[12px] font-bold shadow-sm inline-block min-w-[70px] text-center ${getStatusStyle(fee.status)}`}
                            >
                              {fee.status}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="py-10 text-center">
                        <p className="text-gray-400 font-bold text-[14px]">
                          No records found matching the selected filters.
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
                      Loading fees data... Please wait
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => setPaymentMode("online")}
            className={`px-6 py-3 rounded-2xl font-bold text-[14px] flex items-center gap-2 transition-all ${paymentMode === "online" ? "bg-[#10b981] text-white shadow-lg" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          >
            <CreditCard size={18} />
            Online
          </button>
          <button
            onClick={() => setPaymentMode("manual")}
            className={`px-6 py-3 rounded-2xl font-bold text-[14px] flex items-center gap-2 transition-all ${paymentMode === "manual" ? "bg-[#10b981] text-white shadow-lg" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          >
            <FileText size={18} />
            Manual
          </button>
        </div>

        {paymentMode === "online" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div className="bg-white rounded-[24px] p-8 flex items-center justify-between shadow-[0px_10px_30px_rgba(0,0,0,0.04)] border border-gray-50 group hover:border-blue-100 transition-all duration-300">
              <div className="space-y-1">
                <p className="text-gray-500 font-extrabold text-[16px] tracking-wide">
                  All Online paid Students
                </p>
                <p className="text-[#3b82f6] font-[1000] text-[32px] tracking-tight">
                  {currentStats.totalStudents}
                </p>
                <p className="text-xs text-gray-400 font-bold">
                  For selected filters
                </p>
              </div>
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-[#3b82f6] group-hover:scale-110 transition-transform duration-300">
                <Users size={32} strokeWidth={2.5} />
              </div>
            </div>
            <div className="bg-white rounded-[24px] p-8 flex items-center justify-between shadow-[0px_10px_30px_rgba(0,0,0,0.04)] border border-gray-50 group hover:border-green-100 transition-all duration-300">
              <div className="space-y-1">
                <p className="text-gray-500 font-extrabold text-[16px] tracking-wide">
                  Approved
                </p>
                <p className="text-[#10b981] font-[1000] text-[32px] tracking-tight">
                  {currentStats.approved}
                </p>
                <p className="text-xs text-gray-400 font-bold">
                  For selected filters
                </p>
              </div>
              <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center text-[#10b981] group-hover:scale-110 transition-transform duration-300">
                <ThumbsUp size={32} strokeWidth={2.5} />
              </div>
            </div>
            <div className="bg-white rounded-[24px] p-8 flex items-center justify-between shadow-[0px_10px_30px_rgba(0,0,0,0.04)] border border-gray-50 group hover:border-red-100 transition-all duration-300">
              <div className="space-y-1">
                <p className="text-gray-500 font-extrabold text-[16px] tracking-wide">
                  Not Approved
                </p>
                <p className="text-[#f87171] font-[1000] text-[32px] tracking-tight">
                  {currentStats.notApproved}
                </p>
                <p className="text-xs text-gray-400 font-bold">
                  For selected filters
                </p>
              </div>
              <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center text-[#f87171] group-hover:scale-110 transition-transform duration-300">
                <ThumbsDown size={32} strokeWidth={2.5} />
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-[32px] p-8 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-[900] text-gray-900 mb-2">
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
                  <option>Grade 8 - Sinhala</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={18}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-[900] text-gray-900 mb-2">
                Filter By Month
              </label>
              <div className="relative">
                <select
                  value={filters.month}
                  onChange={handleMonthChange}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-[700] text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
                >
                  <option>All Months</option>
                  <option>February 2026</option>
                  <option>January 2026</option>
                  <option>December 2025</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={18}
                />
              </div>
            </div>
          </div>

          {paymentMode === "manual" && (
            <div className="mb-8">
              <label className="block text-sm font-[900] text-gray-900 mb-2">
                Enter Student Name
              </label>
              <div className="relative">
                <Search
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={manualSearchQuery}
                  onChange={handleManualSearchChange}
                  placeholder="Enter Student name or StudentID"
                  className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-4 pl-14 pr-12 font-bold text-[15px] text-gray-800 focus:outline-none focus:ring-4 focus:ring-[#3b82f6]/10 focus:border-[#3b82f6]/50 transition-all shadow-inner"
                />
              </div>
              {selectedManualStudent && (
                <div className="mt-2 p-4 bg-green-50 rounded-xl border border-green-200">
                  <p className="text-green-700 font-bold">
                    Student found: {selectedManualStudent.name} (
                    {selectedManualStudent.id})
                  </p>
                </div>
              )}
            </div>
          )}

          {paymentMode === "manual" && (
            <div className="flex justify-end mb-8">
              <button
                onClick={() => setShowManualPopup(true)}
                disabled={!selectedManualStudent}
                className={`px-8 py-4 rounded-2xl font-bold text-[16px] flex items-center gap-3 transition-all ${selectedManualStudent ? "bg-[#10b981] hover:bg-[#059669] text-white shadow-lg active:scale-95" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
              >
                <Save size={20} />
                Record Manual Payment
              </button>
            </div>
          )}

          <div className="overflow-x-auto mb-10">
            <h3 className="text-lg font-[900] text-gray-800 mb-4">
              {paymentMode === "online"
                ? "Online Payment Records"
                : "Payment Records"}
            </h3>
            <div className="border border-gray-200 rounded-xl overflow-hidden relative">
              <div className="max-h-[400px] overflow-y-auto">
                <table className="w-full text-center table-auto">
                  <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide text-left min-w-[150px]">
                        Student Name
                      </th>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[100px]">
                        Student ID
                      </th>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[120px]">
                        Payment Amount (Rs.)
                      </th>
                      {paymentMode === "online" ? (
                        <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[180px]">
                          Payment Status
                        </th>
                      ) : (
                        <>
                          <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[120px]">
                            Date
                          </th>
                          <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[100px]">
                            Time
                          </th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {tableLoading ? (
                      <>
                        {[1, 2, 3, 4, 5].map((item) => (
                          <SkeletonPaymentRow key={item} />
                        ))}
                      </>
                    ) : filteredPayments.length > 0 ? (
                      filteredPayments.map((payment, index) => (
                        <tr
                          key={payment._id || index}
                          className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                        >
                          <td className="py-4 px-4 font-extrabold text-gray-900 text-[14px] text-left">
                            {payment.studentName}
                          </td>
                          <td className="py-4 px-4 font-semibold text-gray-700 text-[13px]">
                            {payment.studentId}
                          </td>
                          <td className="py-4 px-4">
                            <div className="font-bold text-[14px] text-gray-800">
                              Rs: {payment.PaymentAmount || "2000"}
                            </div>
                          </td>
                          {paymentMode === "online" ? (
                            <td className="py-4 px-4">
                              {payment.paymentStatus ? (
                                <div className="flex justify-center gap-4">
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="radio"
                                      name={`status-${payment.studentId}`}
                                      checked={
                                        payment.paymentStatus === "Approved"
                                      }
                                      onChange={() =>
                                        handlePaymentStatusChange(
                                          payment.studentId,
                                          "Approved",
                                        )
                                      }
                                      className="w-4 h-4 text-[#10b981] focus:ring-[#10b981]"
                                    />
                                    <span className="text-sm font-bold text-gray-700">
                                      Approve
                                    </span>
                                  </label>
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="radio"
                                      name={`status-${payment.studentId}`}
                                      checked={
                                        payment.paymentStatus === "Not Approved"
                                      }
                                      onChange={() =>
                                        handlePaymentStatusChange(
                                          payment.studentId,
                                          "Not Approved",
                                        )
                                      }
                                      className="w-4 h-4 text-[#f87171] focus:ring-[#f87171]"
                                    />
                                    <span className="text-sm font-bold text-gray-700">
                                      Not Approve
                                    </span>
                                  </label>
                                </div>
                              ) : (
                                <span
                                  className={`px-4 py-1.5 rounded-full text-[12px] font-bold shadow-sm inline-block min-w-[100px] text-center ${
                                    payment.paymentStatus === "Approved"
                                      ? "bg-[#10b981] text-white"
                                      : "bg-[#f87171] text-white"
                                  }`}
                                >
                                  {payment.paymentStatus}
                                </span>
                              )}
                            </td>
                          ) : (
                            <>
                              <td className="py-4 px-4 font-semibold text-gray-700 text-[13px]">
                                {payment.date ||
                                  new Date().toISOString().split("T")[0]}
                              </td>
                              <td className="py-4 px-4 font-semibold text-gray-700 text-[13px] flex items-center gap-1 justify-center">
                                <Clock size={14} className="text-gray-500" />
                                {payment.time ||
                                  new Date().toLocaleTimeString("en-US", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: true,
                                  })}
                              </td>
                            </>
                          )}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={paymentMode === "online" ? 4 : 5}
                          className="py-8 text-center"
                        >
                          <p className="text-gray-400 font-bold text-[14px]">
                            No payment records found.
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
                      Loading payment records... Please wait
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <h3 className="text-lg font-[900] text-gray-800 mb-4">
              Other Payments
            </h3>
            <div className="border border-gray-200 rounded-xl overflow-hidden relative">
              <div className="max-h-[400px] overflow-y-auto">
                <table className="w-full text-center table-auto">
                  <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide text-left min-w-[150px]">
                        Student Name
                      </th>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[100px]">
                        Student ID
                      </th>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[120px]">
                        Payment Amount (Rs.)
                      </th>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[250px]">
                        Keep Note for this payment
                      </th>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[120px]">
                        Date
                      </th>
                      <th className="py-4 px-4 font-bold text-gray-900 text-[13px] tracking-wide min-w-[100px]">
                        Time
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableLoading ? (
                      <>
                        {[1, 2, 3, 4, 5].map((item) => (
                          <SkeletonOtherPaymentRow key={item} />
                        ))}
                      </>
                    ) : filteredOtherPayments.length > 0 ? (
                      filteredOtherPayments.map((payment, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                        >
                          <td className="py-4 px-4 font-extrabold text-gray-900 text-[14px] text-left">
                            {payment.studentName}
                          </td>
                          <td className="py-4 px-4 font-semibold text-gray-700 text-[13px]">
                            {payment.studentId}
                          </td>
                          <td className="py-4 px-4">
                            <div className="font-bold text-[14px] text-gray-800">
                              Rs: {payment.PaymentAmount || "0"}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <input
                              type="text"
                              value={
                                paymentNotes[
                                  `${payment.studentId}_${payment.paymentId}`
                                ] ||
                                payment.keepNote ||
                                ""
                              }
                              onChange={(e) =>
                                handleNoteChange(
                                  payment.studentId,
                                  payment.paymentId,
                                  e.target.value,
                                )
                              }
                              placeholder="Type note..."
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-3 text-[13px] font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#10b981]/50 focus:border-[#10b981] transition-all"
                            />
                          </td>
                          <td className="py-4 px-4 font-semibold text-gray-700 text-[13px]">
                            {payment.date ||
                              new Date().toISOString().split("T")[0]}
                          </td>
                          <td className="py-4 px-4 font-semibold text-gray-700 text-[13px] flex items-center gap-1 justify-center">
                            <Clock size={14} className="text-gray-500" />
                            {payment.time ||
                              new Date().toLocaleTimeString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="py-8 text-center">
                          <p className="text-gray-400 font-bold text-[14px]">
                            No other payment records found.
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
                      Loading other payments... Please wait
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {showManualPopup && selectedManualStudent && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[32px] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-[1000] text-gray-900">
                    Record Manual Payment
                  </h2>
                  <button
                    onClick={() => setShowManualPopup(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <XCircle size={24} />
                  </button>
                </div>
                <form onSubmit={handleManualPaymentSubmit}>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-[900] text-gray-900 mb-2">
                        Student Name
                      </label>
                      <input
                        type="text"
                        value={manualPaymentData.studentName}
                        readOnly
                        className="w-full bg-gray-100 border border-gray-200 rounded-xl py-3 px-4 font-bold text-[14px] text-gray-800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-[900] text-gray-900 mb-2">
                        Student ID
                      </label>
                      <input
                        type="text"
                        value={manualPaymentData.studentId}
                        readOnly
                        className="w-full bg-gray-100 border border-gray-200 rounded-xl py-3 px-4 font-bold text-[14px] text-gray-800"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-[900] text-gray-900 mb-3">
                        Payment Type
                      </label>
                      <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="paymentType"
                            value="main"
                            checked={manualPaymentData.paymentType === "main"}
                            onChange={(e) =>
                              setManualPaymentData({
                                ...manualPaymentData,
                                paymentType: e.target.value,
                                paymentAmount: "",
                              })
                            }
                            className="w-4 h-4 text-[#10b981] focus:ring-[#10b981]"
                          />
                          <span className="text-sm font-bold text-gray-700">
                            Regular Payment
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="paymentType"
                            value="other"
                            checked={manualPaymentData.paymentType === "other"}
                            onChange={(e) =>
                              setManualPaymentData({
                                ...manualPaymentData,
                                paymentType: e.target.value,
                                otherPaymentAmount: "",
                              })
                            }
                            className="w-4 h-4 text-[#10b981] focus:ring-[#10b981]"
                          />
                          <span className="text-sm font-bold text-gray-700">
                            Other Payment
                          </span>
                        </label>
                      </div>
                    </div>

                    {manualPaymentData.paymentType === "main" && (
                      <div>
                        <label className="block text-sm font-[900] text-gray-900 mb-2">
                          Payment Amount (Rs.)
                        </label>
                        <input
                          type="number"
                          value={manualPaymentData.paymentAmount}
                          onChange={(e) =>
                            setManualPaymentData({
                              ...manualPaymentData,
                              paymentAmount: e.target.value,
                            })
                          }
                          placeholder="Enter Amount"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#10b981]/50"
                          required
                        />
                      </div>
                    )}

                    {manualPaymentData.paymentType === "other" && (
                      <>
                        <div>
                          <label className="block text-sm font-[900] text-gray-900 mb-2">
                            Other Payment Amount (Rs.)
                          </label>
                          <input
                            type="number"
                            value={manualPaymentData.otherPaymentAmount}
                            onChange={(e) =>
                              setManualPaymentData({
                                ...manualPaymentData,
                                otherPaymentAmount: e.target.value,
                              })
                            }
                            placeholder="Enter Additional Amount"
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#10b981]/50"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-[900] text-gray-900 mb-2">
                            Keep Note for this payment
                          </label>
                          <textarea
                            value={manualPaymentData.keepNote}
                            onChange={(e) =>
                              setManualPaymentData({
                                ...manualPaymentData,
                                keepNote: e.target.value,
                              })
                            }
                            placeholder="Type here..."
                            rows="3"
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#10b981]/50"
                          />
                        </div>
                      </>
                    )}

                    <div className="flex gap-4 pt-4">
                      <button
                        type="submit"
                        disabled={
                          (manualPaymentData.paymentType === "main" &&
                            !manualPaymentData.paymentAmount) ||
                          (manualPaymentData.paymentType === "other" &&
                            !manualPaymentData.otherPaymentAmount)
                        }
                        className={`flex-1 py-3 rounded-xl font-bold text-[14px] transition-all ${
                          (manualPaymentData.paymentType === "main" &&
                            manualPaymentData.paymentAmount) ||
                          (manualPaymentData.paymentType === "other" &&
                            manualPaymentData.otherPaymentAmount)
                            ? "bg-[#10b981] hover:bg-[#059669] text-white"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Record Payment
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowManualPopup(false)}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-bold text-[14px] transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return viewMode === "scanner" ? renderScanner() : renderRecords();
};

export default ManageFees;
// adding loading animation to managefee
