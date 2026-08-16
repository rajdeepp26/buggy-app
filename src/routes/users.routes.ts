import { Router, Request, Response, NextFunction } from 'express';
import { getUserProfile } from '../services/users.service';
import validateIdParam from '../middleware/validateIdParam';

const router = Router();

router.get('/:id/profile', validateIdParam, (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const profile = getUserProfile(id);
    res.json(profile);
  } catch (err) {
    next(err);
  }
});

export default router;
