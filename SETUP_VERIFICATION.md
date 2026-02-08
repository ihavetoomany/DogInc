# Setup Verification Checklist

After running the installation commands, verify everything is working correctly:

## 1. Installation Verification

```bash
# Check if all dependencies installed
npm list --depth=0

# Expected: No missing peer dependencies or errors
```

## 2. Type Check

```bash
npm run type-check
```

Expected output: No TypeScript errors.

## 3. Linting

```bash
npm run lint
```

Expected output: No ESLint errors (warnings are OK for now).

## 4. Start Development Server

```bash
npm start
```

Expected:
- Metro bundler starts successfully
- QR code appears in terminal
- No red error messages

## 5. Run on Simulator/Emulator

### iOS (Mac only)

```bash
npm run ios
```

Expected:
- iOS simulator opens
- App loads without crashes
- You see the Home screen with examples

### Android

```bash
npm run android
```

Expected:
- Android emulator opens
- App loads without crashes
- You see the Home screen with examples

## 6. Test Features

Once the app is running, verify each feature:

### ✅ TanStack Query Example
- [ ] Mock posts load and display
- [ ] "Create Post" button creates a new post
- [ ] "Refresh" button refetches data

### ✅ Zustand Store Example
- [ ] Counter increments/decrements
- [ ] Counter value persists after app restart (close and reopen app)
- [ ] Theme toggle switches between light/dark mode
- [ ] Theme preference persists after restart

### ✅ Database Example
- [ ] Can add a new note with title and content
- [ ] Notes appear in the list
- [ ] Can delete individual notes
- [ ] Can delete all notes
- [ ] Notes persist after app restart

### ✅ Navigation
- [ ] Tab navigation works (Home ↔ Profile)
- [ ] Tab icons display correctly
- [ ] Back button works (if applicable)

### ✅ Theming
- [ ] Material Design 3 components render correctly
- [ ] Light mode looks good
- [ ] Dark mode looks good (toggle in Profile screen)
- [ ] Rounded corners apply consistently

## 7. Known Issues & Solutions

### Issue: Metro bundler fails to start

**Solution**: Clear cache and restart

```bash
npx expo start -c
```

### Issue: iOS simulator doesn't open

**Solution**: Install/update Xcode command line tools

```bash
xcode-select --install
```

### Issue: Android emulator not found

**Solution**: Create an emulator in Android Studio
1. Open Android Studio
2. Tools → Device Manager
3. Create Virtual Device
4. Select a device (e.g., Pixel 6)
5. Download a system image (e.g., Android 13)
6. Finish setup

### Issue: TypeScript errors in node_modules

**Solution**: These are usually harmless. Focus on errors in your code.

### Issue: "Cannot find module" errors

**Solution**: Reinstall dependencies

```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: SQLite/Database errors

**Solution**: This is an Expo managed app, so SQLite should work out of the box. If you see errors:

```bash
npx expo prebuild --clean
npm run ios # or android
```

### Issue: MMKV/Zustand persistence not working

**Solution**: MMKV requires a development build for full functionality. For Expo Go:

1. Replace MMKV with AsyncStorage (temporary):

```typescript
// src/store/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export const asyncStorageAdapter = {
  getItem: async (name: string) => {
    return await AsyncStorage.getItem(name);
  },
  setItem: async (name: string, value: string) => {
    await AsyncStorage.setItem(name, value);
  },
  removeItem: async (name: string) => {
    await AsyncStorage.removeItem(name);
  },
};
```

2. For production, build a development build:

```bash
npx expo install expo-dev-client
eas build --profile development --platform ios
```

## 8. Final Verification

### Checklist

- [ ] App starts without crashes
- [ ] All tabs navigate correctly
- [ ] Paper components render properly
- [ ] TanStack Query loads and displays data
- [ ] Zustand store persists data
- [ ] SQLite database saves and retrieves notes
- [ ] Light/dark theme toggle works
- [ ] No critical TypeScript errors
- [ ] No critical ESLint errors

### Optional: Run Tests

```bash
npm test
```

Expected: All tests pass (if any tests are written).

## 9. Next Steps After Verification

Once everything is working:

1. ✅ **Read VIBECODING.md** for development patterns
2. ✅ **Customize theme** in `src/theme/tokens.ts`
3. ✅ **Replace mock API** in `src/api/queries.ts`
4. ✅ **Add your first feature** following the patterns
5. ✅ **Set up version control**:

```bash
git init
git add .
git commit -m "Initial commit: React Native starter"
```

## 10. Getting Help

If you're stuck:

1. Check the [Expo documentation](https://docs.expo.dev/)
2. Check the [React Native Paper documentation](https://callstack.github.io/react-native-paper/)
3. Search for the error message on Stack Overflow
4. Check the GitHub issues for Expo/React Native

## 11. Recommended VS Code Extensions

Install these for the best development experience:

- ES7+ React/Redux/React-Native snippets
- ESLint
- Prettier - Code formatter
- TypeScript Vue Plugin (Volar)
- React Native Tools
- Expo Tools

Configure VS Code settings:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

---

## ✅ You're Ready to Vibecode!

If all items are checked, your starter is fully configured and ready for fast development.

Happy coding! 🚀
