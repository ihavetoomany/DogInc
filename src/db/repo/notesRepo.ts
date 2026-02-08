import { drizzle } from 'drizzle-orm/expo-sqlite';
import { eq, desc } from 'drizzle-orm';
import { getDatabase } from '../client';
import { notes, type Note, type NewNote } from '../schema';

/**
 * Notes Repository
 * CRUD operations for the notes table
 */

const getDb = async () => {
  const sqliteDb = await getDatabase();
  return drizzle(sqliteDb, { schema: { notes } });
};

/**
 * Get all notes, sorted by most recent first
 */
export const getAllNotes = async (): Promise<Note[]> => {
  const db = await getDb();
  return db.select().from(notes).orderBy(desc(notes.createdAt));
};

/**
 * Get a single note by ID
 */
export const getNoteById = async (id: number): Promise<Note | undefined> => {
  const db = await getDb();
  const result = await db.select().from(notes).where(eq(notes.id, id)).limit(1);
  return result[0];
};

/**
 * Create a new note
 */
export const createNote = async (data: Omit<NewNote, 'id'>): Promise<Note> => {
  const db = await getDb();
  const result = await db
    .insert(notes)
    .values({
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning();
  return result[0];
};

/**
 * Update an existing note
 */
export const updateNote = async (
  id: number,
  data: Partial<Omit<NewNote, 'id'>>
): Promise<Note | undefined> => {
  const db = await getDb();
  const result = await db
    .update(notes)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(notes.id, id))
    .returning();
  return result[0];
};

/**
 * Delete a note by ID
 */
export const deleteNote = async (id: number): Promise<void> => {
  const db = await getDb();
  await db.delete(notes).where(eq(notes.id, id));
};

/**
 * Delete all notes (for testing/reset)
 */
export const deleteAllNotes = async (): Promise<void> => {
  const db = await getDb();
  await db.delete(notes);
};
