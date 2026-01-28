// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://api.ardilla.example.com',
  TIMEOUT: 30000,
};

// Storage Keys
export const STORAGE_KEYS = {
  USER_TOKEN: 'userToken',
  USER_EMAIL: 'userEmail',
  ONBOARDING_COMPLETE: 'onboardingComplete',
};

// App Configuration
export const APP_CONFIG = {
  NAME: 'Ardilla',
  VERSION: '1.0.0',
  EXCHANGE_RATE: 740, // NGN to USD
};

// Navigation Routes
export const ROUTES = {
  AUTH: {
    ONBOARDING: '/(auth)/onboarding',
    LOGIN: '/(auth)/login',
    REGISTER: '/(auth)/register',
    REGISTER2: '/(auth)/register2',
    REGISTER3: '/(auth)/register3',
  },
  APP: {
    DASHBOARD: '/(tabs)',
    PROFILE: '/(app)/profile',
    PORTFOLIO: '/(app)/portfolio',
    INVESTMENT: '/(app)/investment',
    INSURANCE: '/(app)/insurance',
    PAYMENT: '/(app)/payment',
    BUDGETING: '/(app)/budgeting',
  },
};

export default {
  API_CONFIG,
  STORAGE_KEYS,
  APP_CONFIG,
  ROUTES,
};

