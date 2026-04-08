import React, { useState, useEffect } from "react";
import {
  Users,
  UserPlus,
  X,
  Shield,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

const StaffManagement = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [tableLoading, setTableLoading] = useState(true); // 👈 ADD THIS

  // Dummy data for frontend display
  const [staffList, setStaffList] = useState([
    {
      id: 1,
      name: "John Doe",
      type: "Internal",
      role: "Staff Admin",
      status: "Active",
    },
    {
      id: 2,
      name: "Jane Smith",
      type: "External",
      role: "Consultant",
      status: "Active",
    },
  ]);

  // 👇 ADD LOADING EFFECT
  useEffect(() => {
    setTimeout(() => {
      setTableLoading(false);
    }, 25000);
  }, []);

  const accessModules = [
    "Dashboard",
    "Staff Management",
    "Teachers",
    "Classes",
    "Students",
    "Fees",
    "Attendance",
    "Messages",
    "Reports",
    "Settings",
  ];

  const internalStaffCount = staffList.filter(
    (s) => s.type === "Internal",
  ).length;
  const externalStaffCount = staffList.filter(
    (s) => s.type === "External",
  ).length;

  // 👇 ADD SKELETON ROW COMPONENT
  const SkeletonRow = () => (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4">
        <div className="h-5 bg-gray-200 rounded animate-pulse w-32"></div>
      </td>
      <td className="px-6 py-4">
        <div className="h-7 bg-gray-200 rounded-full animate-pulse w-24"></div>
      </td>
      <td className="px-6 py-4">
        <div className="h-5 bg-gray-200 rounded animate-pulse w-28"></div>
      </td>
      <td className="px-6 py-4">
        <div className="h-7 bg-gray-200 rounded-full animate-pulse w-20"></div>
      </td>
      <td className="px-6 py-4 text-right">
        <div className="h-5 bg-gray-200 rounded animate-pulse w-12 ml-auto"></div>
      </td>
    </tr>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-[1000] text-gray-800">
            Staff Management
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Manage internal and external staff members and their access
            controls.
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <ShieldCheck size={80} />
          </div>
          <h2 className="text-lg font-bold opacity-90">Internal Staff</h2>
          <div className="text-4xl font-[1000] mt-2">{internalStaffCount}</div>
          <p className="text-sm opacity-80 mt-1">Total Internal Members</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <ExternalLink size={80} />
          </div>
          <h2 className="text-lg font-bold opacity-90">External Staff</h2>
          <div className="text-4xl font-[1000] mt-2">{externalStaffCount}</div>
          <p className="text-sm opacity-80 mt-1">Total External Members</p>
        </div>
      </div>

      {/* Registered List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">
            Registered Staff List
          </h2>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors"
          >
            <UserPlus size={18} />
            Add Staff
          </button>
        </div>
        <div className="overflow-x-auto relative">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-bold">Name</th>
                <th className="px-6 py-4 font-bold">Type</th>
                <th className="px-6 py-4 font-bold">Role</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tableLoading ? (
                // Show skeleton rows
                <>
                  {[1, 2, 3, 4, 5].map((item) => (
                    <SkeletonRow key={item} />
                  ))}
                </>
              ) : (
                // Show actual data
                staffList.map((staff) => (
                  <tr
                    key={staff.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {staff.name}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          staff.type === "Internal"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {staff.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {staff.role}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                        {staff.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-bold">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
              {!tableLoading && staffList.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No staff members registered yet.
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
                  Loading staff data... Please wait
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Staff Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-3xl sticky top-0 z-10">
              <h2 className="text-xl font-[1000] text-gray-800 flex items-center gap-2">
                <UserPlus size={24} className="text-blue-600" />
                Add New Staff
              </h2>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-gray-200 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Staff Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
                    placeholder="Enter email"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Staff Type
                  </label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm">
                    <option value="">Select Type</option>
                    <option value="Internal">Internal Staff</option>
                    <option value="External">External Staff</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Role
                  </label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm">
                    <option value="">Select Role</option>
                    <option value="admin">Administrator</option>
                    <option value="manager">Manager</option>
                    <option value="clerk">Clerk</option>
                    <option value="consultant">Consultant</option>
                    <option value="support">Support Staff</option>
                  </select>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Shield size={18} className="text-blue-600" />
                  Access Permissions
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Select the modules this staff member is allowed to access.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {accessModules.map((module) => (
                    <label
                      key={module}
                      className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-blue-50 cursor-pointer transition-colors group"
                    >
                      <div className="relative flex items-center">
                        <input
                          type="checkbox"
                          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer transition-all"
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">
                        {module}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-3xl flex justify-end gap-3 sticky bottom-0">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-6 py-2.5 rounded-xl font-bold text-sm text-gray-600 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                }}
                className="px-6 py-2.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-lg shadow-blue-500/30"
              >
                Save Staff Member
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;
// adding loading annimation to staff management
