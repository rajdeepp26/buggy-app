import { Router, Request, Response, NextFunction } from 'express';
import { getOrderAverage } from '../services/orders.service';
import validateIdParam from '../middleware/validateIdParam';

const router = Router();

router.get('/:id/average', validateIdParam, (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const avg = getOrderAverage(id);
    res.json({ orderId: id, average: avg });
  } catch (err) {
    next(err);
  }
});

export default router;
