import { api } from './client';
import { API_ENDPOINTS, logger } from '@/utils/config';
import type {
    GlucoseReading,
    GlucoseStatistics,
    GlucosePattern,
    PaginatedResponse,
    APIResponse,
} from '@/types';

/**
 * Glucose Service
 */
class GlucoseService {
    /**
     * Get current glucose reading
     */
    async getCurrentGlucose(): Promise<APIResponse<GlucoseReading>> {
        try {
            return await api.get<GlucoseReading>(API_ENDPOINTS.GLUCOSE_CURRENT);
        } catch (error) {
            logger.error('Get current glucose error:', error);
            throw error;
        }
    }

    /**
     * Get glucose history
     */
    async getGlucoseHistory(params: {
        startDate?: string;
        endDate?: string;
        page?: number;
        limit?: number;
    }): Promise<APIResponse<PaginatedResponse<GlucoseReading>>> {
        try {
            return await api.get<PaginatedResponse<GlucoseReading>>(
                API_ENDPOINTS.GLUCOSE_HISTORY,
                { params },
            );
        } catch (error) {
            logger.error('Get glucose history error:', error);
            throw error;
        }
    }

    /**
     * Add manual glucose entry
     */
    async addManualEntry(data: {
        value: number;
        unit: 'mgdl' | 'mmol';
        timestamp?: string;
        notes?: string;
    }): Promise<APIResponse<GlucoseReading>> {
        try {
            return await api.post<GlucoseReading>(API_ENDPOINTS.GLUCOSE_MANUAL, data);
        } catch (error) {
            logger.error('Add manual glucose entry error:', error);
            throw error;
        }
    }

    /**
     * Get glucose statistics
     */
    async getStatistics(params: {
        startDate: string;
        endDate: string;
    }): Promise<APIResponse<GlucoseStatistics>> {
        try {
            return await api.get<GlucoseStatistics>(API_ENDPOINTS.GLUCOSE_STATISTICS, {
                params,
            });
        } catch (error) {
            logger.error('Get glucose statistics error:', error);
            throw error;
        }
    }

    /**
     * Get glucose patterns
     */
    async getPatterns(params: {
        startDate: string;
        endDate: string;
    }): Promise<APIResponse<GlucosePattern[]>> {
        try {
            return await api.get<GlucosePattern[]>(API_ENDPOINTS.GLUCOSE_PATTERNS, {
                params,
            });
        } catch (error) {
            logger.error('Get glucose patterns error:', error);
            throw error;
        }
    }
}

export default new GlucoseService();
