import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage, STORAGE_KEYS } from '@/utils/config';
import type { UserSettings } from '@/types';

// Default settings
const defaultSettings: UserSettings = {
    units: 'mgdl',
    glucoseThresholds: {
        criticalLow: 54,
        low: 70,
        targetMin: 80,
        targetMax: 180,
        high: 250,
        veryHigh: 300,
    },
    notifications: {
        enabled: true,
        criticalLow: {
            enabled: true,
            threshold: 54,
            sound: 'urgent',
        },
        low: {
            enabled: true,
            threshold: 70,
            sound: 'alert',
        },
        high: {
            enabled: true,
            threshold: 250,
            sound: 'alert',
        },
        veryHigh: {
            enabled: true,
            threshold: 300,
            sound: 'urgent',
        },
        rapidRise: {
            enabled: true,
            threshold: 30,
        },
        rapidFall: {
            enabled: true,
            threshold: 30,
        },
        quietHours: {
            enabled: false,
            start: '22:00',
            end: '07:00',
        },
        snooze: {
            duration: 30,
        },
    },
    sync: {
        enabled: true,
        frequency: 5,
    },
    privacy: {
        requireBiometrics: false,
        autoLockTimeout: 300,
    },
};

// Load saved settings
const loadSettings = (): UserSettings => {
    try {
        const savedSettings = storage.getString(STORAGE_KEYS.USER_SETTINGS);
        if (savedSettings) {
            return { ...defaultSettings, ...JSON.parse(savedSettings) };
        }
    } catch (error) {
        console.error('Error loading settings:', error);
    }
    return defaultSettings;
};

// State interface
interface SettingsState {
    settings: UserSettings;
    isDarkMode: boolean;
}

// Initial state
const initialState: SettingsState = {
    settings: loadSettings(),
    isDarkMode: false,
};

// Slice
const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        updateSettings: (state, action: PayloadAction<Partial<UserSettings>>) => {
            state.settings = { ...state.settings, ...action.payload };
            // Persist to storage
            storage.set(STORAGE_KEYS.USER_SETTINGS, JSON.stringify(state.settings));
        },
        toggleDarkMode: state => {
            state.isDarkMode = !state.isDarkMode;
            storage.set(STORAGE_KEYS.THEME_MODE, state.isDarkMode ? 'dark' : 'light');
        },
        setDarkMode: (state, action: PayloadAction<boolean>) => {
            state.isDarkMode = action.payload;
            storage.set(STORAGE_KEYS.THEME_MODE, action.payload ? 'dark' : 'light');
        },
        resetSettings: state => {
            state.settings = defaultSettings;
            storage.set(STORAGE_KEYS.USER_SETTINGS, JSON.stringify(defaultSettings));
        },
    },
});

export const { updateSettings, toggleDarkMode, setDarkMode, resetSettings } =
    settingsSlice.actions;
export default settingsSlice.reducer;
