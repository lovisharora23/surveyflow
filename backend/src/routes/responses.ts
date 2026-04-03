import { Router } from 'express';
import { submitResponse, getAnalytics } from '../controllers/responseController';

const router = Router();

router.post('/:id/responses', submitResponse);
router.get('/:id/analytics', getAnalytics);

export default router;
