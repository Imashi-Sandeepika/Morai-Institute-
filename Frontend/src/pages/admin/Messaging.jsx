import React, { useState } from "react";
import { ChevronDown, Send } from "lucide-react";

const Messaging = () => {
  const [activeTab, setActiveTab] = useState("Via Teacher's Class");
  const [message, setMessage] = useState("");

  // State for selections
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedRecipient, setSelectedRecipient] = useState("");
  const [selectedDirectRecipient, setSelectedDirectRecipient] = useState("");
  const [selectedBroadcastGroup, setSelectedBroadcastGroup] = useState("");

  // Mock data - replace with actual data from your backend
  const teachers = [
    { id: 1, name: "Dr. Sarah Johnson" },
    { id: 2, name: "Prof. Michael Chen" },
    { id: 3, name: "Ms. Emily Rodriguez" },
    { id: 4, name: "Mr. David Kim" },
    { id: 5, name: "Mrs. Lisa Thompson" },
  ];

  const classes = [
    { id: 101, name: "Mathematics 101", teacherId: 1 },
    { id: 102, name: "Physics Advanced", teacherId: 2 },
    { id: 103, name: "English Literature", teacherId: 3 },
    { id: 104, name: "Chemistry Lab", teacherId: 4 },
    { id: 105, name: "History 202", teacherId: 5 },
    { id: 106, name: "Computer Science", teacherId: 1 },
    { id: 107, name: "Art & Design", teacherId: 3 },
  ];

  const students = [
    {
      id: 201,
      name: "Alex Johnson",
      parentName: "Robert Johnson",
      classId: 101,
    },
    { id: 202, name: "Maya Chen", parentName: "Wei Chen", classId: 102 },
    {
      id: 203,
      name: "Sophia Rodriguez",
      parentName: "Carlos Rodriguez",
      classId: 103,
    },
    { id: 204, name: "James Kim", parentName: "Soo Jin Kim", classId: 104 },
    {
      id: 205,
      name: "Emma Thompson",
      parentName: "Sarah Thompson",
      classId: 105,
    },
    {
      id: 206,
      name: "Liam Johnson",
      parentName: "Robert Johnson",
      classId: 101,
    },
    { id: 207, name: "Zara Chen", parentName: "Wei Chen", classId: 106 },
    {
      id: 208,
      name: "Oliver Smith",
      parentName: "Jennifer Smith",
      classId: 107,
    },
    {
      id: 209,
      name: "Isabella Garcia",
      parentName: "Maria Garcia",
      classId: 103,
    },
    {
      id: 210,
      name: "Noah Williams",
      parentName: "James Williams",
      classId: 104,
    },
  ];

  // Filter classes based on selected teacher
  const filteredClasses = selectedTeacher
    ? classes.filter((cls) => cls.teacherId === parseInt(selectedTeacher))
    : [];

  // Filter students/parents based on selected class
  const filteredRecipients = selectedClass
    ? students
        .filter((student) => student.classId === parseInt(selectedClass))
        .flatMap((student) => [
          { id: `s-${student.id}`, name: student.name, type: "Student" },
          {
            id: `p-${student.id}`,
            name: student.parentName,
            type: "Parent",
            studentName: student.name,
          },
        ])
    : [];

  // All possible recipients for Direct Message (flattened list)
  const allRecipients = [
    ...teachers.map((t) => ({
      id: `t-${t.id}`,
      name: t.name,
      type: "Teacher",
    })),
    ...students.flatMap((s) => [
      { id: `s-${s.id}`, name: s.name, type: "Student" },
      {
        id: `p-${s.id}`,
        name: s.parentName,
        type: "Parent",
        studentName: s.name,
      },
    ]),
  ];

  // Broadcast groups
  const broadcastGroups = [
    { id: "all-teachers", name: "All Teachers", count: teachers.length },
    { id: "all-students", name: "All Students", count: students.length },
    { id: "all-parents", name: "All Parents", count: students.length },
    ...classes.map((cls) => ({
      id: `class-${cls.id}`,
      name: `${cls.name} - All Students`,
      count: students.filter((s) => s.classId === cls.id).length,
    })),
    ...classes.map((cls) => ({
      id: `class-parents-${cls.id}`,
      name: `${cls.name} - All Parents`,
      count: students.filter((s) => s.classId === cls.id).length,
    })),
  ];

  const tabs = ["Via Teacher's Class", "Direct Message", "Broadcast"];

  const handleSendMessage = () => {
    let recipientInfo = "";

    switch (activeTab) {
      case "Via Teacher's Class":
        const teacher = teachers.find(
          (t) => t.id === parseInt(selectedTeacher),
        );
        const classInfo = classes.find((c) => c.id === parseInt(selectedClass));
        const recipient = filteredRecipients.find(
          (r) => r.id === selectedRecipient,
        );
        recipientInfo = `Teacher: ${teacher?.name || "Not selected"}\nClass: ${classInfo?.name || "Not selected"}\nRecipient: ${recipient ? `${recipient.name} (${recipient.type})` : "Not selected"}`;
        break;
      case "Direct Message":
        const directRecipient = allRecipients.find(
          (r) => r.id === selectedDirectRecipient,
        );
        recipientInfo = `Recipient: ${directRecipient ? `${directRecipient.name} (${directRecipient.type})` : "Not selected"}`;
        break;
      case "Broadcast":
        const broadcastGroup = broadcastGroups.find(
          (g) => g.id === selectedBroadcastGroup,
        );
        recipientInfo = `Broadcast Group: ${broadcastGroup?.name || "Not selected"}`;
        break;
    }

    alert(
      `Message sent via: ${activeTab}\n${recipientInfo}\nMessage: ${message}`,
    );
    setMessage("");
  };

  // Reset dependent fields when teacher changes
  const handleTeacherChange = (e) => {
    setSelectedTeacher(e.target.value);
    setSelectedClass("");
    setSelectedRecipient("");
  };

  // Reset dependent field when class changes
  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
    setSelectedRecipient("");
  };

  return (
    <div className="space-y-6 fade-in w-full pb-10">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[32px] font-[1000] text-gray-900 tracking-tight leading-none mb-2">
            Messaging
          </h1>
          <p className="text-gray-400 font-extrabold text-[14px]">
            Send messages to students, parents, and teachers
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-200/60 p-1.5 rounded-[20px] inline-flex items-center w-full max-w-5xl mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              // Reset selections when switching tabs
              setSelectedTeacher("");
              setSelectedClass("");
              setSelectedRecipient("");
              setSelectedDirectRecipient("");
              setSelectedBroadcastGroup("");
            }}
            className={`flex-1 py-3.5 px-6 rounded-[16px] text-[15px] font-[900] transition-all duration-300 ${
              activeTab === tab
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[32px] p-10 lg:p-14 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50 max-w-5xl">
        {activeTab !== "Via Teacher's Class" && (
          <h2 className="text-[20px] font-[1000] text-gray-900 mb-10 uppercase tracking-tighter">
            Send New Message
          </h2>
        )}

        {activeTab === "Via Teacher's Class" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Step 1 - Select Teacher */}
            <div className="space-y-4 text-center md:text-left">
              <label className="block text-[16px] font-[1000] text-gray-900">
                1. Select A Teacher
              </label>
              <div className="relative">
                <select
                  value={selectedTeacher}
                  onChange={handleTeacherChange}
                  className="w-full appearance-none bg-white border border-gray-100 rounded-xl py-4 px-6 font-bold text-[13px] text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer text-center"
                >
                  <option value="">Choose a teacher</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none"
                  size={18}
                />
              </div>
            </div>

            {/* Step 2 - Select Class */}
            <div className="space-y-4 text-center md:text-left">
              <label className="block text-[16px] font-[1000] text-gray-900">
                2. Select A Class
              </label>
              <div className="relative">
                <select
                  value={selectedClass}
                  onChange={handleClassChange}
                  disabled={!selectedTeacher}
                  className={`w-full appearance-none bg-white border border-gray-100 rounded-xl py-4 px-6 font-bold text-[13px] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer text-center ${
                    !selectedTeacher
                      ? "text-gray-400 bg-gray-50"
                      : "text-gray-900"
                  }`}
                >
                  <option value="">
                    {selectedTeacher
                      ? "Choose a class"
                      : "Select teacher first"}
                  </option>
                  {filteredClasses.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none"
                  size={18}
                />
              </div>
            </div>

            {/* Step 3 - Select Student/Parent */}
            <div className="space-y-4 text-center md:text-left">
              <label className="block text-[16px] font-[1000] text-gray-900">
                3. Select Student / Parent
              </label>
              <div className="relative">
                <select
                  value={selectedRecipient}
                  onChange={(e) => setSelectedRecipient(e.target.value)}
                  disabled={!selectedClass}
                  className={`w-full appearance-none bg-white border border-gray-100 rounded-xl py-4 px-6 font-bold text-[13px] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer text-center ${
                    !selectedClass
                      ? "text-gray-400 bg-gray-50"
                      : "text-gray-900"
                  }`}
                >
                  <option value="">
                    {selectedClass ? "Choose recipient" : "Select class first"}
                  </option>
                  <option value="all">
                    All students and parents in this class
                  </option>
                  {filteredRecipients.map((recipient) => (
                    <option key={recipient.id} value={recipient.id}>
                      {recipient.name} ({recipient.type})
                      {recipient.type === "Parent" &&
                        ` of ${recipient.studentName}`}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none"
                  size={18}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "Direct Message" && (
          <div className="mb-12 space-y-6">
            <div className="space-y-4">
              <label className="block text-[16px] font-[1000] text-gray-900">
                1. Select recipient....
              </label>
              <div className="relative">
                <select
                  value={selectedDirectRecipient}
                  onChange={(e) => setSelectedDirectRecipient(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-[14px] py-3 px-8 font-bold text-[13px] text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
                >
                  <option value="">Choose recipient</option>
                  <optgroup label="Teachers">
                    {allRecipients
                      .filter((r) => r.type === "Teacher")
                      .map((recipient) => (
                        <option key={recipient.id} value={recipient.id}>
                          {recipient.name} (Teacher)
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Students">
                    {allRecipients
                      .filter((r) => r.type === "Student")
                      .map((recipient) => (
                        <option key={recipient.id} value={recipient.id}>
                          {recipient.name} (Student)
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Parents">
                    {allRecipients
                      .filter((r) => r.type === "Parent")
                      .map((recipient) => (
                        <option key={recipient.id} value={recipient.id}>
                          {recipient.name} (Parent of {recipient.studentName})
                        </option>
                      ))}
                  </optgroup>
                </select>
                <ChevronDown
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none"
                  size={20}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "Broadcast" && (
          <div className="mb-12 space-y-6">
            <div className="space-y-4">
              <label className="block text-[16px] font-[1000] text-gray-900">
                Broadcast To....
              </label>
              <div className="relative">
                <select
                  value={selectedBroadcastGroup}
                  onChange={(e) => setSelectedBroadcastGroup(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-[14px] py-3 px-8 font-bold text-[13px] text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm cursor-pointer"
                >
                  <option value="">Choose broadcast group</option>
                  {broadcastGroups.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.name} ({group.count}{" "}
                      {group.count === 1 ? "recipient" : "recipients"})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none"
                  size={20}
                />
              </div>
            </div>
          </div>
        )}

        <div className="space-y-6">
          <div className="space-y-4">
            <label className="block text-[18px] font-[1000] text-gray-900">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type Your Message Here..."
              className="w-full bg-white border border-gray-300 rounded-[12px] py-5 px-6 font-bold text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm min-h-[160px] placeholder-gray-300"
            ></textarea>
          </div>

          <button
            onClick={handleSendMessage}
            className="bg-[#3b82f6] hover:bg-blue-600 text-white px-12 py-4 rounded-[12px] text-[18px] font-[1000] transition-all transform shadow-lg hover:scale-[1.02] active:scale-95"
          >
            Send Your Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default Messaging;
// Test 1
