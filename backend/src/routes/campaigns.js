import express from 'express';
import {
  getCampaigns,
  getCampaignById,
  createCampaign,
  updateCampaign,
  deleteCampaign
} from '../controllers/campaignController.js';
import { authenticateToken } from '../middleware/auth.js';
import { validateCampaignInput, validateIdParam, validatePaginationQuery } from '../middleware/validation.js';

const router = express.Router();

// Protected routes
router.use(authenticateToken);

// GET /campaigns - List all campaigns with pagination, filtering, and sorting
router.get('/', validatePaginationQuery, getCampaigns);

// POST /campaigns - Create new campaign
router.post('/', validateCampaignInput, createCampaign);

// GET /campaigns/:id - Get single campaign
router.get('/:id', validateIdParam, getCampaignById);

// PUT /campaigns/:id - Update campaign
router.put('/:id', validateIdParam, validateCampaignInput, updateCampaign);

// DELETE /campaigns/:id - Soft delete campaign
router.delete('/:id', validateIdParam, deleteCampaign);

export default router;
