import fs from 'fs';
import path from 'path';

const createMigration = () => {
  const migrationName = process.argv[2];

  if (!migrationName) {
    console.error('❌ Please provide a migration name');
    console.error('Usage: npm run migrate:create <migration_name>');
    process.exit(1);
  }

  // Get the next migration number
  const migrationsDir = './migrations';
  const files = fs
    .readdirSync(migrationsDir)
    .filter(file => file.endsWith('.sql'))
    .sort();

  let nextNumber = 1;
  if (files.length > 0) {
    const lastFile = files[files.length - 1];
    const lastNumber = parseInt(lastFile.split('_')[0]);
    nextNumber = lastNumber + 1;
  }

  const paddedNumber = String(nextNumber).padStart(3, '0');
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];
  const fileName = `${paddedNumber}_${migrationName}.sql`;
  const filePath = path.join(migrationsDir, fileName);

  const template = `-- Migration: ${migrationName}
-- Created at: ${new Date().toISOString()}

-- TODO: Write your SQL migration here
`;

  fs.writeFileSync(filePath, template);
  console.log(`✅ Migration created: ${fileName}`);
};

createMigration();
