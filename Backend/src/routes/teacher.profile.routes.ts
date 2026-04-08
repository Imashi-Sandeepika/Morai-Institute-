import { Router } from 'express';
import {
  createTeacherProfile,
  getTeacherProfiles,
  getTeacherProfileById,
  updateTeacherProfile,
  deleteTeacherProfile
} from '../controllers/teacher.profile.controller';
import { protect, restrictTo } from '../middleware/auth.middleware';

const router = Router();

router.use(protect);
router.use(restrictTo('admin'));

router.post('/profile', createTeacherProfile);
router.get('/profile', getTeacherProfiles);
router.get('/profile/:id', getTeacherProfileById);
router.put('/profile/:id', updateTeacherProfile);
router.delete('/profile/:id', deleteTeacherProfile);

export default router;
