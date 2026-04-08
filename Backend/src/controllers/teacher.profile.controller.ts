import { Request, Response, NextFunction } from 'express';
import pool from '../config/db';
import AppError from '../utils/AppError';
import { generateBatch } from '../services/codegen.service'; // ADDED

export const createTeacherProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { name, phone, subject, monthly_salary } = req.body;
  const created_by = (req as any).user.id;

  try {
    if (!name) {
      throw new AppError('Teacher name is required', 400);
    }

    // Get institute
    const instituteRes = await pool.query(
      'SELECT id FROM institutes LIMIT 1'
    );

    if (instituteRes.rows.length === 0) {
      throw new AppError('No institute found', 404);
    }

    const institute_id = instituteRes.rows[0].id;

    // ADDED: Auto generate ONE unique TC code
    let code = '';
    let isUnique = false;

    while (!isUnique) {
      const generated = generateBatch('teacher', 1);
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

    // ADDED: Save code to registration_codes table
    await pool.query(
      `INSERT INTO registration_codes
        (code, role, institute_id, created_by)
       VALUES ($1, $2, $3, $4)`,
      [code, 'teacher', institute_id, created_by]
    );

    // Save teacher profile with the generated code
    const result = await pool.query(
      `INSERT INTO teacher_profiles
        (institute_id, name, phone, subject, monthly_salary, registration_code)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [institute_id, name, phone, subject, monthly_salary || 0, code]
    );

    res.status(201).json({
      success: true,
      message: 'Teacher added successfully',
      data: {
        ...result.rows[0],
        registration_code: code // ADDED: return code in response
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get all teacher profiles
export const getTeacherProfiles = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT tp.*,
              rc.status as code_status,
              rc.used_by as linked_user_id,
              u.name as linked_user_name,
              u.email as linked_user_email
       FROM teacher_profiles tp
       LEFT JOIN registration_codes rc ON rc.code = tp.registration_code
       LEFT JOIN users u ON u.id = rc.used_by
       ORDER BY tp.created_at DESC`
    );
    res.json({ success: true, count: result.rows.length, data: result.rows });
  } catch (error) {
    next(error);
  }
};

// Get single teacher profile
export const getTeacherProfileById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `SELECT tp.*,
              rc.status as code_status
       FROM teacher_profiles tp
       LEFT JOIN registration_codes rc ON rc.code = tp.registration_code
       WHERE tp.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Teacher not found', 404);
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

// Update teacher profile
export const updateTeacherProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;
  const { name, phone, subject, monthly_salary, status } = req.body;

  try {
    const result = await pool.query(
      `UPDATE teacher_profiles
       SET name = COALESCE($1, name),
           phone = COALESCE($2, phone),
           subject = COALESCE($3, subject),
           monthly_salary = COALESCE($4, monthly_salary),
           status = COALESCE($5, status)
       WHERE id = $6
       RETURNING *`,
      [name, phone, subject, monthly_salary, status, id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Teacher not found', 404);
    }

    res.json({
      success: true,
      message: 'Teacher updated successfully',
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};

// Delete teacher profile
export const deleteTeacherProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'DELETE FROM teacher_profiles WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Teacher not found', 404);
    }

    res.json({ success: true, message: 'Teacher deleted successfully' });
  } catch (error) {
    next(error);
  }
};
