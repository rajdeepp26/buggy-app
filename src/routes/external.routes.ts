import { Router, Request, Response, NextFunction } from 'express';
import { fetchExternalItems } from '../services/external.service';

const router = Router();

router.get('/items', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const resp = await fetchExternalItems();
    // BUG: assume response.data.items exists and is an array
    const items = (resp?.data?.items || []).map((it: any) => ({ id: it.id, value: it.value }));
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

export default router;
