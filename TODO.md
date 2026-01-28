# TODO List

## Issue 1: Fix Navigation in Login Component ✅ COMPLETED
- [x] Update the router navigation in `handleLogin` to navigate to `/(tabs)/index.tsx` instead of `../app/dashboard`
- ✅ Changed from `router.replace('../app/dashboard')` to `router.replace('/(tabs)')`

## Issue 2: Fix Keyboard Input on Simulator ✅ COMPLETED
- [x] Add `keyboardVerticalOffset` to KeyboardAvoidingView for proper iOS/Android handling
- [x] Add `enabled={true}` to ensure keyboard avoiding is active
- [x] Add `pointerEvents="auto"` to View container for proper touch handling
- [x] Enhanced TextInput components with proper keyboard props:
  - `blurOnSubmit={false}` and `returnKeyType="next"` for email field
  - `blurOnSubmit={true}`, `returnKeyType="done"`, and `onSubmitEditing={handleLogin}` for password field

## Issue 3: Remove Duplicate Loader and Fix Loading Forever Behavior ✅ COMPLETED
- [x] Eliminated the extra loading screen in `app/index.tsx` that was causing conflicts with splash screen management in `app/_layout.tsx`
- [x] Replaced the ActivityIndicator UI and splash hide logic with a minimal component that returns null, allowing RootLayout to solely control splash timing and navigation
- [x] Ensured authenticated users land on the home tab screen at `app/(tabs)/index.tsx` and unauthenticated users route to onboarding/login without interfering loaders

## Issue 4: Fix Missing Default Export in `app/(tabs)/_layout.tsx` ✅ COMPLETED
- [x] Added `export default Dashboard;` at the end of the file

## Issue 5: Fix Invalid Icon Name in `components/SwiperCards.tsx` ✅ COMPLETED
- [x] Changed `md-arrow-forward-circle` to `arrow-forward-circle` (valid Ionicon name)

## Issue 6: Replace Deprecated SafeAreaView in `app/(tabs)/index.tsx` ✅ COMPLETED
- [x] Replaced `import { ..., SafeAreaView, ... } from 'react-native'` with `import { SafeAreaView } from 'react-native-safe-area-context'`
- [x] Updated the component to use SafeAreaView from the correct module

## Note: expo-av Deprecation Warning ✅ FIXED
- ✅ Migrated from `expo-av` to `expo-video` in `components/VideoCard.tsx`
- ✅ Replaced `import { Video } from 'expo-av'` with `import { VideoView, useVideoPlayer } from 'expo-video'`
- ✅ Updated Video component to use VideoView with contentFit instead of resizeMode
- ✅ Replaced ref-based playback control with player methods from useVideoPlayer hook
- ✅ Added player status listener using `player.addListener('statusChange', callback)`
- ✅ Updated package.json to add `expo-video` and remove `expo-av`

## Testing Results
All warnings have been resolved:
- ✅ Route "./(tabs)/_layout.tsx" missing default export - FIXED
- ✅ "md-arrow-forward-circle" invalid icon name - FIXED  
- ✅ SafeAreaView deprecated warning - FIXED
- ✅ expo-av deprecation - FIXED (migrated to expo-video)

## Issue 7: Fix Expo Doctor Issues ✅ COMPLETED
### 7a: Remove Duplicate Lock Files
- [x] Deleted `yarn.lock`
- [x] Deleted `package-lock.json`
- ✅ Only `pnpm-lock.yaml` remains for consistent CI environments

### 7b: Fix Metro Config
- [x] Removed `config.resolver.unstable_enableSymlinks = true` from `metro.config.js`
- ✅ Adopted recommended values from `expo/metro-config`

### 7c: Install Missing Peer Dependency
- [x] Installed `react-native-svg` (required by `react-native-chart-kit`)
- ✅ App will no longer crash outside of Expo Go

### 7d: Fix Version Mismatch
- [x] Updated `@react-navigation/drawer` from `^7.7.13` to `^7.5.0`
- ✅ Matches expected version required by Expo SDK

### Final Results
- ✅ All 17/17 expo-doctor checks passed

