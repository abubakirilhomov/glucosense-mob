import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authService } from '@/services/api';
import type { User, AuthTokens, LoginRequest, RegisterRequest } from '@/types';

// State interface
interface AuthState {
    user: User | null;
    tokens: AuthTokens | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

// Initial state
const initialState: AuthState = {
    user: authService.getStoredUser(),
    tokens: authService.getStoredTokens(),
    isAuthenticated: authService.isAuthenticated(),
    isLoading: false,
    error: null,
};

// Async thunks
export const login = createAsyncThunk(
    'auth/login',
    async (credentials: LoginRequest, { rejectWithValue }) => {
        try {
            const response = await authService.login(credentials);
            if (response.data) {
                return response.data;
            }
            throw new Error('Login failed');
        } catch (error: any) {
            return rejectWithValue(error.message || 'Login failed');
        }
    },
);

export const register = createAsyncThunk(
    'auth/register',
    async (data: RegisterRequest, { rejectWithValue }) => {
        try {
            const response = await authService.register(data);
            if (response.data) {
                return response.data;
            }
            throw new Error('Registration failed');
        } catch (error: any) {
            return rejectWithValue(error.message || 'Registration failed');
        }
    },
);

export const logout = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
    try {
        await authService.logout();
    } catch (error: any) {
        return rejectWithValue(error.message || 'Logout failed');
    }
});

export const loginWithBiometrics = createAsyncThunk(
    'auth/loginWithBiometrics',
    async (_, { rejectWithValue }) => {
        try {
            const result = await authService.loginWithBiometrics();
            if (result) {
                return result;
            }
            throw new Error('Biometric login failed');
        } catch (error: any) {
            return rejectWithValue(error.message || 'Biometric login failed');
        }
    },
);

// Slice
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearError: state => {
            state.error = null;
        },
        setUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
        },
        clearAuth: state => {
            state.user = null;
            state.tokens = null;
            state.isAuthenticated = false;
        },
    },
    extraReducers: builder => {
        // Login
        builder
            .addCase(login.pending, state => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.user;
                state.tokens = action.payload.tokens;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        // Register
        builder
            .addCase(register.pending, state => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(register.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.user;
                state.tokens = action.payload.tokens;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(register.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        // Logout
        builder
            .addCase(logout.pending, state => {
                state.isLoading = true;
            })
            .addCase(logout.fulfilled, state => {
                state.isLoading = false;
                state.user = null;
                state.tokens = null;
                state.isAuthenticated = false;
                state.error = null;
            })
            .addCase(logout.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
                // Still clear auth on logout error
                state.user = null;
                state.tokens = null;
                state.isAuthenticated = false;
            });

        // Biometric login
        builder
            .addCase(loginWithBiometrics.pending, state => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginWithBiometrics.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.user;
                state.tokens = action.payload.tokens;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(loginWithBiometrics.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearError, setUser, clearAuth } = authSlice.actions;
export default authSlice.reducer;
