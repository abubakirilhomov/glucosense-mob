import { api } from './client';
import { API_ENDPOINTS, logger } from '@/utils/config';
import type { User, APIResponse } from '@/types';

/**
 * User Service
 */
class UserService {
    /**
     * Get user profile
     */
    async getProfile(): Promise<APIResponse<User>> {
        try {
            return await api.get<User>(API_ENDPOINTS.USER_PROFILE);
        } catch (error) {
            logger.error('Get profile error:', error);
            throw error;
        }
    }

    /**
     * Update user profile
     */
    async updateProfile(data: Partial<User>): Promise<APIResponse<User>> {
        try {
            return await api.put<User>(API_ENDPOINTS.USER_PROFILE, data);
        } catch (error) {
            logger.error('Update profile error:', error);
            throw error;
        }
    }

    /**
     * Upload avatar
     */
    async uploadAvatar(formData: FormData): Promise<APIResponse<{ avatarUrl: string }>> {
        try {
            return await api.post<{ avatarUrl: string }>(API_ENDPOINTS.USER_AVATAR, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
        } catch (error) {
            logger.error('Upload avatar error:', error);
            throw error;
        }
    }
}

export default new UserService();
