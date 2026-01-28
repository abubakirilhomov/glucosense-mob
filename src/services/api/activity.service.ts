import { api } from './client';
import { API_ENDPOINTS, logger } from '@/utils/config';
import type { Activity, PaginatedResponse, APIResponse } from '@/types';

/**
 * Activity Service
 */
class ActivityService {
    /**
     * Log activity
     */
    async logActivity(data: {
        type: string;
        intensity: string;
        duration: number;
        timestamp?: string;
        notes?: string;
    }): Promise<APIResponse<Activity>> {
        try {
            return await api.post<Activity>(API_ENDPOINTS.ACTIVITIES, data);
        } catch (error) {
            logger.error('Log activity error:', error);
            throw error;
        }
    }

    /**
     * Get activity history
     */
    async getHistory(params?: {
        startDate?: string;
        endDate?: string;
        page?: number;
        limit?: number;
    }): Promise<APIResponse<PaginatedResponse<Activity>>> {
        try {
            return await api.get<PaginatedResponse<Activity>>(
                API_ENDPOINTS.ACTIVITIES_HISTORY,
                { params },
            );
        } catch (error) {
            logger.error('Get activity history error:', error);
            throw error;
        }
    }
}

export default new ActivityService();
