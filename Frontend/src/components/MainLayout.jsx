import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, UserCheck, CreditCard, Settings, Menu, Bell, Search, LogOut, ChevronLeft } from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen }) => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const getNavItems = () => {
        const homeIcon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>;
        const userIcon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
        const bookIcon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>;
        const attendanceIcon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><polyline points="16 11 18 13 22 9" /></svg>;
        const feeIcon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /><path d="M7 15h.01M11 15h2" /></svg>;

        switch (user?.role) {
            case 'superadmin':
            case 'admin':
            case 'institute':
                return [
                    { name: 'Dashboard', path: '/admin/dashboard', icon: homeIcon },
                    { name: 'Teachers', path: '/admin/teachers', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg> },
                    { name: 'Classes', path: '/admin/classes', icon: bookIcon },
                    { name: 'Students', path: '/admin/students', icon: <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg> },
                    { name: 'Fees', path: '/admin/fees', icon: feeIcon },
                    { name: 'Attendance', path: '/admin/attendance', icon: attendanceIcon },
                    { name: 'Messages', path: '/admin/messages', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /><circle cx="8" cy="12" r=".5" fill="currentColor" /><circle cx="12" cy="12" r=".5" fill="currentColor" /><circle cx="16" cy="12" r=".5" fill="currentColor" /></svg> },
                    { name: 'Reports', path: '/admin/reports', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M8 13h2" /><path d="M8 17h2" /><path d="M14 13h2" /><path d="M14 17h2" /></svg> },
                    { name: 'Staff', path: '/admin/staff', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> },
                    { name: 'Settings', path: '/admin/settings', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg> },
                ];
            case 'teacher':
                return [
                    { name: 'Dashboard', path: '/teacher/dashboard', icon: homeIcon },
                    { name: 'Attendance', path: '/teacher/attendance', icon: attendanceIcon },
                    { name: 'Classes', path: '/teacher/classes', icon: bookIcon },
                    { name: 'Announce', path: '/teacher/announcements', icon: <Bell /> },
                ];
            case 'student':
                return [
                    { name: 'Dashboard', path: '/student/dashboard', icon: homeIcon },
                    { name: 'Attendance', path: '/student/attendance', icon: attendanceIcon },
                    { name: 'Fees', path: '/student/fees', icon: feeIcon },
                    { name: 'Alerts', path: '/student/notifications', icon: <Bell /> },
                ];
            case 'parent':
                return [
                    { name: 'Dashboard', path: '/parent/dashboard', icon: homeIcon },
                    { name: 'Attendance', path: '/parent/attendance', icon: attendanceIcon },
                    { name: 'Fees', path: '/parent/fees', icon: feeIcon },
                    { name: 'Alerts', path: '/parent/notifications', icon: <Bell /> },
                ];
            default: return [];
        }
    };

    const navItems = getNavItems();

    return (
        <aside className={`fixed inset-y-0 left-0 bg-[#3b82f6] text-white w-24 transform transition-transform duration-300 ease-in-out z-20 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 flex flex-col py-8 shadow-2xl rounded-r-[40px] border-r border-white/10`}>

            <div className="flex flex-col items-center gap-4 mb-6 h-full">
                {/* Brand Text Vertical - More Compact */}
                <div className="flex items-center justify-center -rotate-180 [writing-mode:vertical-lr] text-white/80 font-[1000] text-[14px] tracking-[3px] uppercase mb-6 select-none opacity-60">
                    {user?.instituteName || 'SISILKA'}
                </div>

                <nav className="flex-1 flex flex-col items-center gap-2 w-full overflow-y-auto no-scrollbar pb-4 px-2">
                    {navItems.map((item, index) => {
                        const isActive = location.pathname.startsWith(item.path);
                        return (
                            <Link key={index} to={item.path} title={item.name} className={`w-[60px] flex flex-col items-center gap-0.5 py-2 rounded-[18px] transition-all duration-300 group ${isActive ? 'bg-white shadow-lg text-[#3b82f6]' : 'text-blue-100/70 hover:bg-white/10 hover:text-white'}`}>
                                <span className={`${isActive ? 'scale-100' : 'group-hover:scale-105'} transition-transform duration-300`}>
                                    {React.cloneElement(item.icon, { size: 20, strokeWidth: 2.5 })}
                                </span>
                                <span className={`text-[8px] font-[1000] uppercase tracking-wider text-center leading-none ${isActive ? 'text-[#3b82f6]' : 'opacity-60'}`}>
                                    {item.name}
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto px-4 w-full flex flex-col items-center pb-2">
                    <button
                        onClick={logout}
                        title="Logout"
                        className="w-[60px] flex flex-col items-center gap-0.5 py-2 rounded-[18px] bg-white/10 text-white/70 hover:bg-red-500 hover:text-white transition-all duration-300 group"
                    >
                        <LogOut size={18} className="transition-transform group-hover:scale-105" />
                        <span className="text-[8px] font-[1000] uppercase tracking-wider">Logout</span>
                    </button>
                </div>
            </div>
        </aside>
    );
};

const Header = ({ setIsOpen }) => {
    const { user } = useAuth();

    return (
        <header className="bg-white/30 md:bg-transparent backdrop-blur-md sticky top-0 z-10 md:pt-8 md:px-12">
            <div className="flex items-center justify-between">
                <button onClick={() => setIsOpen(prev => !prev)} className="md:hidden text-gray-500 hover:text-gray-700 bg-white shadow-sm p-3 rounded-xl">
                    <Menu size={22} />
                </button>

                <div className="hidden md:flex items-center gap-4">
                    <div className="bg-[#1e1b4b] text-white font-extrabold text-3xl w-14 h-14 rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg border border-white/20">
                        <span className="relative z-10 tracking-tighter flex items-center justify-center">
                            <span className="text-white">M</span>
                            <span className="absolute bottom-1 right-0 text-emerald-400 text-3xl opacity-90 rotate-12 font-[1000]">v</span>
                        </span>
                    </div>
                    <div>
                        <h1 className="font-[1000] text-gray-900 text-xl tracking-tight leading-tight">Morai Institute OS</h1>
                        <p className="text-[11px] text-gray-400 font-bold tracking-[0.05em] uppercase">Institute Management System</p>
                    </div>
                </div>

                <div className="flex items-center gap-6 ml-auto">
                    <div className="flex items-center gap-4 text-right">
                        <div>
                            <p className="font-[1000] text-gray-900 text-[16px] leading-none">{user?.name || 'Morai User'}</p>
                            <p className="text-gray-400 text-[12px] font-bold mt-1.5">{user?.email || 'user@morai.edu'}</p>
                        </div>
                        <div className="w-14 h-14 bg-[#3b82f6] text-white font-[1000] text-[20px] rounded-full flex items-center justify-center shadow-lg border-2 border-white ring-4 ring-blue-50 overflow-hidden">
                            {user?.profilePicture ? (
                                <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                (user?.name || 'MU').split(' ').map(n => n[0]).join('').toUpperCase()
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

const MainLayout = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            <div className={`flex-1 flex flex-col transition-all duration-300 md:ml-24 ${isSidebarOpen ? 'ml-24 bg-gray-900/50 md:bg-transparent absolute inset-0 z-0' : ''}`}>
                <Header setIsOpen={setIsSidebarOpen} />
                <main className="flex-1 p-6 md:p-10 overflow-auto h-[calc(100vh-73px)]">
                    <div className="max-w-[1400px] mx-auto animate-fadeIn">
                        {children}
                    </div>
                </main>
            </div>

            {/* Overlay for mobile sidebar */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-gray-900/40 z-10 md:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
            )}
        </div>
    );
};

export default MainLayout;
