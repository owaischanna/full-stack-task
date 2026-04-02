-- Create campaigns table
CREATE TABLE IF NOT EXISTS campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL UNIQUE,
  client_id INTEGER NOT NULL,
  objective VARCHAR(50) NOT NULL CHECK (objective IN ('awareness', 'consideration', 'conversion')),
  budget DECIMAL(15, 2) DEFAULT 0,
  spend DECIMAL(15, 2) DEFAULT 0,
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'archived')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP,
  created_by VARCHAR(255),
  updated_by VARCHAR(255)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_campaigns_client_id ON campaigns(client_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns(status);
CREATE INDEX IF NOT EXISTS idx_campaigns_created_at ON campaigns(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_campaigns_deleted_at ON campaigns(deleted_at);

-- Add comment to table
COMMENT ON TABLE campaigns IS 'Advertising campaigns managed through the system';
COMMENT ON COLUMN campaigns.objective IS 'Campaign objective: awareness, consideration, or conversion';
COMMENT ON COLUMN campaigns.status IS 'Current status of the campaign';
COMMENT ON COLUMN campaigns.deleted_at IS 'Soft delete timestamp';
