-- Add missing columns to campaigns table for proper KPI tracking
ALTER TABLE campaigns
ADD COLUMN IF NOT EXISTS impressions BIGINT DEFAULT 0,
ADD COLUMN IF NOT EXISTS clicks BIGINT DEFAULT 0,
ADD COLUMN IF NOT EXISTS conversions INTEGER DEFAULT 0;

-- Update sample campaigns with realistic impression/click/conversion data
UPDATE campaigns SET
  impressions = 2400000,
  clicks = 48000,
  conversions = 1200
WHERE name = 'Summer Sale Campaign 2024';

UPDATE campaigns SET
  impressions = 5100000,
  clicks = 102000,
  conversions = 3400
WHERE name = 'Product Launch - Q2';

UPDATE campaigns SET
  impressions = 3800000,
  clicks = 76000,
  conversions = 2800
WHERE name = 'Holiday Season Push';

UPDATE campaigns SET
  impressions = 1500000,
  clicks = 30000,
  conversions = 450
WHERE name = 'Black Friday Blitz';

UPDATE campaigns SET
  impressions = 2100000,
  clicks = 42000,
  conversions = 1050
WHERE name = 'Spring Collection';

UPDATE campaigns SET
  impressions = 1900000,
  clicks = 38000,
  conversions = 760
WHERE name = 'New Year Promo';

UPDATE campaigns SET
  impressions = 1600000,
  clicks = 32000,
  conversions = 640
WHERE name = 'Valentine Campaign';

UPDATE campaigns SET
  impressions = 2200000,
  clicks = 44000,
  conversions = 1100
WHERE name = 'Back to School';
