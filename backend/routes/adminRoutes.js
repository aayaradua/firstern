import express from 'express';

import checkRole from '../middlewares/checkRole.js';
import { postOpportunities, fetchOpportunities } from '../controllers/adminController.js';
import verifyToken from '../middlewares/userAuth.js';

const router = express.Router();

router.post('/post-opportunities', verifyToken, checkRole('admin'), postOpportunities);
router.get('/fetch-opportunities', fetchOpportunities);

export default router;
