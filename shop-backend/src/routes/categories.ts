import { Router, Request, Response } from 'express';
import { Database } from '../utils/database';
import { logger } from '../utils/logger';

const router = Router();
const db = Database.getInstance();

// GET /api/v1/categories - Get all categories
router.get('/', (req: Request, res: Response) => {
  try {
    const categories = db.getCategories();
    res.json(categories);
  } catch (error) {
    logger.apiError('getCategories', error as Error, { ip: req.ip });
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
