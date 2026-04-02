export const validateCampaignInput = (req, res, next) => {
  const { name, client_id, objective, budget, status } = req.body;

  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Campaign name is required and must be a non-empty string');
  }

  if (!client_id || !Number.isInteger(client_id) || client_id <= 0) {
    errors.push('Valid client_id is required');
  }

  if (!objective || typeof objective !== 'string' || !['awareness', 'consideration', 'conversion'].includes(objective)) {
    errors.push('Objective must be one of: awareness, consideration, conversion');
  }

  if (budget !== undefined && (typeof budget !== 'number' || budget < 0)) {
    errors.push('Budget must be a non-negative number');
  }

  if (status && !['active', 'paused', 'completed', 'archived'].includes(status)) {
    errors.push('Status must be one of: active, paused, completed, archived');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      error: 'VALIDATION_ERROR',
      details: errors
    });
  }

  next();
};

export const validateIdParam = (req, res, next) => {
  const { id } = req.params;

  if (!id || !Number.isInteger(parseInt(id)) || parseInt(id) <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid campaign ID',
      error: 'INVALID_ID'
    });
  }

  next();
};

export const validatePaginationQuery = (req, res, next) => {
  let { page, limit } = req.query;

  page = parseInt(page) || 1;
  limit = parseInt(limit) || 10;

  if (page < 1) page = 1;
  if (limit < 1) limit = 10;
  if (limit > 100) limit = 100;

  req.pagination = { page, limit, offset: (page - 1) * limit };
  next();
};
