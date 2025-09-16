import { logger } from "../utils/logger.js";
import ApiError from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Bookmark } from "../models/Bookmark.js";



export const bookmarkOpportunity = asyncHandler(async (req, res) => {
    const { opportunityId } = req.params;
    if (!opportunityId) {
        logger.error('No opportinity id provided from url params');
        throw new ApiError(400, 'No opportunity ID provided', 'NO_OPPORTUNITY_ID');
    }

    const userId = req.user.userId;
    if (!userId) {
        logger.error('No user id found in request that means user is not logged in');
        throw new ApiError(401, 'User is not logged in', 'NO_USER_ID');
    }

    const existingBookmark = await Bookmark.findOne({ userId, opportunityId });
    if (existingBookmark) {
        logger.error('User alredy bookmarked this opportunity');
        throw new ApiError(400, 'You already bookmarked this opportunity', 'ALREADY_BOOKMARKED');
    }

    await Bookmark.create({
        userId,
        opportunityId
    });
    logger.info(`User ${userId} bookmarked opportunity ${opportunityId}`);
    res.status(201).json({
        message: 'Opportunity bookmarked successfully',
        status: 'success'
    });
});

export const removebookmark = asyncHandler(async (req, res) => {
    const { opportunityId } = req.params
    if (!opportunityId) {
        logger.error('No opportinity id provided from url params');
        throw new ApiError(400, 'No opportunity ID provided', 'NO_OPPORTUNITY_ID');
    }
    const userId = req.user.userId;
    if (!userId) {
        logger.error('No user id found in request that means user is not logged in');
        throw new ApiError(401, 'User is not logged in', 'NO_USER_ID');
    }
    
    const existingBookmark = await Bookmark.findOne({ opportunityId, userId});
     if (!existingBookmark) {
        logger.error('No bookmarked record for this opportunity');
        throw new ApiError(400, 'No bookmarked record for this opportunity', 'NO_BOOKMARKED_RECORD');
    }

    await Bookmark.deleteOne({ opportunityId, userId});

    res.status(200).json({
        message: 'Bookmark remove successfully',
        status: 'success'
    });
});

export const getBookmarks = asyncHandler(async (req, res) => {
  const userId = req.user?.userId;
  if (!userId) {
    throw new ApiError(401, 'User not logged in', 'NO_USER_ID');
  }

  let bookmarks;
  try {
    bookmarks = await Bookmark.find({ userId }).populate('opportunityId');
  } catch (err) {
    console.error("Bookmark query failed:", err);
    throw new ApiError(500, 'Database error', 'DB_ERROR');
  }

  // ✅ Filter out null/undefined opportunityIds to avoid frontend crashes
  const opportunities = bookmarks
    .map(b => b.opportunityId)
    .filter(Boolean);

  res.status(200).json({
    data: opportunities,
    status: 'success',
    message: 'Bookmarks fetched successfully'
  });
});

