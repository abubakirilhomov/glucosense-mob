import * as Keychain from 'react-native-keychain';
import { api } from './client';
import { storage, STORAGE_KEYS, API_ENDPOINTS, logger } from '@/utils/config';
import type {
    User,
    AuthTokens,
    LoginRequest,
    RegisterRequest,
    APIResponse,
} from '@/types';

/**
 * Authentication Service
 */
class AuthService {
    /**
     * Register new user
     */
    async register(data: RegisterRequest): Promise<APIResponse<{ user: User; tokens: AuthTokens }>> {
        try {
            const response = await api.post<{ user: User; tokens: AuthTokens }>(
                API_ENDPOINTS.AUTH_REGISTER,
                data,
            );

            if (response.data) {
                await this.saveAuthData(response.data.user, response.data.tokens);
            }

            return response;
        } catch (error) {
            logger.error('Register error:', error);
            throw error;
        }
    }

    /**
     * Login user
     */
    async login(data: LoginRequest): Promise<APIResponse<{ user: User; tokens: AuthTokens }>> {
        try {
            const response = await api.post<{ user: User; tokens: AuthTokens }>(
                API_ENDPOINTS.AUTH_LOGIN,
                data,
            );

            if (response.data) {
                await this.saveAuthData(response.data.user, response.data.tokens);
            }

            return response;
        } catch (error) {
            logger.error('Login error:', error);
            throw error;
        }
    }

    /**
     * Logout user
     */
    async logout(): Promise<void> {
        try {
            const refreshToken = storage.getString(STORAGE_KEYS.REFRESH_TOKEN);

            if (refreshToken) {
                await api.post(API_ENDPOINTS.AUTH_LOGOUT, { refreshToken });
            }
        } catch (error) {
            logger.error('Logout API error:', error);
            // Continue with local cleanup even if API call fails
        } finally {
            await this.clearAuthData();
        }
    }

    /**
     * Refresh access token
     */
    async refreshToken(): Promise<AuthTokens> {
        try {
            const refreshToken = storage.getString(STORAGE_KEYS.REFRESH_TOKEN);

            if (!refreshToken) {
                throw new Error('No refresh token available');
            }

            const response = await api.post<{ tokens: AuthTokens }>(API_ENDPOINTS.AUTH_REFRESH, {
                refreshToken,
            });

            if (response.data) {
                await this.saveTokens(response.data.tokens);
                return response.data.tokens;
            }

            throw new Error('Failed to refresh token');
        } catch (error) {
            logger.error('Refresh token error:', error);
            await this.clearAuthData();
            throw error;
        }
    }

    /**
     * Forgot password
     */
    async forgotPassword(email: string): Promise<APIResponse> {
        try {
            return await api.post(API_ENDPOINTS.AUTH_FORGOT_PASSWORD, { email });
        } catch (error) {
            logger.error('Forgot password error:', error);
            throw error;
        }
    }

    /**
     * Reset password
     */
    async resetPassword(token: string, newPassword: string): Promise<APIResponse> {
        try {
            return await api.post(API_ENDPOINTS.AUTH_RESET_PASSWORD, {
                token,
                newPassword,
            });
        } catch (error) {
            logger.error('Reset password error:', error);
            throw error;
        }
    }

    /**
     * Save authentication data
     */
    private async saveAuthData(user: User, tokens: AuthTokens): Promise<void> {
        try {
            // Save user to MMKV
            storage.set(STORAGE_KEYS.USER, JSON.stringify(user));

            // Save tokens
            await this.saveTokens(tokens);

            // Save credentials to Keychain for biometric auth
            await Keychain.setGenericPassword(user.email, tokens.accessToken, {
                service: 'com.glucosense.auth',
                accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
            });

            logger.log('Auth data saved successfully');
        } catch (error) {
            logger.error('Save auth data error:', error);
            throw error;
        }
    }

    /**
     * Save tokens
     */
    private async saveTokens(tokens: AuthTokens): Promise<void> {
        try {
            storage.set(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
            storage.set(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
        } catch (error) {
            logger.error('Save tokens error:', error);
            throw error;
        }
    }

    /**
     * Clear authentication data
     */
    private async clearAuthData(): Promise<void> {
        try {
            storage.delete(STORAGE_KEYS.ACCESS_TOKEN);
            storage.delete(STORAGE_KEYS.REFRESH_TOKEN);
            storage.delete(STORAGE_KEYS.USER);

            await Keychain.resetGenericPassword({
                service: 'com.glucosense.auth',
            });

            logger.log('Auth data cleared');
        } catch (error) {
            logger.error('Clear auth data error:', error);
        }
    }

    /**
     * Get stored user
     */
    getStoredUser(): User | null {
        try {
            const userStr = storage.getString(STORAGE_KEYS.USER);
            return userStr ? JSON.parse(userStr) : null;
        } catch (error) {
            logger.error('Get stored user error:', error);
            return null;
        }
    }

    /**
     * Get stored tokens
     */
    getStoredTokens(): AuthTokens | null {
        try {
            const accessToken = storage.getString(STORAGE_KEYS.ACCESS_TOKEN);
            const refreshToken = storage.getString(STORAGE_KEYS.REFRESH_TOKEN);

            if (accessToken && refreshToken) {
                return {
                    accessToken,
                    refreshToken,
                    expiresIn: 0, // Will be refreshed if expired
                };
            }

            return null;
        } catch (error) {
            logger.error('Get stored tokens error:', error);
            return null;
        }
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated(): boolean {
        const tokens = this.getStoredTokens();
        return tokens !== null;
    }

    /**
     * Login with biometrics
     */
    async loginWithBiometrics(): Promise<{ user: User; tokens: AuthTokens } | null> {
        try {
            const credentials = await Keychain.getGenericPassword({
                service: 'com.glucosense.auth',
                authenticationPrompt: {
                    title: 'Authenticate',
                    subtitle: 'Use biometrics to login',
                },
            });

            if (credentials) {
                const user = this.getStoredUser();
                const tokens = this.getStoredTokens();

                if (user && tokens) {
                    return { user, tokens };
                }
            }

            return null;
        } catch (error) {
            logger.error('Biometric login error:', error);
            return null;
        }
    }
}

export default new AuthService();
