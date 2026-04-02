-- Insert sample campaign data
INSERT INTO campaigns (id, name, client_id, objective, budget, spend, status, created_by, updated_by, created_at, updated_at, deleted_at)
VALUES 
  ('550e8400-e29b-41d4-a716-446655440001', 'Summer Sale Campaign 2024', 1, 'awareness', 50000, 25000, 'active', 'admin@example.com', 'admin@example.com', NOW(), NOW(), NULL),
  ('550e8400-e29b-41d4-a716-446655440002', 'Product Launch - Q2', 2, 'consideration', 75000, 45000, 'active', 'admin@example.com', 'admin@example.com', NOW(), NOW(), NULL),
  ('550e8400-e29b-41d4-a716-446655440003', 'Holiday Season Push', 1, 'conversion', 100000, 65000, 'paused', 'admin@example.com', 'admin@example.com', NOW(), NOW(), NULL),
  ('550e8400-e29b-41d4-a716-446655440004', 'Black Friday Blitz', 3, 'conversion', 120000, 85000, 'completed', 'admin@example.com', 'admin@example.com', NOW() - INTERVAL '30 days', NOW() - INTERVAL '5 days', NULL),
  ('550e8400-e29b-41d4-a716-446655440005', 'Spring Collection', 2, 'awareness', 40000, 22000, 'active', 'admin@example.com', 'admin@example.com', NOW(), NOW(), NULL),
  ('550e8400-e29b-41d4-a716-446655440006', 'New Year Promo', 3, 'conversion', 60000, 35000, 'archived', 'admin@example.com', 'admin@example.com', NOW() - INTERVAL '60 days', NOW() - INTERVAL '30 days', NULL),
  ('550e8400-e29b-41d4-a716-446655440007', 'Valentine Campaign', 4, 'awareness', 45000, 28000, 'active', 'admin@example.com', 'admin@example.com', NOW(), NOW(), NULL),
  ('550e8400-e29b-41d4-a716-446655440008', 'Back to School', 1, 'consideration', 55000, 38000, 'active', 'admin@example.com', 'admin@example.com', NOW(), NOW(), NULL);
