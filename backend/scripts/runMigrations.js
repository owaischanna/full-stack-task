import fs from 'fs';
import path from 'path';
import pool from '../src/db/pool.js';

const migrationsDir = './migrations';

const runMigrations = async () => {
  try {
    console.log('🔄 Running database migrations...');

    // Create migrations table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) UNIQUE NOT NULL,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Get list of migration files
    const files = fs
      .readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();

    // Run each migration
    for (const file of files) {
      // Check if migration has already been run
      const checkResult = await pool.query(
        'SELECT * FROM migrations WHERE name = $1',
        [file]
      );

      if (checkResult.rows.length === 0) {
        console.log(`⏳ Executing migration: ${file}`);
        const filePath = path.join(migrationsDir, file);
        const sql = fs.readFileSync(filePath, 'utf8');

        // Execute migration
        await pool.query(sql);

        // Record migration as executed
        await pool.query(
          'INSERT INTO migrations (name) VALUES ($1)',
          [file]
        );

        console.log(`✅ Migration completed: ${file}`);
      } else {
        console.log(`⏭️  Migration already executed: ${file}`);
      }
    }

    console.log('✨ All migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration error:', error);
    process.exit(1);
  }
};

runMigrations();
