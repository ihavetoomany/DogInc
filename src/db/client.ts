import * as SQLite from 'expo-sqlite';

/**
 * SQLite Database Client
 * Opens a connection to the local SQLite database.
 */

const DB_NAME = 'app.db';

let dbInstance: SQLite.SQLiteDatabase | null = null;

/**
 * Get or create the database instance
 */
export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (dbInstance) {
    return dbInstance;
  }

  try {
    dbInstance = await SQLite.openDatabaseAsync(DB_NAME);
    console.log('✅ Database opened successfully');
    return dbInstance;
  } catch (error) {
    console.error('❌ Failed to open database:', error);
    throw error;
  }
};

/**
 * Close the database connection
 * (Usually not needed in Expo, but provided for completeness)
 */
export const closeDatabase = async () => {
  if (dbInstance) {
    await dbInstance.closeAsync();
    dbInstance = null;
    console.log('Database connection closed');
  }
};

/**
 * Execute raw SQL (for migrations or custom queries)
 */
export const executeSql = async (sql: string, params?: any[]) => {
  const db = await getDatabase();
  return db.runAsync(sql, params || []);
};
