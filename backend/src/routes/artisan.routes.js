import { Router } from 'express';
import { listArtisans, getArtisan } from '../controllers/artisanController.js';

const router = Router();

router.get('/', listArtisans);
router.get('/:id', getArtisan);

export default router;
