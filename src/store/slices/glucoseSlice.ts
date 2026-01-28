import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { glucoseService } from '@/services/api';
import type { GlucoseReading, GlucoseStatistics } from '@/types';

// State interface
interface GlucoseState {
    currentReading: GlucoseReading | null;
    readings: GlucoseReading[];
    statistics: GlucoseStatistics | null;
    isLoading: boolean;
    isSyncing: boolean;
    error: string | null;
    lastSync: string | null;
}

// Initial state
const initialState: GlucoseState = {
    currentReading: null,
    readings: [],
    statistics: null,
    isLoading: false,
    isSyncing: false,
    error: null,
    lastSync: null,
};

// Async thunks
export const fetchCurrentGlucose = createAsyncThunk(
    'glucose/fetchCurrent',
    async (_, { rejectWithValue }) => {
        try {
            const response = await glucoseService.getCurrentGlucose();
            if (response.data) {
                return response.data;
            }
            throw new Error('Failed to fetch current glucose');
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to fetch glucose');
        }
    },
);

export const fetchGlucoseHistory = createAsyncThunk(
    'glucose/fetchHistory',
    async (
        params: { startDate?: string; endDate?: string; page?: number; limit?: number },
        { rejectWithValue },
    ) => {
        try {
            const response = await glucoseService.getGlucoseHistory(params);
            if (response.data) {
                return response.data.data;
            }
            throw new Error('Failed to fetch glucose history');
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to fetch history');
        }
    },
);

export const addManualGlucoseEntry = createAsyncThunk(
    'glucose/addManual',
    async (
        data: { value: number; unit: 'mgdl' | 'mmol'; timestamp?: string; notes?: string },
        { rejectWithValue },
    ) => {
        try {
            const response = await glucoseService.addManualEntry(data);
            if (response.data) {
                return response.data;
            }
            throw new Error('Failed to add manual entry');
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to add entry');
        }
    },
);

export const fetchGlucoseStatistics = createAsyncThunk(
    'glucose/fetchStatistics',
    async (params: { startDate: string; endDate: string }, { rejectWithValue }) => {
        try {
            const response = await glucoseService.getStatistics(params);
            if (response.data) {
                return response.data;
            }
            throw new Error('Failed to fetch statistics');
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to fetch statistics');
        }
    },
);

// Slice
const glucoseSlice = createSlice({
    name: 'glucose',
    initialState,
    reducers: {
        clearError: state => {
            state.error = null;
        },
        setCurrentReading: (state, action: PayloadAction<GlucoseReading>) => {
            state.currentReading = action.payload;
        },
        addReading: (state, action: PayloadAction<GlucoseReading>) => {
            state.readings.unshift(action.payload);
        },
        setSyncStatus: (state, action: PayloadAction<boolean>) => {
            state.isSyncing = action.payload;
        },
        setLastSync: (state, action: PayloadAction<string>) => {
            state.lastSync = action.payload;
        },
    },
    extraReducers: builder => {
        // Fetch current glucose
        builder
            .addCase(fetchCurrentGlucose.pending, state => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCurrentGlucose.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentReading = action.payload;
                state.lastSync = new Date().toISOString();
            })
            .addCase(fetchCurrentGlucose.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        // Fetch glucose history
        builder
            .addCase(fetchGlucoseHistory.pending, state => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchGlucoseHistory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.readings = action.payload;
            })
            .addCase(fetchGlucoseHistory.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        // Add manual entry
        builder
            .addCase(addManualGlucoseEntry.pending, state => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addManualGlucoseEntry.fulfilled, (state, action) => {
                state.isLoading = false;
                state.readings.unshift(action.payload);
                state.currentReading = action.payload;
            })
            .addCase(addManualGlucoseEntry.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        // Fetch statistics
        builder
            .addCase(fetchGlucoseStatistics.pending, state => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchGlucoseStatistics.fulfilled, (state, action) => {
                state.isLoading = false;
                state.statistics = action.payload;
            })
            .addCase(fetchGlucoseStatistics.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearError, setCurrentReading, addReading, setSyncStatus, setLastSync } =
    glucoseSlice.actions;
export default glucoseSlice.reducer;
