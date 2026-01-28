import { api } from './client';
import { API_ENDPOINTS, logger } from '@/utils/config';
import type { Meal, MealAnalysis, PaginatedResponse, APIResponse } from '@/types';

/**
 * Meal Service
 */
class MealService {
    /**
     * Add meal
     */
    async addMeal(data: {
        name: string;
        carbs: number;
        protein?: number;
        fat?: number;
        calories?: number;
        photoUrl?: string;
        timestamp?: string;
        notes?: string;
    }): Promise<APIResponse<Meal>> {
        try {
            return await api.post<Meal>(API_ENDPOINTS.MEALS, data);
        } catch (error) {
            logger.error('Add meal error:', error);
            throw error;
        }
    }

    /**
     * Get meals
     */
    async getMeals(params?: {
        startDate?: string;
        endDate?: string;
        page?: number;
        limit?: number;
    }): Promise<APIResponse<PaginatedResponse<Meal>>> {
        try {
            return await api.get<PaginatedResponse<Meal>>(API_ENDPOINTS.MEALS, { params });
        } catch (error) {
            logger.error('Get meals error:', error);
            throw error;
        }
    }

    /**
     * Update meal
     */
    async updateMeal(id: string, data: Partial<Meal>): Promise<APIResponse<Meal>> {
        try {
            return await api.put<Meal>(API_ENDPOINTS.MEAL_BY_ID(id), data);
        } catch (error) {
            logger.error('Update meal error:', error);
            throw error;
        }
    }

    /**
     * Delete meal
     */
    async deleteMeal(id: string): Promise<APIResponse> {
        try {
            return await api.delete(API_ENDPOINTS.MEAL_BY_ID(id));
        } catch (error) {
            logger.error('Delete meal error:', error);
            throw error;
        }
    }

    /**
     * Analyze meal from photo
     */
    async analyzePhoto(formData: FormData): Promise<APIResponse<MealAnalysis>> {
        try {
            return await api.post<MealAnalysis>(API_ENDPOINTS.MEAL_PHOTO_ANALYSIS, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
        } catch (error) {
            logger.error('Analyze meal photo error:', error);
            throw error;
        }
    }
}

export default new MealService();
