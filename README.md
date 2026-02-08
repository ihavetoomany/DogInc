# React Native Starter 🚀

A production-grade React Native / Expo starter optimized for fast "vibecoding" in Cursor.

## Stack

- **Framework**: Expo SDK 52 + React Native 0.76
- **Language**: TypeScript
- **Routing**: Expo Router (file-based)
- **UI Library**: React Native Paper (Material Design 3)
- **State Management**:
  - TanStack Query (server/cache state)
  - Zustand (local/UI state)
  - MMKV (fast persistent storage)
- **Database**: Expo SQLite + Drizzle ORM
- **Code Quality**: ESLint + Prettier
- **Testing**: Jest + React Native Testing Library

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on specific platform
npm run ios
npm run android
npm run web

# Other commands
npm run lint
npm run lint:fix
npm run format
npm run type-check
npm test
```

## Project Structure

```
ReactNativeStarter/
├── app/                          # Expo Router (file-based routing)
│   ├── _layout.tsx              # Root layout with providers
│   ├── index.tsx                # Entry point (redirects to tabs)
│   └── (tabs)/                  # Tab navigator
│       ├── _layout.tsx          # Tab layout
│       ├── index.tsx            # Home screen
│       └── profile.tsx          # Profile screen
├── src/
│   ├── providers/               # Context providers
│   │   └── AppProviders.tsx    # Paper, Query, DB initialization
│   ├── theme/                   # Design system
│   │   ├── tokens.ts           # Design tokens (colors, fonts, spacing)
│   │   ├── paperTheme.ts       # Paper MD3 theme configuration
│   │   └── useAppTheme.ts      # Typed theme hook
│   ├── db/                      # Database layer
│   │   ├── client.ts           # SQLite connection
│   │   ├── schema.ts           # Drizzle schema definitions
│   │   ├── migrations.ts       # Migration runner
│   │   └── repo/               # Data repositories
│   │       └── notesRepo.ts    # Notes CRUD operations
│   ├── store/                   # State management
│   │   ├── storage.ts          # MMKV adapter
│   │   └── useAppStore.ts      # Zustand store with persistence
│   ├── api/                     # API layer
│   │   └── queries.ts          # TanStack Query hooks
│   └── components/              # Reusable components
│       ├── PaperExamples.tsx
│       ├── QueryExample.tsx
│       ├── StoreExample.tsx
│       └── DatabaseExample.tsx
├── assets/                      # Static assets (images, fonts)
├── .env.example                 # Environment variables template
└── package.json
```

---

## 🎨 Theming & Branding

### How to Rebrand the App

All design tokens are centralized in `src/theme/tokens.ts`. Change these values to rebrand:

#### 1. Change Primary Color

```typescript
// src/theme/tokens.ts
export const colors = {
  primary: '#YOUR_BRAND_COLOR',
  primaryLight: '#YOUR_LIGHT_VARIANT',
  primaryDark: '#YOUR_DARK_VARIANT',
  // ...
};
```

#### 2. Change Font Family

```typescript
// src/theme/tokens.ts
export const typography = {
  fontFamily: {
    regular: 'YourFont-Regular',
    medium: 'YourFont-Medium',
    bold: 'YourFont-Bold',
  },
  // ...
};
```

To use custom fonts:
1. Add font files to `assets/fonts/`
2. Load them in `app/_layout.tsx` using `expo-font`
3. Update `typography.fontFamily` in `tokens.ts`

#### 3. Change Corner Radius (Roundness)

```typescript
// src/theme/tokens.ts
export const shape = {
  roundness: 16, // Increase for more rounded corners (default: 12)
  // ...
};
```

The `roundness` value is automatically applied to all Paper components via the theme.

#### 4. Access Theme in Components

```typescript
import { useAppTheme } from '@/theme/useAppTheme';

const MyComponent = () => {
  const theme = useAppTheme();
  
  return (
    <View style={{ backgroundColor: theme.colors.primary }}>
      <Text style={{ color: theme.colors.onPrimary }}>
        Hello
      </Text>
    </View>
  );
};
```

---

## 🧭 Vibecoding Rules

### Adding a New Route

Expo Router uses file-based routing (like Next.js).

**Example: Add a "Settings" screen**

1. Create `app/settings.tsx`:
```typescript
import { View } from 'react-native';
import { Appbar, Text } from 'react-native-paper';

export default function SettingsScreen() {
  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Settings" />
      </Appbar.Header>
      <View style={{ padding: 16 }}>
        <Text>Settings content here</Text>
      </View>
    </>
  );
}
```

2. Navigate to it:
```typescript
import { router } from 'expo-router';

<Button onPress={() => router.push('/settings')}>
  Go to Settings
</Button>
```

**Example: Add a dynamic route**

1. Create `app/post/[id].tsx`:
```typescript
import { useLocalSearchParams } from 'expo-router';

export default function PostScreen() {
  const { id } = useLocalSearchParams();
  // Fetch post by id...
}
```

2. Navigate:
```typescript
router.push(`/post/${postId}`);
```

**Example: Add a new tab**

1. Create `app/(tabs)/explore.tsx`
2. Add the tab to `app/(tabs)/_layout.tsx`:
```typescript
<Tabs.Screen
  name="explore"
  options={{
    title: 'Explore',
    tabBarIcon: ({ color, size }) => (
      <MaterialCommunityIcons name="compass" size={size} color={color} />
    ),
  }}
/>
```

---

### Adding Paper Components

React Native Paper provides Material Design 3 components out of the box.

**Example: Add a Dialog**

```typescript
import { Dialog, Portal, Button } from 'react-native-paper';

const [visible, setVisible] = useState(false);

// Inside JSX:
<Button onPress={() => setVisible(true)}>Show Dialog</Button>

<Portal>
  <Dialog visible={visible} onDismiss={() => setVisible(false)}>
    <Dialog.Title>Alert</Dialog.Title>
    <Dialog.Content>
      <Text>Are you sure?</Text>
    </Dialog.Content>
    <Dialog.Actions>
      <Button onPress={() => setVisible(false)}>Cancel</Button>
      <Button onPress={() => setVisible(false)}>OK</Button>
    </Dialog.Actions>
  </Dialog>
</Portal>
```

**Example: Add a Snackbar**

Use the Zustand store for global snackbar:

```typescript
import { useAppStore } from '@/store/useAppStore';

const showSnackbar = useAppStore((state) => state.showSnackbar);

// Trigger snackbar:
showSnackbar('Item saved successfully!');
```

**Example: Add a FAB (Floating Action Button)**

```typescript
import { FAB } from 'react-native-paper';

<FAB
  icon="plus"
  style={{ position: 'absolute', margin: 16, right: 0, bottom: 0 }}
  onPress={() => console.log('Pressed')}
/>
```

**More Paper components**: See [React Native Paper docs](https://callstack.github.io/react-native-paper/)

---

### Adding a New Database Table

Using Drizzle ORM with SQLite.

**1. Define the schema**

Add to `src/db/schema.ts`:

```typescript
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
```

**2. Create a migration**

Add to `src/db/migrations.ts`:

```typescript
// Inside runMigrations():
const userTableExists = await sqliteDb.getFirstAsync<{ count: number }>(
  `SELECT count(*) as count FROM sqlite_master WHERE type='table' AND name='users'`
);

if (userTableExists?.count === 0) {
  await sqliteDb.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      created_at INTEGER NOT NULL DEFAULT (unixepoch())
    );
  `);
  console.log('✅ Users table created');
}
```

**3. Create a repository**

Create `src/db/repo/usersRepo.ts`:

```typescript
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { eq } from 'drizzle-orm';
import { getDatabase } from '../client';
import { users, type User, type NewUser } from '../schema';

const getDb = async () => {
  const sqliteDb = await getDatabase();
  return drizzle(sqliteDb, { schema: { users } });
};

export const getAllUsers = async (): Promise<User[]> => {
  const db = await getDb();
  return db.select().from(users);
};

export const createUser = async (data: Omit<NewUser, 'id'>): Promise<User> => {
  const db = await getDb();
  const result = await db.insert(users).values(data).returning();
  return result[0];
};
```

**4. Use in components**

```typescript
import { getAllUsers, createUser } from '@/db/repo/usersRepo';

const [users, setUsers] = useState([]);

useEffect(() => {
  const loadUsers = async () => {
    const data = await getAllUsers();
    setUsers(data);
  };
  loadUsers();
}, []);
```

---

### Adding a Zustand Store Slice

**Option 1: Add to existing store**

Edit `src/store/useAppStore.ts`:

```typescript
interface AppState {
  // ... existing state
  
  // New slice
  cartItems: string[];
  addToCart: (item: string) => void;
  removeFromCart: (item: string) => void;
  clearCart: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // ... existing state
      
      // New slice implementation
      cartItems: [],
      addToCart: (item) => set((state) => ({ 
        cartItems: [...state.cartItems, item] 
      })),
      removeFromCart: (item) => set((state) => ({ 
        cartItems: state.cartItems.filter(i => i !== item) 
      })),
      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: 'app-store',
      storage: createJSONStorage(() => mmkvAdapter),
      partialize: (state) => ({
        // ... existing
        cartItems: state.cartItems, // Persist cart
      }),
    }
  )
);
```

**Option 2: Create a separate store**

Create `src/store/useCartStore.ts`:

```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mmkvAdapter } from './storage';

interface CartState {
  items: string[];
  addItem: (item: string) => void;
  removeItem: (item: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) => set((state) => ({ items: [...state.items, item] })),
      removeItem: (item) => set((state) => ({ 
        items: state.items.filter(i => i !== item) 
      })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'cart-store',
      storage: createJSONStorage(() => mmkvAdapter),
    }
  )
);
```

---

### Adding TanStack Query Hooks

Add to `src/api/queries.ts`:

```typescript
// 1. Define types
interface Product {
  id: number;
  name: string;
  price: number;
}

// 2. Define API functions
const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch('https://api.example.com/products');
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
};

// 3. Define query keys
export const queryKeys = {
  // ... existing
  products: ['products'] as const,
};

// 4. Create hook
export const useProducts = () => {
  return useQuery({
    queryKey: queryKeys.products,
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// 5. Use in component
import { useProducts } from '@/api/queries';

const { data: products, isLoading, isError } = useProducts();
```

**Mutation example:**

```typescript
export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (product: Product) => {
      const response = await fetch(`https://api.example.com/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      return response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch products
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
  });
};
```

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm test -- --coverage
```

**Example test:**

```typescript
import { render, screen } from '@testing-library/react-native';
import HomeScreen from '../app/(tabs)/index';

describe('HomeScreen', () => {
  it('renders correctly', () => {
    render(<HomeScreen />);
    expect(screen.getByText('React Native Starter')).toBeTruthy();
  });
});
```

---

## 🚀 Deployment

### Build for iOS

```bash
# Development build
eas build --platform ios --profile development

# Production build
eas build --platform ios --profile production
```

### Build for Android

```bash
# Development build
eas build --platform android --profile development

# Production build
eas build --platform android --profile production
```

### Configure EAS

1. Install EAS CLI: `npm install -g eas-cli`
2. Login: `eas login`
3. Configure: `eas build:configure`

---

## 📦 Environment Variables

Create `.env` (copy from `.env.example`):

```bash
API_BASE_URL=https://your-api.com
SENTRY_DSN=your-sentry-dsn
```

Access in code:

```typescript
const apiUrl = process.env.EXPO_PUBLIC_API_URL;
```

**Important**: Prefix all environment variables with `EXPO_PUBLIC_` to make them accessible in the app.

---

## 🐛 Debugging

### React Native Debugger

1. Install: https://github.com/jhen0409/react-native-debugger
2. Run: Open React Native Debugger before starting Expo
3. In Expo: Press `j` to open debugger

### Flipper (Advanced)

For advanced debugging (network, database, layout):
1. Install Flipper: https://fbflipper.com/
2. Run a development build with Flipper support

### Reactotron (Optional)

For state inspection and API monitoring:
1. `npm install --save-dev reactotron-react-native`
2. Configure in `app/_layout.tsx`

---

## 📚 Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zustand](https://github.com/pmndrs/zustand)
- [Drizzle ORM](https://orm.drizzle.team/)

---

## 🎯 Next Steps

1. **Replace mock API**: Update `src/api/queries.ts` with real API endpoints
2. **Add authentication**: Create auth store + protected routes
3. **Add error monitoring**: Set up Sentry in `src/providers/AppProviders.tsx`
4. **Customize theme**: Update `src/theme/tokens.ts` with your brand colors
5. **Add more screens**: Create new routes in `app/` directory
6. **Set up CI/CD**: Configure GitHub Actions or similar for automated builds

---

## 📝 License

MIT
