import express from 'express';
import  verifyToken from '../middlewares/userAuth.js';
import { bookmarkOpportunity, removebookmark, getBookmarks } from '../controllers/bookmarkController.js';

const router = express.Router();

router.post('/add-bookmark/:opportunityId', verifyToken, bookmarkOpportunity);
router.delete('/remove-bookmark/:opportunityId', verifyToken, removebookmark);
router.get('/fetch-bookmarks', verifyToken, getBookmarks);

export default router;