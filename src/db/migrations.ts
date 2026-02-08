import { drizzle } from 'drizzle-orm/expo-sqlite';
import { getDatabase } from './client';
import * as schema from './schema';

/**
 * Migration Runner for Expo + Drizzle
 *
 * Expo managed workflow approach:
 * 1. We manually create tables on first app launch
 * 2. For production, use versioning + ALTER TABLE statements
 * 3. Drizzle Kit can generate SQL, but you apply it manually in Expo
 */

export const runMigrations = async () => {
  try {
    console.log('🔄 Running database migrations...');

    const sqliteDb = await getDatabase();
    const db = drizzle(sqliteDb, { schema });

    // Check if notes table exists
    const tableCheckResult = await sqliteDb.getFirstAsync<{ count: number }>(
      `SELECT count(*) as count FROM sqlite_master WHERE type='table' AND name='notes'`
    );

    if (tableCheckResult?.count === 0) {
      console.log('📝 Creating notes table...');

      // Create notes table
      await sqliteDb.execAsync(`
        CREATE TABLE IF NOT EXISTS notes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          content TEXT NOT NULL,
          created_at INTEGER NOT NULL DEFAULT (unixepoch()),
          updated_at INTEGER NOT NULL DEFAULT (unixepoch())
        );
      `);

      // Create indexes (optional, for better query performance)
      await sqliteDb.execAsync(`
        CREATE INDEX IF NOT EXISTS idx_notes_created_at ON notes(created_at);
      `);

      console.log('✅ Notes table created successfully');
    } else {
      console.log('✅ Notes table already exists');
    }

    // Add more migration checks here for new tables
    // Version tracking approach:
    // 1. Create a 'migrations' table with version number
    // 2. Check current version
    // 3. Run ALTER TABLE statements for new versions
    // Example:
    // const currentVersion = await getCurrentSchemaVersion(db);
    // if (currentVersion < 2) {
    //   await sqliteDb.execAsync(`ALTER TABLE notes ADD COLUMN tags TEXT;`);
    //   await updateSchemaVersion(db, 2);
    // }

    console.log('✅ All migrations completed');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  }
};

/**
 * Example: Schema versioning helpers
 * Uncomment and customize for production apps
 */

// const SCHEMA_VERSION_TABLE = `
//   CREATE TABLE IF NOT EXISTS schema_version (
//     id INTEGER PRIMARY KEY CHECK (id = 1),
//     version INTEGER NOT NULL
//   );
// `;

// const getCurrentSchemaVersion = async (db: any): Promise<number> => {
//   await db.run(sql.raw(SCHEMA_VERSION_TABLE));
//   const result = await db.get(sql`SELECT version FROM schema_version WHERE id = 1`);
//   return result?.version || 0;
// };

// const updateSchemaVersion = async (db: any, version: number) => {
//   await db.run(sql`
//     INSERT OR REPLACE INTO schema_version (id, version)
//     VALUES (1, ${version})
//   `);
// };
