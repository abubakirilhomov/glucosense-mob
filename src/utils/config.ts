import { MMKV } from 'react-native-mmkv';

// Environment variables with defaults
const ENV = {
    // API Configuration
    API_BASE_URL: process.env.API_BASE_URL || 'http://localhost:3000/api/v1',
    API_TIMEOUT: parseInt(process.env.API_TIMEOUT || '30000', 10),

    // Environment
    ENVIRONMENT: process.env.ENVIRONMENT || 'development',

    // Features
    ENABLE_MOCK_DATA: process.env.ENABLE_MOCK_DATA === 'true',
    ENABLE_DEBUG_LOGS: process.env.ENABLE_DEBUG_LOGS === 'true',

    // Glucose Monitoring
    GLUCOSE_SYNC_INTERVAL: parseInt(process.env.GLUCOSE_SYNC_INTERVAL || '300000', 10), // 5 minutes
    GLUCOSE_CRITICAL_LOW: parseInt(process.env.GLUCOSE_CRITICAL_LOW || '54', 10),
    GLUCOSE_LOW: parseInt(process.env.GLUCOSE_LOW || '70', 10),
    GLUCOSE_TARGET_MIN: parseInt(process.env.GLUCOSE_TARGET_MIN || '80', 10),
    GLUCOSE_TARGET_MAX: parseInt(process.env.GLUCOSE_TARGET_MAX || '180', 10),
    GLUCOSE_HIGH: parseInt(process.env.GLUCOSE_HIGH || '250', 10),
    GLUCOSE_VERY_HIGH: parseInt(process.env.GLUCOSE_VERY_HIGH || '300', 10),

    // Background Tasks
    ENABLE_BACKGROUND_SYNC: process.env.ENABLE_BACKGROUND_SYNC !== 'false',
    BACKGROUND_TASK_INTERVAL: parseInt(
        process.env.BACKGROUND_TASK_INTERVAL || '300000',
        10,
    ), // 5 minutes

    // Notifications
    ENABLE_NOTIFICATIONS: process.env.ENABLE_NOTIFICATIONS !== 'false',
    ENABLE_CRITICAL_ALERTS: process.env.ENABLE_CRITICAL_ALERTS !== 'false',
    QUIET_HOURS_START: process.env.QUIET_HOURS_START || '22:00',
    QUIET_HOURS_END: process.env.QUIET_HOURS_END || '07:00',

    // Security
    TOKEN_REFRESH_THRESHOLD: parseInt(
        process.env.TOKEN_REFRESH_THRESHOLD || '300000',
        10,
    ), // 5 minutes
    MAX_LOGIN_ATTEMPTS: parseInt(process.env.MAX_LOGIN_ATTEMPTS || '5', 10),
    SESSION_TIMEOUT: parseInt(process.env.SESSION_TIMEOUT || '3600000', 10), // 1 hour

    // Analytics (optional)
    ENABLE_ANALYTICS: process.env.ENABLE_ANALYTICS === 'true',
    ANALYTICS_KEY: process.env.ANALYTICS_KEY || '',

    // Sentry (optional)
    ENABLE_SENTRY: process.env.ENABLE_SENTRY === 'true',
    SENTRY_DSN: process.env.SENTRY_DSN || '',
};

// MMKV Storage instance
export const storage = new MMKV();

// Storage keys
export const STORAGE_KEYS = {
    // Auth
    ACCESS_TOKEN: 'access_token',
    REFRESH_TOKEN: 'refresh_token',
    USER: 'user',

    // Settings
    USER_SETTINGS: 'user_settings',
    THEME_MODE: 'theme_mode',

    // Data
    LAST_SYNC: 'last_sync',
    OFFLINE_QUEUE: 'offline_queue',

    // Onboarding
    ONBOARDING_COMPLETED: 'onboarding_completed',
    BIOMETRIC_ENABLED: 'biometric_enabled',
};

// Debug logger
export const logger = {
    log: (...args: any[]) => {
        if (ENV.ENABLE_DEBUG_LOGS) {
            console.log('[GlucoSense]', ...args);
        }
    },
    warn: (...args: any[]) => {
        if (ENV.ENABLE_DEBUG_LOGS) {
            console.warn('[GlucoSense]', ...args);
        }
    },
    error: (...args: any[]) => {
        console.error('[GlucoSense]', ...args);
    },
};

// Glucose thresholds helper
export const glucoseThresholds = {
    criticalLow: ENV.GLUCOSE_CRITICAL_LOW,
    low: ENV.GLUCOSE_LOW,
    targetMin: ENV.GLUCOSE_TARGET_MIN,
    targetMax: ENV.GLUCOSE_TARGET_MAX,
    high: ENV.GLUCOSE_HIGH,
    veryHigh: ENV.GLUCOSE_VERY_HIGH,
};

// Time constants
export const TIME_CONSTANTS = {
    SECOND: 1000,
    MINUTE: 60 * 1000,
    HOUR: 60 * 60 * 1000,
    DAY: 24 * 60 * 60 * 1000,
    WEEK: 7 * 24 * 60 * 60 * 1000,
};

// API Endpoints
export const API_ENDPOINTS = {
    // Auth
    AUTH_REGISTER: '/auth/register',
    AUTH_LOGIN: '/auth/login',
    AUTH_REFRESH: '/auth/refresh-token',
    AUTH_LOGOUT: '/auth/logout',
    AUTH_FORGOT_PASSWORD: '/auth/forgot-password',
    AUTH_RESET_PASSWORD: '/auth/reset-password',

    // User
    USER_PROFILE: '/user/profile',
    USER_AVATAR: '/user/avatar',

    // Glucose
    GLUCOSE_CURRENT: '/glucose/current',
    GLUCOSE_HISTORY: '/glucose/history',
    GLUCOSE_MANUAL: '/glucose/manual-entry',
    GLUCOSE_STATISTICS: '/glucose/statistics',
    GLUCOSE_PATTERNS: '/glucose/patterns',

    // Meals
    MEALS: '/meals',
    MEAL_BY_ID: (id: string) => `/meals/${id}`,
    MEAL_PHOTO_ANALYSIS: '/meals/photo-analysis',

    // Insulin
    INSULIN: '/insulin',
    INSULIN_HISTORY: '/insulin/history',
    INSULIN_CALCULATOR: '/insulin/calculator',

    // Activity
    ACTIVITIES: '/activities',
    ACTIVITIES_HISTORY: '/activities/history',

    // Insights
    INSIGHTS_DAILY: '/insights/daily',
    INSIGHTS_WEEKLY: '/insights/weekly',
    INSIGHTS_MONTHLY: '/insights/monthly',
};

export default ENV;
