import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Card, Text, Button, TextInput, List, IconButton } from 'react-native-paper';
import {
  getAllNotes,
  createNote,
  deleteNote,
  deleteAllNotes,
  type Note,
} from '@/db/repo/notesRepo';

/**
 * Database Example Component
 * Demonstrates Expo SQLite + Drizzle ORM CRUD operations
 */
export const DatabaseExample: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load notes on mount
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const allNotes = await getAllNotes();
      setNotes(allNotes);
    } catch (error) {
      console.error('Failed to load notes:', error);
      // If table doesn't exist, wait a bit and retry (migrations might still be running)
      if (error instanceof Error && error.message.includes('no such table')) {
        setTimeout(() => {
          loadNotes();
        }, 1000);
      }
    }
  };

  const handleCreateNote = async () => {
    if (!title.trim() || !content.trim()) {
      return;
    }

    setIsLoading(true);
    try {
      await createNote({ title: title.trim(), content: content.trim() });
      setTitle('');
      setContent('');
      await loadNotes();
    } catch (error) {
      console.error('Failed to create note:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteNote = async (id: number) => {
    try {
      await deleteNote(id);
      await loadNotes();
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  };

  const handleDeleteAll = async () => {
    try {
      await deleteAllNotes();
      await loadNotes();
    } catch (error) {
      console.error('Failed to delete all notes:', error);
    }
  };

  const renderNote = ({ item }: { item: Note }) => (
    <List.Item
      title={item.title}
      description={item.content}
      left={(props) => <List.Icon {...props} icon="note" />}
      right={(props) => (
        <IconButton
          {...props}
          icon="delete"
          onPress={() => handleDeleteNote(item.id)}
        />
      )}
      style={styles.listItem}
    />
  );

  return (
    <View>
      <Card style={styles.card}>
        <Card.Title title="SQLite + Drizzle ORM" subtitle="Create a new note" />
        <Card.Content>
          <TextInput
            label="Title"
            value={title}
            onChangeText={setTitle}
            mode="outlined"
            style={styles.input}
          />
          <TextInput
            label="Content"
            value={content}
            onChangeText={setContent}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.input}
          />
        </Card.Content>
        <Card.Actions>
          <Button
            mode="contained"
            onPress={handleCreateNote}
            loading={isLoading}
            disabled={isLoading || !title.trim() || !content.trim()}
          >
            Add Note
          </Button>
          <Button mode="outlined" onPress={loadNotes}>
            Refresh
          </Button>
        </Card.Actions>
      </Card>

      <Card style={styles.card}>
        <Card.Title
          title="Notes List"
          subtitle={`${notes.length} note${notes.length !== 1 ? 's' : ''}`}
          right={(props) =>
            notes.length > 0 ? (
              <IconButton {...props} icon="delete-sweep" onPress={handleDeleteAll} />
            ) : null
          }
        />
        <Card.Content>
          {notes.length === 0 ? (
            <View style={styles.emptyState}>
              <Text variant="bodyLarge" style={styles.emptyText}>
                No notes yet
              </Text>
              <Text variant="bodySmall" style={styles.emptySubtext}>
                Create your first note above
              </Text>
            </View>
          ) : (
            <FlatList
              data={notes}
              renderItem={renderNote}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
            />
          )}
        </Card.Content>
      </Card>

      <Card style={styles.infoCard}>
        <Card.Content>
          <Text variant="bodySmall">
            💡 Notes are stored locally in SQLite with Drizzle ORM. Data persists even after
            restarting the app.
          </Text>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
  },
  listItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#E7E0EC',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    opacity: 0.6,
    marginBottom: 4,
  },
  emptySubtext: {
    opacity: 0.4,
  },
  infoCard: {
    backgroundColor: '#E8DEF8',
  },
});
