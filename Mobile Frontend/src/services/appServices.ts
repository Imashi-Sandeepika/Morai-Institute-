import api from './api';

export const teacherService = {
    getTodayClasses: () => api.get('/teacher/classes/today'),
    getSchedule: (view: 'day' | 'week' | 'month') => api.get(`/teacher/schedule?view=${view}`),
    getAttendance: (classId: string, date: string) => api.get(`/teacher/attendance/${classId}?date=${date}`),
    sendAnnouncement: (message: string) => api.post('/teacher/announcements', { message }),
    getStudents: (classId?: string) => api.get('/teacher/students', { params: { classId } }),
};

export const studentService = {
    getHomeData: () => api.get('/student/home'),
    getFees: () => api.get('/student/fees'),
    uploadFeeSlip: (formData: FormData) => api.post('/student/fees/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    getAttendance: (month: string) => api.get(`/student/attendance?month=${month}`),
    getNotifications: () => api.get('/student/notifications'),
    getClassDetails: (classId: string) => api.get(`/student/classes/${classId}`),
};
