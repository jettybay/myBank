# Amount Toggle Feature Implementation

## Overview
Implement toggle functionality to show/hide amounts with blur effect in SwiperCards component, plus dot indicators for each card.

## Tasks

### 1. Update useDashboardStore.ts
- [x] Add `isBalanceVisible: boolean` state
- [x] Add `toggleBalanceVisibility()` action
- [x] Set initial value to `true` (amounts visible by default)

### 2. Update SwiperCards.tsx
#### Amount Toggle Feature:
- [x] Import `useDashboardStore` from store
- [x] Get `isBalanceVisible` and `toggleBalanceVisibility` from store
- [x] Modify Card 1 amount row:
  - [x] Add conditional blur effect when hidden
  - [x] Make eye icon call toggle function
  - [x] Change icon based on visibility state
- [x] Modify Card 2 amount row:
  - [x] Same as Card 1
- [x] Modify Card 3 amount row:
  - [x] Same as Card 1
- [x] Add blurred text style for each text variant

#### Dot Indicators Feature:
- [x] Add state for current page index using `useState`
- [x] Add `onMomentumScrollEnd` event to track scroll position
- [x] Create pagination dots at the bottom of cards
- [x] Style dots with active/inactive states
- [x] Update current page state on scroll

## Implementation Details

### Blur Effect in React Native
```javascript
// When hidden
color: 'transparent',
textShadowRadius: 4,
textShadowColor: 'white',
```

### Icon Toggle
- When visible: `name="eye"`
- When hidden: `name="eye-with-line"` (strikethrough eye)

### Dot Indicators
- Use `onMomentumScrollEnd` to track current page
- Render 3 dots based on card count
- Highlight active dot, dim others

