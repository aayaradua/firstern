import express from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import Opportunity from '../models/Opportunity.js';

export const  postOpportunities = asyncHandler(async (req, res) => {
  const { title, company, location, duration, course, deadline, description, url } = req.body;

  if (!title || !company || !location || !duration || !course || !deadline || !url) {
    throw ApiError(400, 'All required fields must be filled', 'FIELDS NOT FILLED')
  }

  const newOpportunity = await Opportunity.create({
    title,
    company,
    location,
    duration,
    course,
    deadline,
    description: description || "",
    url,
  });
    

  res.status(201).json({ 
    message: "Opportunity posted successfully.", 
    opportunity: newOpportunity
 });
});

export const fetchOpportunities = asyncHandler(async(req, res) => {
    const data = await Opportunity.find().sort({deadline: 1});
    res.status(201).json({
        success: true,
        data
    });
});