import { api } from './client';
import { API_ENDPOINTS, logger } from '@/utils/config';
import type { DailyInsight, WeeklyInsight, APIResponse } from '@/types';

/**
 * Insights Service
 */
class InsightsService {
    /**
     * Get daily insights
     */
    async getDailyInsights(date: string): Promise<APIResponse<DailyInsight>> {
        try {
            return await api.get<DailyInsight>(API_ENDPOINTS.INSIGHTS_DAILY, {
                params: { date },
            });
        } catch (error) {
            logger.error('Get daily insights error:', error);
            throw error;
        }
    }

    /**
     * Get weekly insights
     */
    async getWeeklyInsights(startDate: string, endDate: string): Promise<APIResponse<WeeklyInsight>> {
        try {
            return await api.get<WeeklyInsight>(API_ENDPOINTS.INSIGHTS_WEEKLY, {
                params: { startDate, endDate },
            });
        } catch (error) {
            logger.error('Get weekly insights error:', error);
            throw error;
        }
    }

    /**
     * Get monthly insights
     */
    async getMonthlyInsights(month: string, year: string): Promise<APIResponse<any>> {
        try {
            return await api.get(API_ENDPOINTS.INSIGHTS_MONTHLY, {
                params: { month, year },
            });
        } catch (error) {
            logger.error('Get monthly insights error:', error);
            throw error;
        }
    }
}

export default new InsightsService();
