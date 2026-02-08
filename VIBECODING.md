# React Native Starter - Vibecoding Guide

This guide contains conventions and patterns for fast, productive development ("vibecoding") in this starter.

## 🎯 Core Principles

1. **Convention over configuration**: Follow established patterns
2. **Type safety first**: Use TypeScript everywhere
3. **Centralized theming**: One source of truth for design tokens
4. **Modular architecture**: Small, composable pieces
5. **Developer experience**: Fast feedback loops

---

## 📁 File Organization Conventions

### Naming Conventions

- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useAuth.ts`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Types**: PascalCase (e.g., `User.ts`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `API_TIMEOUT`)

### Component Structure

```typescript
// 1. Imports (grouped)
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useAppTheme } from '@/theme/useAppTheme';

// 2. Types/Interfaces
interface MyComponentProps {
  title: string;
  onPress: () => void;
}

// 3. Component
export const MyComponent: React.FC<MyComponentProps> = ({ title, onPress }) => {
  // 3a. Hooks
  const theme = useAppTheme();
  const [state, setState] = React.useState(false);

  // 3b. Effects
  React.useEffect(() => {
    // ...
  }, []);

  // 3c. Event handlers
  const handlePress = () => {
    // ...
    onPress();
  };

  // 3d. Render
  return (
    <View style={styles.container}>
      <Text>{title}</Text>
      <Button onPress={handlePress}>Press me</Button>
    </View>
  );
};

// 4. Styles
const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});
```

---

## 🧭 Routing Patterns (Expo Router)

### Route Organization

```
app/
├── _layout.tsx           # Root layout (providers, navigation)
├── index.tsx            # Entry point
├── (tabs)/              # Tab navigation group
│   ├── _layout.tsx
│   ├── index.tsx
│   └── profile.tsx
├── (auth)/              # Auth flow group (no tabs)
│   ├── _layout.tsx
│   ├── login.tsx
│   └── signup.tsx
├── post/
│   └── [id].tsx         # Dynamic route
└── modal.tsx            # Modal route
```

### Navigation Patterns

```typescript
import { router, useLocalSearchParams } from 'expo-router';

// Navigate to a route
router.push('/profile');

// Navigate with params
router.push(`/post/${postId}`);
router.push({ pathname: '/post/[id]', params: { id: postId } });

// Go back
router.back();

// Replace (no back stack)
router.replace('/login');

// Get params
const { id } = useLocalSearchParams();
```

### Protected Routes

Create `app/(protected)/_layout.tsx`:

```typescript
import { Redirect, Slot } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';

export default function ProtectedLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return <Slot />;
}
```

---

## 🎨 Styling Patterns

### Theme Usage

```typescript
import { useAppTheme } from '@/theme/useAppTheme';

const MyComponent = () => {
  const theme = useAppTheme();

  return (
    <View style={{ backgroundColor: theme.colors.surface }}>
      <Text style={{ color: theme.colors.onSurface }}>
        Hello
      </Text>
    </View>
  );
};
```

### Dynamic Styles with Theme

```typescript
const MyComponent = () => {
  const theme = useAppTheme();
  const styles = createStyles(theme);

  return <View style={styles.container} />;
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing?.md || 16,
    borderRadius: theme.roundness,
  },
  text: {
    color: theme.colors.onSurface,
    ...theme.fonts.bodyMedium,
  },
});
```

### Reusable Style Patterns

Create `src/theme/commonStyles.ts`:

```typescript
import { StyleSheet } from 'react-native';

export const commonStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
```

---

## 🗄️ Database Patterns

### Schema Definition Pattern

```typescript
// src/db/schema.ts
export const tableName = sqliteTable('table_name', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  // ... columns
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
});

export type TableName = typeof tableName.$inferSelect;
export type NewTableName = typeof tableName.$inferInsert;
```

### Repository Pattern

```typescript
// src/db/repo/exampleRepo.ts
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { eq, desc, and } from 'drizzle-orm';
import { getDatabase } from '../client';
import { tableName } from '../schema';

const getDb = async () => {
  const sqliteDb = await getDatabase();
  return drizzle(sqliteDb, { schema: { tableName } });
};

// Get all
export const getAll = async () => {
  const db = await getDb();
  return db.select().from(tableName).orderBy(desc(tableName.createdAt));
};

// Get by ID
export const getById = async (id: number) => {
  const db = await getDb();
  const result = await db.select().from(tableName).where(eq(tableName.id, id));
  return result[0];
};

// Create
export const create = async (data: Omit<NewTableName, 'id'>) => {
  const db = await getDb();
  const result = await db.insert(tableName).values(data).returning();
  return result[0];
};

// Update
export const update = async (id: number, data: Partial<NewTableName>) => {
  const db = await getDb();
  const result = await db
    .update(tableName)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(tableName.id, id))
    .returning();
  return result[0];
};

// Delete
export const deleteById = async (id: number) => {
  const db = await getDb();
  await db.delete(tableName).where(eq(tableName.id, id));
};
```

### Migration Pattern

```typescript
// src/db/migrations.ts
const tableExists = await sqliteDb.getFirstAsync<{ count: number }>(
  `SELECT count(*) as count FROM sqlite_master WHERE type='table' AND name='table_name'`
);

if (tableExists?.count === 0) {
  await sqliteDb.execAsync(`
    CREATE TABLE IF NOT EXISTS table_name (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      -- columns here
      created_at INTEGER NOT NULL DEFAULT (unixepoch()),
      updated_at INTEGER NOT NULL DEFAULT (unixepoch())
    );
    
    CREATE INDEX IF NOT EXISTS idx_table_name_created_at ON table_name(created_at);
  `);
}
```

---

## 📡 API / Query Patterns

### Query Hook Pattern

```typescript
// src/api/queries.ts
export const queryKeys = {
  resource: ['resource'] as const,
  resourceById: (id: string) => ['resource', id] as const,
  resourceFiltered: (filters: Filter) => ['resource', filters] as const,
};

export const useResource = () => {
  return useQuery({
    queryKey: queryKeys.resource,
    queryFn: fetchResource,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};
```

### Mutation Pattern

```typescript
export const useCreateResource = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createResource,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.resource });
    },
    onError: (error) => {
      console.error('Error creating resource:', error);
      // Show error toast/snackbar
    },
  });
};
```

### Optimistic Update Pattern

```typescript
export const useUpdateResource = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateResource,
    onMutate: async (newData) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: queryKeys.resource });

      // Snapshot previous value
      const previousData = queryClient.getQueryData(queryKeys.resource);

      // Optimistically update
      queryClient.setQueryData(queryKeys.resource, (old: any) => ({
        ...old,
        ...newData,
      }));

      return { previousData };
    },
    onError: (err, newData, context) => {
      // Rollback on error
      queryClient.setQueryData(queryKeys.resource, context?.previousData);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.resource });
    },
  });
};
```

---

## 🔄 State Management Patterns

### Zustand Store Pattern

```typescript
interface FeatureState {
  // Data
  items: Item[];
  selectedId: string | null;
  
  // Actions (imperative)
  addItem: (item: Item) => void;
  removeItem: (id: string) => void;
  selectItem: (id: string) => void;
  
  // Actions (async)
  loadItems: () => Promise<void>;
}

export const useFeatureStore = create<FeatureState>()(
  persist(
    (set, get) => ({
      items: [],
      selectedId: null,
      
      addItem: (item) => set((state) => ({ 
        items: [...state.items, item] 
      })),
      
      removeItem: (id) => set((state) => ({
        items: state.items.filter(i => i.id !== id),
        selectedId: state.selectedId === id ? null : state.selectedId,
      })),
      
      selectItem: (id) => set({ selectedId: id }),
      
      loadItems: async () => {
        const items = await fetchItems();
        set({ items });
      },
    }),
    {
      name: 'feature-store',
      storage: createJSONStorage(() => mmkvAdapter),
      partialize: (state) => ({ items: state.items }), // Only persist items
    }
  )
);
```

### Selector Pattern (Performance)

```typescript
// ❌ Bad: Re-renders on ANY store change
const store = useFeatureStore();

// ✅ Good: Only re-renders when items change
const items = useFeatureStore((state) => state.items);
const addItem = useFeatureStore((state) => state.addItem);
```

---

## 🧩 Component Patterns

### Container/Presenter Pattern

```typescript
// Container (logic)
const UserProfileContainer = () => {
  const { data: user, isLoading } = useUser();
  const updateUser = useUpdateUser();

  const handleSave = (data: UserData) => {
    updateUser.mutate(data);
  };

  if (isLoading) return <LoadingSpinner />;

  return <UserProfileView user={user} onSave={handleSave} />;
};

// Presenter (UI)
interface UserProfileViewProps {
  user: User;
  onSave: (data: UserData) => void;
}

const UserProfileView: React.FC<UserProfileViewProps> = ({ user, onSave }) => {
  return (
    <View>
      <Text>{user.name}</Text>
      {/* UI only */}
    </View>
  );
};
```

### List Rendering Pattern

```typescript
import { FlatList } from 'react-native';

const MyList = () => {
  const items = useAppStore((state) => state.items);

  const renderItem = ({ item }: { item: Item }) => (
    <Card key={item.id}>
      <Card.Content>
        <Text>{item.title}</Text>
      </Card.Content>
    </Card>
  );

  return (
    <FlatList
      data={items}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ padding: 16 }}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      ListEmptyComponent={() => (
        <View style={{ padding: 24, alignItems: 'center' }}>
          <Text>No items found</Text>
        </View>
      )}
    />
  );
};
```

---

## 🚨 Error Handling Patterns

### Query Error Handling

```typescript
const { data, error, isError } = useResource();

if (isError) {
  return (
    <Card>
      <Card.Content>
        <Text>Error: {error.message}</Text>
        <Button onPress={() => refetch()}>Retry</Button>
      </Card.Content>
    </Card>
  );
}
```

### Try-Catch Pattern

```typescript
const handleAction = async () => {
  try {
    await someAsyncOperation();
    showSnackbar('Success!');
  } catch (error) {
    console.error('Operation failed:', error);
    showSnackbar(
      error instanceof Error ? error.message : 'Something went wrong'
    );
  }
};
```

---

## 🎯 Quick Reference

### Import Aliases

- `@/theme/*` → `src/theme/*`
- `@/components/*` → `src/components/*`
- `@/db/*` → `src/db/*`
- `@/store/*` → `src/store/*`
- `@/api/*` → `src/api/*`

### Common Commands

```bash
npm start               # Start Expo dev server
npm run ios            # Run on iOS simulator
npm run android        # Run on Android emulator
npm run lint:fix       # Fix linting issues
npm run format         # Format code with Prettier
npm test              # Run tests
```

### Common Snippets

See your editor's snippet configuration or use these as templates for custom snippets.

---

## 🔥 Performance Tips

1. **Memoize expensive computations**: Use `useMemo`
2. **Memoize callbacks**: Use `useCallback` for callbacks passed to children
3. **Optimize FlatList**: Use `getItemLayout`, `removeClippedSubviews`, `maxToRenderPerBatch`
4. **Image optimization**: Use `expo-image` for better caching
5. **Minimize re-renders**: Use Zustand selectors, `React.memo` for pure components
6. **Lazy load routes**: Expo Router handles this automatically
7. **Database indexes**: Add indexes for frequently queried columns

---

## 📚 Learn More

- Ask Cursor to generate new screens/components using these patterns
- Refer to `README.md` for setup and deployment
- Check component examples in `src/components/` for reference implementations
