import { Request, Response, NextFunction } from 'express';
import { param, validationResult } from 'express-validator';

export const validateIdParam = [
  param('id').exists().withMessage('id param is required').matches(/^\d+$/).withMessage('id must be numeric'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export default validateIdParam;
