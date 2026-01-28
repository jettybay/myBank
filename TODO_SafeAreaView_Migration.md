# TODO: SafeAreaView Migration to react-native-safe-area-context

## Overview
Migrate all deprecated `SafeAreaView` imports from `react-native` to `react-native-safe-area-context` to resolve the deprecation warning.

## Files to Update

### Screen Files (app/screens/)
- [x] app/screens/portfolio.tsx
- [x] app/screens/payment.tsx
- [x] app/screens/insurance.tsx
- [x] app/screens/profile.tsx
- [x] app/screens/investment.tsx
- [x] app/screens/budgeting.tsx

### Tab Files (app/(tabs)/)
- [x] app/(tabs)/explore.tsx
- [x] app/(tabs)/save.tsx
- [x] app/(tabs)/dilla.tsx
- [x] app/(tabs)/learn.tsx

### Component Files (components/)
- [x] components/CustomDrawer.tsx

## Already Completed
- ✅ app/(tabs)/index.tsx - Already migrated

## Migration Steps
For each file:
1. Change import from `import { ..., SafeAreaView, ... } from 'react-native'`
   to `import { ..., SafeAreaView } from 'react-native-safe-area-context'`
2. Keep all other imports from `react-native` unchanged

## Status: ✅ COMPLETED

All 11 files have been successfully migrated from the deprecated `SafeAreaView` import in `react-native` to `react-native-safe-area-context`.

