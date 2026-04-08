export const generateClasses = () => {
  const categories = [
    {
      items: [
        { title: "Grade 6", subjects: ["Mathematics", "Science", "English"] },
        { title: "Grade 7", subjects: ["Mathematics", "Science", "English"] },
        { title: "Grade 8", subjects: ["Mathematics", "Science", "English"] },
        { title: "Grade 9", subjects: ["Mathematics", "Science", "English"] },
      ],
    },
    {
      items: [
        { title: "Grade 10", subjects: ["Mathematics", "Science", "English"] },
        { title: "Grade 11", subjects: ["Mathematics", "Science", "English"] },
      ],
    },
    {
      items: [
        {
          title: "Grade 12 - Science Stream",
          subjects: ["Combined Mathematics", "Physics", "Chemistry"],
        },
        {
          title: "Grade 13 - Science Stream",
          subjects: ["Combined Mathematics", "Physics", "Chemistry"],
        },
        {
          title: "Grade 12 - Commerce Stream",
          subjects: ["Accounting", "Business Studies", "Economics"],
        },
        {
          title: "Grade 13 - Commerce Stream",
          subjects: ["Accounting", "Business Studies", "Economics"],
        },
        {
          title: "Grade 12 - Arts Stream",
          subjects: ["History", "Political Science", "Geography"],
        },
        {
          title: "Grade 13 - Arts Stream",
          subjects: ["History", "Political Science", "Geography"],
        },
      ],
    },
  ];

  let id = 1;
  const classes = [];

  categories.forEach(category => {
    category.items.forEach(grade => {
      grade.subjects.forEach(subject => {
        classes.push({
          _id: id.toString(),
          name: `${grade.title} - ${subject}`, // ✅ IMPORTANT FORMAT
        });
        id++;
      });
    });
  });

  return classes;
};