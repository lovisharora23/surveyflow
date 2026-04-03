import { Router } from 'express';
import { createSurvey, listSurveys, getSurvey, deleteSurvey } from '../controllers/surveyController';

const router = Router();

router.post('/', createSurvey);
router.get('/', listSurveys);
router.get('/:id', getSurvey);
router.delete('/:id', deleteSurvey);

export default router;
