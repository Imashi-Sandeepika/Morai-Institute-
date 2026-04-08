import { Request, Response, NextFunction } from 'express'; 
import pool from '../config/db';
import AppError from '../utils/AppError'; 

// TAB 1: UNPAID FEES REPORT
export const unpaidFeeReport = async (
  req: Request,
  res: Response,
  next: NextFunction 
): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT 
        f.id, 
        s.name, 
        c.id as classId,
        c.name as className, 
        f.month, 
        f.amount,
        COALESCE(s.parent_contact, '') as phone
       FROM fees f
       JOIN students s ON f.student_id = s.id
       JOIN classes c ON f.class_id = c.id
       WHERE f.status != 'paid'
       ORDER BY f.created_at DESC`
    );

    console.log(`Unpaid fees report: Found ${result.rows.length} records`);
    res.json(result.rows);
  } catch (error) {
    next(error); 
  }
};

// TAB 2: MONTHLY INCOME REPORT (Fee Summary)
export const feeCollectionSummary = async (
  req: Request,
  res: Response,
  next: NextFunction 
): Promise<void> => {
  try {
    // Get all unique months from fees table with proper ordering
    const monthsResult = await pool.query(
      `WITH month_data AS (
         SELECT DISTINCT month, EXTRACT(YEAR FROM created_at) as year,
                CASE 
                  WHEN month = 'January' THEN 1
                  WHEN month = 'February' THEN 2
                  WHEN month = 'March' THEN 3
                  WHEN month = 'April' THEN 4
                  WHEN month = 'May' THEN 5
                  WHEN month = 'June' THEN 6
                  WHEN month = 'July' THEN 7
                  WHEN month = 'August' THEN 8
                  WHEN month = 'September' THEN 9
                  WHEN month = 'October' THEN 10
                  WHEN month = 'November' THEN 11
                  WHEN month = 'December' THEN 12
                END as month_order
         FROM fees
       )
       SELECT month, year
       FROM month_data
       ORDER BY year DESC, month_order DESC
       LIMIT 12`
    );

    const incomeData = [];
    let previousMonthTotal = 0;

    for (let i = 0; i < monthsResult.rows.length; i++) {
      const row = monthsResult.rows[i];
      const monthYear = `${row.month} ${row.year}`;

      // Get total paid for this month
      const totalResult = await pool.query(
        `SELECT SUM(amount) as total_collected
         FROM fees
         WHERE month = $1 AND status = 'paid'`,
        [row.month]
      );

      const currentTotal = parseFloat(totalResult.rows[0]?.total_collected) || 0;
      
      // Calculate growth percentage
      let growth = 0;
      let growthColor = 'text-[#10b981]';
      
      if (i === 0) {
        growth = 0;
      } else {
        growth = previousMonthTotal > 0 
          ? ((currentTotal - previousMonthTotal) / previousMonthTotal * 100)
          : 0;
        growthColor = growth >= 0 ? 'text-[#10b981]' : 'text-[#f87171]';
      }

      incomeData.push({
        id: i + 1,
        month: monthYear,
        totalIncome: currentTotal,
        growth: `${growth >= 0 ? '+' : ''}${growth.toFixed(1)} %`,
        growthColor
      });

      previousMonthTotal = currentTotal;
    }

    console.log(`Fee collection summary: ${incomeData.length} months`);
    res.json(incomeData);
  } catch (error) {
    next(error); 
  }
};

// TAB 3: ATTENDANCE REPORT
export const attendanceSummaryReport = async (
  req: Request,
  res: Response,
  next: NextFunction 
): Promise<void> => {
  try {
    // First, get all students with their class enrollment
    const studentsResult = await pool.query(
      `SELECT DISTINCT
        s.id,
        s.name,
        c.id as classId,
        c.name as className
       FROM students s
       JOIN enrollments e ON s.id = e.student_id
       JOIN classes c ON e.class_id = c.id
       ORDER BY s.name ASC`
    );

    console.log(`Found ${studentsResult.rows.length} enrolled students`);
    console.log("Sample student data:", studentsResult.rows.slice(0, 3));

    // For each student, count their attendance
    const attendanceData = await Promise.all(
      studentsResult.rows.map(async (row: any, index: number) => {
        // Count attendance records for this student
        const countResult = await pool.query(
          `SELECT COUNT(*) as attended FROM attendance WHERE student_id = $1`,
          [row.id]
        );

        const days = parseInt(countResult.rows[0]?.attended) || 0;
        const percentage = days > 0 ? (days / 20) * 100 : 0; // Assuming ~20 sessions per month

        let status = 'Good';
        if (percentage < 50) status = 'Poor';
        else if (percentage < 75) status = 'Average';

        return {
          id: index + 1,
          name: row.name,
          classId: row.classId,
          className: row.className,
          days: days,
          percentage: `${percentage.toFixed(1)}%`,
          status
        };
      })
    );

    console.log(`Attendance report: ${attendanceData.length} students`);
    console.log("Sample attendance data:", attendanceData.slice(0, 3));
    res.json(attendanceData);
  } catch (error) {
    console.error("Attendance report error:", error);
    next(error); 
  }
};

// TAB 4: TEACHER SALARY REPORT
export const teacherSalaryReport = async (
  req: Request,
  res: Response,
  next: NextFunction 
): Promise<void> => {
  try {
    // Get all teacher profiles with their assigned classes (one row per teacher)
    const result = await pool.query(
      `SELECT DISTINCT ON (tp.id)
        tp.id,
        tp.name,
        COALESCE(c.name, 'No Class Assigned') as className,
        'February 2026' as month,
        COALESCE(tp.monthly_salary, 0)::int as amount,
        'Unpaid' as status
       FROM teacher_profiles tp
       LEFT JOIN classes c ON c.teacher_id = tp.id
       ORDER BY tp.id, c.id
       LIMIT 10`
    );

    // Add sequential IDs for the response
    const dataWithIds = result.rows.map((row: any, index: number) => ({
      ...row,
      id: index + 1
    }));

    console.log(`Teacher salary report: ${dataWithIds.length} teachers`);
    console.log("Sample teacher data:", dataWithIds.slice(0, 3));
    res.json(dataWithIds);
  } catch (error) {
    console.error("Teacher salary report error:", error);
    next(error); 
  }
};

// Legacy endpoints for compatibility
export const chronicAbsenteeReport = async (
  req: Request,
  res: Response,
  next: NextFunction 
): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT s.id, s.name, c.name as className,
              COUNT(a.id) as attended,
              COUNT(DISTINCT ast.id) as total_sessions,
              ROUND((COUNT(a.id)::decimal / COUNT(DISTINCT ast.id)) * 100, 2) as percentage
       FROM students s
       JOIN enrollments e ON s.id = e.student_id
       JOIN classes c ON e.class_id = c.id
       LEFT JOIN attendance a ON a.student_id = s.id
       LEFT JOIN attendance_sessions ast ON a.session_id = ast.id AND ast.class_id = e.class_id
       GROUP BY s.id, s.name, c.name
       HAVING (COUNT(a.id)::decimal / COUNT(DISTINCT ast.id)) * 100 < 50
       ORDER BY percentage ASC`
    );

    res.json({ success: true, report: 'Chronic Absentee Report', data: result.rows });
  } catch (error) {
    next(error); 
  }
};

export const studentFullReport = async (
  req: Request,
  res: Response,
  next: NextFunction 
): Promise<void> => {
  const { student_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT s.*, 
              ARRAY_AGG(c.name) as classes,
              COUNT(a.id) as attendance_count
       FROM students s
       LEFT JOIN enrollments e ON s.id = e.student_id
       LEFT JOIN classes c ON e.class_id = c.id
       LEFT JOIN attendance a ON s.id = a.student_id
       WHERE s.id = $1
       GROUP BY s.id`,
      [student_id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Student not found', 404);
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error); 
  }
};

export const dashboardSummary = async (
  req: Request,
  res: Response,
  next: NextFunction 
): Promise<void> => {
  try {
    const totalStudents = await pool.query('SELECT COUNT(*) as count FROM students');
    const totalTeachers = await pool.query("SELECT COUNT(*) as count FROM users WHERE role = 'teacher'");
    const totalClasses = await pool.query('SELECT COUNT(*) as count FROM classes');
    const unpaidFees = await pool.query("SELECT COUNT(*) as count FROM fees WHERE status != 'paid'");

    res.json({
      success: true,
      summary: {
        total_students: totalStudents.rows[0].count,
        total_teachers: totalTeachers.rows[0].count,
        total_classes: totalClasses.rows[0].count,
        unpaid_fees: unpaidFees.rows[0].count
      }
    });
  } catch (error) {
    next(error); 
  }
};