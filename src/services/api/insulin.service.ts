import { api } from './client';
import { API_ENDPOINTS, logger } from '@/utils/config';
import type {
    InsulinDose,
    InsulinCalculation,
    PaginatedResponse,
    APIResponse,
} from '@/types';

/**
 * Insulin Service
 */
class InsulinService {
    /**
     * Log insulin dose
     */
    async logDose(data: {
        type: string;
        units: number;
        timestamp?: string;
        notes?: string;
        mealId?: string;
    }): Promise<APIResponse<InsulinDose>> {
        try {
            return await api.post<InsulinDose>(API_ENDPOINTS.INSULIN, data);
        } catch (error) {
            logger.error('Log insulin dose error:', error);
            throw error;
        }
    }

    /**
     * Get insulin history
     */
    async getHistory(params?: {
        startDate?: string;
        endDate?: string;
        page?: number;
        limit?: number;
    }): Promise<APIResponse<PaginatedResponse<InsulinDose>>> {
        try {
            return await api.get<PaginatedResponse<InsulinDose>>(API_ENDPOINTS.INSULIN_HISTORY, {
                params,
            });
        } catch (error) {
            logger.error('Get insulin history error:', error);
            throw error;
        }
    }

    /**
     * Calculate insulin dose
     */
    async calculateDose(data: {
        currentGlucose: number;
        targetGlucose: number;
        carbs: number;
        carbsToInsulinRatio: number;
        correctionFactor: number;
    }): Promise<APIResponse<InsulinCalculation>> {
        try {
            return await api.post<InsulinCalculation>(API_ENDPOINTS.INSULIN_CALCULATOR, data);
        } catch (error) {
            logger.error('Calculate insulin dose error:', error);
            throw error;
        }
    }
}

export default new InsulinService();
