import { Request, Response, NextFunction } from 'express';
import pool from '../config/db';
import AppError from '../utils/AppError';
import { generateBatch } from '../services/codegen.service';
import { generateStudentQRCode } from '../services/qrcode.service';

export const createStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { institute_id, name, date_of_birth, grade, parent_name, parent_contact, parent_email, address } = req.body;
  const created_by = (req as any).user.id; // ADDED: get admin user id

  try {
    if (!institute_id || !name) {
      throw new AppError('institute_id and name are required', 400);
    }

    const institute = await pool.query('SELECT id FROM institutes WHERE id = $1', [institute_id]);
    if (institute.rows.length === 0) {
      throw new AppError('Institute not found', 404);
    }

    // ADDED: Auto generate ONE unique ST code
    let code = '';
    let isUnique = false;

    while (!isUnique) {
      const generated = generateBatch('student', 1);
      const candidate = generated[0];

      // Check code doesn't already exist
      const existing = await pool.query(
        'SELECT code FROM registration_codes WHERE code = $1',
        [candidate]
      );

      if (existing.rows.length === 0) {
        code = candidate;
        isUnique = true;
      }
    }

    // ADDED: Save ST code to registration_codes table
    await pool.query(
      `INSERT INTO registration_codes
        (code, role, institute_id, created_by)
       VALUES ($1, $2, $3, $4)`,
      [code, 'student', institute_id, created_by]
    );

    // CHANGED: also save registration_code in students table
    const result = await pool.query(
      `INSERT INTO students
        (institute_id, name, date_of_birth, grade, parent_name,
         parent_contact, parent_email, address, registration_code)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [institute_id, name, date_of_birth || null, grade,
       parent_name, parent_contact, parent_email, address, code]
    );

    const newStudent = result.rows[0];

    // ADDED: Generate QR code for the student
    let qrCodeData: string | null = null;
    try {
      console.log("Generating QR code for new student:", newStudent.id);
      qrCodeData = await generateStudentQRCode(newStudent.id);
      console.log("QR code generated successfully, length:", qrCodeData ? qrCodeData.length : 0);
      
      // Update student record with QR code
      await pool.query(
        'UPDATE students SET qr_code_data = $1 WHERE id = $2',
        [qrCodeData, newStudent.id]
      );
      
      console.log("QR code saved to DB for new student");
      // Add QR code to response
      newStudent.qr_code_data = qrCodeData;
    } catch (qrError) {
      console.error('Failed to generate QR code:', qrError);
      // Don't fail the whole request if QR generation fails
    }

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: {
        ...newStudent,
        registration_code: code
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getStudents = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { institute_id } = req.query;

  try {
    let query = `
      SELECT s.*, i.name as institute_name
      FROM students s
      LEFT JOIN institutes i ON s.institute_id = i.id
    `;
    const params: any[] = [];

    if (institute_id) {
      query += ' WHERE s.institute_id = $1';
      params.push(institute_id);
    }

    query += ' ORDER BY s.created_at DESC';

    const result = await pool.query(query, params);

    // Fetch enrolled_classes for each student
    const studentsWithClasses = await Promise.all(
      result.rows.map(async (student) => {
        const classesResult = await pool.query(
          `SELECT c.id, c.name, c.subject, c.fee_amount, c.schedule, e.enrolled_at
           FROM enrollments e
           JOIN classes c ON e.class_id = c.id
           WHERE e.student_id = $1`,
          [student.id]
        );
        return {
          ...student,
          enrolled_classes: classesResult.rows
        };
      })
    );

    res.json({ success: true, count: studentsWithClasses.length, data: studentsWithClasses });
  } catch (error) {
    next(error);
  }
};

export const getStudentById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;

  try {
    const studentResult = await pool.query(
      `SELECT s.*, 
              i.name as institute_name,
              rc.status as code_status
       FROM students s
       LEFT JOIN institutes i ON s.institute_id = i.id
       LEFT JOIN registration_codes rc ON rc.code = s.registration_code
       WHERE s.id = $1`,
      [id]
    );

    if (studentResult.rows.length === 0) {
      throw new AppError('Student not found', 404);
    }

    let student = studentResult.rows[0];

    const classesResult = await pool.query(
      `SELECT c.id, c.name, c.subject, c.fee_amount, c.schedule, e.enrolled_at
       FROM enrollments e
       JOIN classes c ON e.class_id = c.id
       WHERE e.student_id = $1`,
      [id]
    );

    res.json({
      success: true,
      data: {
        ...student,
        enrolled_classes: classesResult.rows
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;
  const { name, date_of_birth, grade, parent_name, parent_contact, parent_email, address, class_id } = req.body;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const result = await client.query(
      `UPDATE students
       SET name           = COALESCE($1, name),
           date_of_birth  = COALESCE($2, date_of_birth),
           grade          = COALESCE($3, grade),
           parent_name    = COALESCE($4, parent_name),
           parent_contact = COALESCE($5, parent_contact),
           parent_email   = COALESCE($6, parent_email),
           address        = COALESCE($7, address)
       WHERE id = $8
       RETURNING *`,
      [name, date_of_birth, grade, parent_name, parent_contact, parent_email, address, id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Student not found', 404);
    }

    if (class_id !== undefined) {
      await client.query('DELETE FROM enrollments WHERE student_id = $1', [id]);

      if (class_id) {
        const classCheck = await client.query('SELECT id FROM classes WHERE id = $1', [class_id]);
        if (classCheck.rows.length === 0) {
          throw new AppError('Class not found', 404);
        }
        await client.query(
          `INSERT INTO enrollments (student_id, class_id)
           VALUES ($1, $2)
           ON CONFLICT (student_id, class_id) DO NOTHING`,
          [id, class_id]
        );
      }
    }

    const classesResult = await client.query(
      `SELECT c.id, c.name, c.subject, c.fee_amount, c.schedule, e.enrolled_at
       FROM enrollments e
       JOIN classes c ON e.class_id = c.id
       WHERE e.student_id = $1`,
      [id]
    );

    await client.query('COMMIT');

    res.json({
      success: true,
      message: 'Student updated successfully',
      data: {
        ...result.rows[0],
        enrolled_classes: classesResult.rows
      }
    });
  } catch (error) {
    await client.query('ROLLBACK');
    next(error);
  } finally {
    client.release();
  }
};

export const deleteStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'DELETE FROM students WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Student not found', 404);
    }

    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const enrollStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { student_id, class_id } = req.body;

  try {
    if (!student_id || !class_id) {
      throw new AppError('student_id and class_id are required', 400);
    }

    const student = await pool.query('SELECT id FROM students WHERE id = $1', [student_id]);
    if (student.rows.length === 0) {
      throw new AppError('Student not found', 404);
    }

    const classCheck = await pool.query('SELECT id FROM classes WHERE id = $1', [class_id]);
    if (classCheck.rows.length === 0) {
      throw new AppError('Class not found', 404);
    }

    const result = await pool.query(
      'INSERT INTO enrollments (student_id, class_id) VALUES ($1, $2) RETURNING *',
      [student_id, class_id]
    );

    res.status(201).json({
      success: true,
      message: 'Student enrolled successfully',
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};

export const unenrollStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { student_id, class_id } = req.body;

  try {
    const result = await pool.query(
      'DELETE FROM enrollments WHERE student_id = $1 AND class_id = $2 RETURNING id',
      [student_id, class_id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Enrollment not found', 404);
    }

    res.json({ success: true, message: 'Student unenrolled successfully' });
  } catch (error) {
    next(error);
  }
};