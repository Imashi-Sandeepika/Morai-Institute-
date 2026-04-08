import React, { useState, useEffect } from 'react';
import { CreditCard, Upload, History, CheckCircle, XCircle, Clock, ChevronRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const StudentFees = () => {
    const { user } = useAuth();
    const [history, setHistory] = useState([]);
    const [outstandingBalance, setOutstandingBalance] = useState(0);
    const [nextDueDate, setNextDueDate] = useState('N/A');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch fees data from backend
    useEffect(() => {
        const fetchFeesData = async () => {
            try {
                setLoading(true);
                setError(null);

                if (!user?.id) return;

                const response = await api.get('/fees', {
                    params: { student_id: user.id }
                });

                const feesData = response.data.data || [];

                // Transform backend data to component format and calculate balance
                const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
                let totalUnpaid = 0;
                let latestUnpaidDate = null;

                const transformedHistory = feesData.map((fee) => {
                    const monthIndex = parseInt(fee.month) - 1;
                    const monthName = monthNames[monthIndex] || 'Unknown';
                    const monthDisplay = `${monthName} ${fee.year}`;

                    // Calculate status and colors
                    let status = 'PENDING';
                    let statusColor = 'bg-amber-50 text-amber-600';
                    let iconColor = 'text-amber-500';

                    if (fee.status === 'paid') {
                        status = 'PAID';
                        statusColor = 'bg-emerald-50 text-emerald-600';
                        iconColor = 'text-emerald-500';
                    } else if (fee.status === 'unpaid') {
                        status = 'UNPAID';
                        statusColor = 'bg-red-50 text-red-600';
                        iconColor = 'text-red-500';
                        totalUnpaid += fee.amount;
                        if (!latestUnpaidDate) {
                            latestUnpaidDate = new Date(fee.created_at);
                        }
                    }

                    return {
                        id: fee.id,
                        month: monthDisplay,
                        amount: `LKR ${fee.amount}`,
                        status: status,
                        statusColor: statusColor,
                        iconColor: iconColor,
                        rawAmount: fee.amount
                    };
                });

                setHistory(transformedHistory);
                setOutstandingBalance(totalUnpaid);

                // Calculate next due date (25th of next month if unpaid exists)
                if (latestUnpaidDate) {
                    const nextDue = new Date(latestUnpaidDate);
                    nextDue.setMonth(nextDue.getMonth() + 1);
                    nextDue.setDate(25);
                    const formattedDate = nextDue.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
                    setNextDueDate(formattedDate);
                }
            } catch (err) {
                console.error('Error fetching fees data:', err);
                setError(err.response?.data?.message || 'Failed to load fees information');
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) {
            fetchFeesData();
        }
    }, [user]);

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Loading State */}
            {loading && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                        <p className="text-gray-700 font-semibold">Loading fees information...</p>
                    </div>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="text-red-500 shrink-0 mt-1" size={20} />
                    <div>
                        <p className="font-semibold text-red-800">Error loading fees</p>
                        <p className="text-red-700 text-sm">{error}</p>
                    </div>
                </div>
            )}
            <div>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Finances & Fees</h1>
                <p className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest text-[11px]">Manage your payments and receipts</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Outstanding Balance Card */}
                <div className="lg:col-span-1">
                    <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden flex flex-col items-center text-center">
                        <div className="absolute top-[-100px] right-[-100px] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                            <CreditCard size={32} />
                        </div>
                        <p className="text-blue-100 text-[11px] font-black uppercase tracking-[3px] mb-2">Outstanding Balance</p>
                        <h2 className="text-4xl font-black mb-2">LKR {outstandingBalance}</h2>
                        <p className="text-blue-200 text-[12px] font-bold mb-8 italic">Next Due: {nextDueDate}</p>
                        
                        <button className="w-full bg-white text-blue-700 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 group">
                            <Upload size={18} className="group-hover:translate-y-[-2px] transition-transform" /> Upload Payment Slip
                        </button>
                    </div>

                    <div className="mt-8 bg-gray-50 border border-gray-100 rounded-3xl p-6">
                        <h4 className="font-black text-gray-900 text-sm mb-4 uppercase tracking-widest">Payment Instructions</h4>
                        <ul className="space-y-3">
                            <li className="flex gap-3 text-[12px] font-bold text-gray-500">
                                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">1</div>
                                Deposit to Commercial Bank: 8000452617
                            </li>
                            <li className="flex gap-3 text-[12px] font-bold text-gray-500">
                                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">2</div>
                                Clearly write the Student ID on the slip
                            </li>
                            <li className="flex gap-3 text-[12px] font-bold text-gray-500">
                                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">3</div>
                                Upload a clear photo of the bank receipt here
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Payment History */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-gray-50">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                                <History className="text-blue-600" /> Payment History
                            </h3>
                            <button className="text-[12px] font-black text-gray-400 hover:text-blue-600 uppercase tracking-widest">Filter By Year</button>
                        </div>

                        <div className="space-y-4">
                            {history.map((item) => (
                                <div key={item.id} className="group bg-gray-50/50 hover:bg-white p-5 rounded-[25px] border border-gray-100 flex items-center justify-between transition-all duration-300 hover:shadow-xl hover:border-transparent cursor-pointer">
                                    <div className="flex items-center gap-5">
                                        <div className={`w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                            <History className={item.iconColor} size={22} />
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-gray-900 text-[16px] mb-0.5">{item.month}</h4>
                                            <p className="text-[14px] font-black text-gray-400">{item.amount}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className={`${item.statusColor} px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[1px] shadow-sm`}>
                                            {item.status}
                                        </span>
                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-300 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                                            <ChevronRight size={16} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentFees;
