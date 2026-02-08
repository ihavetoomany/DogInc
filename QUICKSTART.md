# 🚀 Quick Start Guide

Get up and running in 5 minutes.

## Step 1: Install Dependencies (2 minutes)

```bash
cd ReactNativeStarter
npm install
```

Wait for all packages to download and install.

## Step 2: Start the App (1 minute)

```bash
npm start
```

This opens the Expo development server.

## Step 3: Choose Your Platform (2 minutes)

### Option A: iOS Simulator (Mac only)

Press `i` in the terminal, or run:

```bash
npm run ios
```

### Option B: Android Emulator

Press `a` in the terminal, or run:

```bash
npm run android
```

### Option C: Physical Device

1. Install "Expo Go" from App Store (iOS) or Google Play (Android)
2. Scan the QR code shown in the terminal

## What You'll See

The app opens with:

- **Home Tab**: Examples of TanStack Query, Zustand, and SQLite
- **Profile Tab**: User profile with settings

## Try It Out

1. **Create a Note**: Go to Home → Database section → Add a note
2. **Increment Counter**: Go to Home → Store section → Increment
3. **Toggle Theme**: Go to Profile → Toggle Dark Mode

## Next Steps

1. **Customize Branding**
   - Open `src/theme/tokens.ts`
   - Change `colors.primary` to your brand color
   - Change `shape.roundness` to adjust corner radius

2. **Add Your First Screen**
   - Create `app/settings.tsx`
   - Add your content
   - Navigate to it: `router.push('/settings')`

3. **Connect to Your API**
   - Open `src/api/queries.ts`
   - Replace mock functions with real API calls
   - Update the `API_BASE_URL` in `.env`

4. **Read the Guides**
   - `README.md` - Full documentation
   - `VIBECODING.md` - Development patterns and conventions
   - `SETUP_VERIFICATION.md` - Troubleshooting guide

## Common First Tasks

### Add a New Route

Create `app/about.tsx`:

```typescript
import { View } from 'react-native';
import { Appbar, Text } from 'react-native-paper';

export default function AboutScreen() {
  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="About" />
      </Appbar.Header>
      <View style={{ padding: 16 }}>
        <Text variant="bodyLarge">About page content</Text>
      </View>
    </>
  );
}
```

Navigate to it:

```typescript
import { router } from 'expo-router';

<Button onPress={() => router.push('/about')}>
  Go to About
</Button>
```

### Change Primary Color

```typescript
// src/theme/tokens.ts
export const colors = {
  primary: '#FF6B35', // Your color here
  // ...
};
```

### Add a Database Table

1. Define schema in `src/db/schema.ts`:

```typescript
export const todos = sqliteTable('todos', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  completed: integer('completed', { mode: 'boolean' }).notNull().default(false),
});
```

2. Add migration in `src/db/migrations.ts`
3. Create repository in `src/db/repo/todosRepo.ts`
4. Use in your components

## Troubleshooting

### App Won't Start?

```bash
npx expo start -c
```

This clears the cache and restarts.

### TypeScript Errors?

```bash
npm run type-check
```

Fix any errors shown.

### Want to Reset Everything?

```bash
rm -rf node_modules package-lock.json
npm install
npx expo start -c
```

## Resources

- [Expo Docs](https://docs.expo.dev/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zustand](https://github.com/pmndrs/zustand)
- [Drizzle ORM](https://orm.drizzle.team/)

---

**Ready to build?** Open `app/(tabs)/index.tsx` and start coding! 🎉
