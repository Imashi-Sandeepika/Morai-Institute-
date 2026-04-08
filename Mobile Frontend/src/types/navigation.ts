export type RootStackParamList = {
    RoleSelection: undefined;
    Login: { role: 'Teacher' | 'Student' | 'Parent' };
    TeacherTabs: undefined;
    StudentTabs: undefined;
    ParentTabs: undefined;
    TeacherStudentDetails: undefined;
    StudentClassDetails: undefined;
    ParentClassDetails: undefined;
    FeesUpload: undefined;
};

export type TeacherTabParamList = {
    Home: undefined;
    Classes: undefined;
    Attendance: undefined;
    Announce: undefined;
};

export type StudentTabParamList = {
    Home: undefined;
    Fees: undefined;
    Attendance: undefined;
    Notification: undefined;
};

export type ParentTabParamList = {
    Home: undefined;
    Fees: undefined;
    Attendance: undefined;
    Notification: undefined;
};
