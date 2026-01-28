import type { GlucoseLevel, GlucoseTrend } from '@/types';
import { glucoseThresholds } from './config';

/**
 * Determines glucose level based on value
 */
export const getGlucoseLevel = (value: number): GlucoseLevel => {
    if (value < glucoseThresholds.criticalLow) {
        return 'critical-low';
    }
    if (value < glucoseThresholds.low) {
        return 'low';
    }
    if (value >= glucoseThresholds.veryHigh) {
        return 'very-high';
    }
    if (value >= glucoseThresholds.high) {
        return 'high';
    }
    return 'normal';
};

/**
 * Converts mg/dL to mmol/L
 */
export const mgdlToMmol = (mgdl: number): number => {
    return parseFloat((mgdl / 18.0).toFixed(1));
};

/**
 * Converts mmol/L to mg/dL
 */
export const mmolToMgdl = (mmol: number): number => {
    return Math.round(mmol * 18.0);
};

/**
 * Formats glucose value based on unit
 */
export const formatGlucoseValue = (value: number, unit: 'mgdl' | 'mmol'): string => {
    if (unit === 'mmol') {
        const mmol = mgdlToMmol(value);
        return mmol.toFixed(1);
    }
    return Math.round(value).toString();
};

/**
 * Gets trend arrow symbol
 */
export const getTrendArrow = (trend?: GlucoseTrend): string => {
    switch (trend) {
        case 'rapid-rise':
            return '⇈';
        case 'rise':
            return '↑';
        case 'slight-rise':
            return '↗';
        case 'stable':
            return '→';
        case 'slight-fall':
            return '↘';
        case 'fall':
            return '↓';
        case 'rapid-fall':
            return '⇊';
        default:
            return '•';
    }
};

/**
 * Gets trend description
 */
export const getTrendDescription = (trend?: GlucoseTrend): string => {
    switch (trend) {
        case 'rapid-rise':
            return 'Rising rapidly';
        case 'rise':
            return 'Rising';
        case 'slight-rise':
            return 'Rising slightly';
        case 'stable':
            return 'Stable';
        case 'slight-fall':
            return 'Falling slightly';
        case 'fall':
            return 'Falling';
        case 'rapid-fall':
            return 'Falling rapidly';
        default:
            return 'No trend data';
    }
};

/**
 * Calculates A1C estimate from average glucose
 */
export const calculateA1C = (averageGlucose: number): number => {
    // Formula: A1C = (average glucose + 46.7) / 28.7
    return parseFloat(((averageGlucose + 46.7) / 28.7).toFixed(1));
};

/**
 * Calculates GMI (Glucose Management Indicator)
 */
export const calculateGMI = (averageGlucose: number): number => {
    // Formula: GMI = 3.31 + (0.02392 × average glucose)
    return parseFloat((3.31 + 0.02392 * averageGlucose).toFixed(1));
};

/**
 * Calculates coefficient of variation
 */
export const calculateCV = (stdDev: number, average: number): number => {
    if (average === 0) {
        return 0;
    }
    return parseFloat(((stdDev / average) * 100).toFixed(1));
};

/**
 * Calculates time in range percentage
 */
export const calculateTimeInRange = (
    readings: { value: number }[],
    min: number,
    max: number,
): number => {
    if (readings.length === 0) {
        return 0;
    }

    const inRange = readings.filter(r => r.value >= min && r.value <= max).length;
    return parseFloat(((inRange / readings.length) * 100).toFixed(1));
};

/**
 * Determines if glucose reading should trigger alert
 */
export const shouldTriggerAlert = (
    value: number,
    previousValue?: number,
): {
    shouldAlert: boolean;
    type:
    | 'critical-low'
    | 'low'
    | 'high'
    | 'very-high'
    | 'rapid-rise'
    | 'rapid-fall'
    | null;
} => {
    const level = getGlucoseLevel(value);

    // Critical alerts
    if (level === 'critical-low') {
        return { shouldAlert: true, type: 'critical-low' };
    }

    if (level === 'very-high') {
        return { shouldAlert: true, type: 'very-high' };
    }

    // Level alerts
    if (level === 'low') {
        return { shouldAlert: true, type: 'low' };
    }

    if (level === 'high') {
        return { shouldAlert: true, type: 'high' };
    }

    // Rapid change alerts
    if (previousValue) {
        const change = value - previousValue;
        const changeRate = Math.abs(change);

        // Rapid rise (more than 30 mg/dL in 5 minutes)
        if (change > 30) {
            return { shouldAlert: true, type: 'rapid-rise' };
        }

        // Rapid fall (more than 30 mg/dL in 5 minutes)
        if (change < -30) {
            return { shouldAlert: true, type: 'rapid-fall' };
        }
    }

    return { shouldAlert: false, type: null };
};

/**
 * Gets glucose level color name
 */
export const getGlucoseLevelColorName = (level: GlucoseLevel): string => {
    switch (level) {
        case 'critical-low':
            return 'criticalLow';
        case 'low':
            return 'low';
        case 'normal':
            return 'normal';
        case 'high':
            return 'high';
        case 'very-high':
            return 'veryHigh';
        default:
            return 'normal';
    }
};
