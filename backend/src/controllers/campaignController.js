import pool from '../db/pool.js';
import { v4 as uuidv4 } from 'uuid';

// Client name mapping
const clientMap = {
  1: 'Lumiere Skincare',
  2: 'Fashion Forward',
  3: 'InnovateTech',
  4: 'Retail Plus'
};

// Helper to enrich campaigns with client name
const enrichCampaigns = (campaigns) => {
  return campaigns.map(campaign => ({
    ...campaign,
    client: clientMap[campaign.client_id] || 'Unknown Client'
  }));
};

export const getCampaigns = async (req, res, next) => {
  try {
    const { page, limit, offset } = req.pagination;
    const { client_id, status, sort = 'created_at', order = 'DESC', start_date, end_date } = req.query;

    let query = 'SELECT * FROM campaigns WHERE deleted_at IS NULL';
    const params = [];
    let paramCount = 1;

    if (client_id) {
      query += ` AND client_id = $${paramCount}`;
      params.push(client_id);
      paramCount++;
    }

    if (status) {
      query += ` AND status = $${paramCount}`;
      params.push(status);
      paramCount++;
    }

    // Date range filtering
    if (start_date) {
      query += ` AND DATE(created_at) >= $${paramCount}`;
      params.push(start_date);
      paramCount++;
    }

    if (end_date) {
      query += ` AND DATE(created_at) <= $${paramCount}`;
      params.push(end_date);
      paramCount++;
    }

    const validSortFields = ['name', 'created_at', 'status', 'budget', 'spend'];
    const sortField = validSortFields.includes(sort) ? sort : 'created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    query += ` ORDER BY ${sortField} ${sortOrder} LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    params.push(limit, offset);

    const countQuery = `
      SELECT COUNT(*) as total FROM campaigns WHERE deleted_at IS NULL
      ${client_id ? `AND client_id = ${client_id}` : ''}
      ${status ? `AND status = '${status}'` : ''}
    `;

    const [campaignsResult, countResult] = await Promise.all([
      pool.query(query, params),
      pool.query(countQuery)
    ]);

    const campaigns = enrichCampaigns(campaignsResult.rows);
    const total = parseInt(countResult.rows[0].total);
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      message: 'Campaigns retrieved successfully',
      data: {
        campaigns,
        pagination: {
          page,
          limit,
          total,
          totalPages
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getCampaignById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM campaigns WHERE id = $1 AND deleted_at IS NULL',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Campaign not found',
        error: 'CAMPAIGN_NOT_FOUND'
      });
    }

    const campaign = enrichCampaigns([result.rows[0]])[0];

    res.json({
      success: true,
      message: 'Campaign retrieved successfully',
      data: {
        campaign
      }
    });
  } catch (error) {
    next(error);
  }
};

export const createCampaign = async (req, res, next) => {
  try {
    const { name, client_id, objective, budget, status = 'active' } = req.body;

    const id = uuidv4();
    const now = new Date();

    const result = await pool.query(
      `INSERT INTO campaigns (id, name, client_id, objective, budget, status, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [id, name, client_id, objective, budget || 0, status, now, now]
    );

    const campaign = enrichCampaigns([result.rows[0]])[0];

    res.status(201).json({
      success: true,
      message: 'Campaign created successfully',
      data: {
        campaign
      }
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Campaign with this name already exists',
        error: 'DUPLICATE_CAMPAIGN'
      });
    }
    next(error);
  }
};

export const updateCampaign = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, objective, budget, status } = req.body;

    // Check if campaign exists
    const checkResult = await pool.query(
      'SELECT * FROM campaigns WHERE id = $1 AND deleted_at IS NULL',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Campaign not found',
        error: 'CAMPAIGN_NOT_FOUND'
      });
    }

    const campaign = checkResult.rows[0];
    const updatedAt = new Date();

    const updatedName = name !== undefined ? name : campaign.name;
    const updatedObjective = objective !== undefined ? objective : campaign.objective;
    const updatedBudget = budget !== undefined ? budget : campaign.budget;
    const updatedStatus = status !== undefined ? status : campaign.status;

    const result = await pool.query(
      `UPDATE campaigns
       SET name = $1, objective = $2, budget = $3, status = $4, updated_at = $5
       WHERE id = $6 AND deleted_at IS NULL
       RETURNING *`,
      [updatedName, updatedObjective, updatedBudget, updatedStatus, updatedAt, id]
    );

    const updatedCampaign = enrichCampaigns([result.rows[0]])[0];

    res.json({
      success: true,
      message: 'Campaign updated successfully',
      data: {
        campaign: updatedCampaign
      }
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCampaign = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if campaign exists
    const checkResult = await pool.query(
      'SELECT * FROM campaigns WHERE id = $1 AND deleted_at IS NULL',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Campaign not found',
        error: 'CAMPAIGN_NOT_FOUND'
      });
    }

    const deletedAt = new Date();

    const result = await pool.query(
      `UPDATE campaigns
       SET deleted_at = $1
       WHERE id = $2
       RETURNING *`,
      [deletedAt, id]
    );

    const campaign = enrichCampaigns([result.rows[0]])[0];

    res.json({
      success: true,
      message: 'Campaign deleted successfully',
      data: {
        campaign
      }
    });
  } catch (error) {
    next(error);
  }
};
