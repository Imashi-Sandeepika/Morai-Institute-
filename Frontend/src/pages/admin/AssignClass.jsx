import React, { useState, useEffect } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

const AssignClass = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [selectedClasses, setSelectedClasses] = useState([]);
  const [originalClasses, setOriginalClasses] = useState([]);
  const [saving, setSaving] = useState(false);

  // Load enrolled classes whenever student ID changes
  useEffect(() => {
    const fetchEnrolled = async () => {
      try {
        const res = await api.get(`/students/${id}`);
        const classes = res.data.data.enrolled_classes || [];
        // enrolled_classes from backend: [{ id, name, subject, ... }]
        // Backend returns class IDs that match the database
        const enrolledIds = classes.map((cls) => cls.id);
        setSelectedClasses(enrolledIds);
        setOriginalClasses(enrolledIds);
      } catch (error) {
        console.error("Failed to fetch enrolled classes:", error);
        // Fallback mock data — remove when backend is live
        const mockData = {
          1: ["G6-MATH-T1", "G10-SCI-T1", "G12-CM-T2"],
          2: ["G7-ENG-T1", "G11-MATH-T2"],
          3: ["G8-SCI-T1", "G10-MATH-T1"],
        };
        const fallback = mockData[id] || [];
        setSelectedClasses(fallback);
        setOriginalClasses(fallback);
      }
    };
    fetchEnrolled();
  }, [id]);

  const handleToggleClass = (subjectId) => {
    setSelectedClasses((prev) =>
      prev.includes(subjectId)
        ? prev.filter((c) => c !== subjectId)
        : [...prev, subjectId],
    );
  };

  const categories = [
    {
      title: "",
      gridCols: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
      items: [
        {
          title: "Grade 6",
          subjects: [
            { name: "Mathematics", id: "G6-MATH-T1" },
            { name: "Mathematics", id: "G6-MATH-T2" },
            { name: "Science", id: "G6-SCI-T1" },
            { name: "English", id: "G6-ENG-T1" },
          ],
        },
        {
          title: "Grade 7",
          subjects: [
            { name: "Mathematics", id: "G7-MATH-T1" },
            { name: "Science", id: "G7-SCI-T1" },
            { name: "English", id: "G7-ENG-T1" },
          ],
        },
        {
          title: "Grade 8",
          subjects: [
            { name: "Mathematics", id: "G8-MATH-T1" },
            { name: "Science", id: "G8-SCI-T1" },
            { name: "English", id: "G8-ENG-T1" },
          ],
        },
        {
          title: "Grade 9",
          subjects: [
            { name: "Mathematics", id: "G9-MATH-T1" },
            { name: "Science", id: "G9-SCI-T1" },
            { name: "English", id: "G9-ENG-T1" },
          ],
        },
      ],
    },
    {
      title: "G.C.E O/L",
      gridCols: "grid-cols-1 md:grid-cols-2",
      items: [
        {
          title: "Grade 10",
          subjects: [
            { name: "Mathematics", id: "G10-MATH-T1" },
            { name: "Mathematics", id: "G10-MATH-T2" },
            { name: "Science", id: "G10-SCI-T1" },
            { name: "English", id: "G10-ENG-T1" },
          ],
        },
        {
          title: "Grade 11",
          subjects: [
            { name: "Mathematics", id: "G11-MATH-T1" },
            { name: "Mathematics", id: "G11-MATH-T2" },
            { name: "Science", id: "G11-SCI-T1" },
            { name: "English", id: "G11-ENG-T1" },
          ],
        },
      ],
    },
    {
      title: "G.C.E A/L",
      gridCols: "grid-cols-1 md:grid-cols-2",
      items: [
        {
          title: "Grade 12 - Science Stream",
          subjects: [
            { name: "Combined Mathematics", id: "G12-CM-T1" },
            { name: "Combined Mathematics", id: "G12-CM-T2" },
            { name: "Physics", id: "G12-PHY-T1" },
            { name: "Chemistry", id: "G12-CHE-T1" },
          ],
        },
        {
          title: "Grade 13 - Science Stream",
          subjects: [
            { name: "Combined Mathematics", id: "G13-CM-T1" },
            { name: "Physics", id: "G13-PHY-T1" },
            { name: "Chemistry", id: "G13-CHE-T1" },
          ],
        },
        {
          title: "Grade 12 - Commerce Stream",
          subjects: [
            { name: "Accounting", id: "G12-ACC-T1" },
            { name: "Business Studies", id: "G12-BS-T1" },
            { name: "Economics", id: "G12-ECO-T1" },
          ],
        },
        {
          title: "Grade 13 - Commerce Stream",
          subjects: [
            { name: "Accounting", id: "G13-ACC-T1" },
            { name: "Business Studies", id: "G13-BS-T1" },
            { name: "Economics", id: "G13-ECO-T1" },
          ],
        },
        {
          title: "Grade 12 - Arts Stream",
          subjects: [
            { name: "History", id: "G12-HIS-T1" },
            { name: "Political Science", id: "G12-PS-T1" },
            { name: "Geography", id: "G12-GEO-T1" },
          ],
        },
        {
          title: "Grade 13 - Arts Stream",
          subjects: [
            { name: "History", id: "G13-HIS-T1" },
            { name: "Political Science", id: "G13-PS-T1" },
            { name: "Geography", id: "G13-GEO-T1" },
          ],
        },
      ],
    },
  ];

  const handleSave = async () => {
    setSaving(true);
    try {
      // Classes to enroll (newly checked — not in original)
      const toEnroll = selectedClasses.filter(
        (cls) => !originalClasses.includes(cls),
      );

      // Classes to unenroll (was in original but now unchecked)
      const toUnenroll = originalClasses.filter(
        (cls) => !selectedClasses.includes(cls),
      );

      // Enroll new classes
      for (const class_id of toEnroll) {
        await api.post(
          "/students/enroll",
          { student_id: id, class_id }
        );
      }

      // Unenroll removed classes
      for (const class_id of toUnenroll) {
        await api.delete("/students/unenroll", {
          data: { student_id: id, class_id },
        });
      }

      toast.success("Class assignments saved successfully");
      navigate(-1);
    } catch (error) {
      console.error("Failed to save assignments:", error);
      toast.error(
        `Failed to save — ${error?.response?.data?.message || error.message}`,
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 fade-in w-full pb-10">
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-xl bg-white border-2 border-gray-100 text-gray-400 hover:text-[#3b82f6] hover:border-[#3b82f6]/30 hover:bg-[#3b82f6]/5 transition-all group"
          >
            <ArrowLeft size={20} strokeWidth={2.5} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-[28px] font-[1000] text-gray-900 leading-tight tracking-tight">
              Assign New Class
            </h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="bg-blue-600/10 text-blue-600 px-3 py-1 rounded-full text-[12px] font-[900] uppercase tracking-wider">
                Student
              </span>
              <span className="text-gray-400 font-bold text-[12px] uppercase tracking-widest">
                {id}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[32px] p-10 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
        <div className="space-y-16">
          {categories.map((category, catIdx) => (
            <div key={catIdx} className="space-y-8">
              {category.title && (
                <h2 className="text-[13px] font-[900] text-gray-900 uppercase tracking-widest">
                  {category.title}
                </h2>
              )}

              <div className={`grid ${category.gridCols} gap-x-12 gap-y-10`}>
                {category.items.map((grade, gradeIdx) => (
                  <div key={gradeIdx} className="space-y-5">
                    <h3 className="text-[14px] font-[900] text-gray-900">
                      {grade.title}
                    </h3>

                    <div className="space-y-3">
                      {grade.subjects.map((subject, subIdx) => {
                        const isSelected = selectedClasses.includes(subject.id);

                        return (
                          <div
                            key={subIdx}
                            onClick={() => handleToggleClass(subject.id)}
                            className="flex items-center gap-2.5 group cursor-pointer select-none"
                          >
                            <div
                              className={`w-4 h-4 rounded-sm transition-all flex items-center justify-center ${
                                isSelected
                                  ? "bg-blue-600 shadow-sm"
                                  : "bg-[#d1d5db] group-hover:bg-blue-200"
                              }`}
                            >
                              {isSelected && (
                                <Check
                                  size={10}
                                  className="text-white"
                                  strokeWidth={5}
                                />
                              )}
                            </div>

                            <span
                              className={`text-[12px] font-[700] transition-colors ${
                                isSelected
                                  ? "text-blue-700"
                                  : "text-gray-600 group-hover:text-gray-900"
                              }`}
                            >
                              {subject.name}
                              <span className="text-gray-400 ml-1 text-[10px]">
                                ({subject.id})
                              </span>
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-12 py-4 rounded-2xl font-[900] text-[16px] shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center gap-2"
          >
            {saving ? "Saving..." : "Save Assignments"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignClass;
// connect but not working 