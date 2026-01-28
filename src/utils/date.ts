import { format, formatDistanceToNow, isAfter, isBefore, parseISO } from 'date-fns';

/**
 * Formats date to readable string
 */
export const formatDate = (date: string | Date, formatStr = 'MMM dd, yyyy'): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
};

/**
 * Formats time to readable string
 */
export const formatTime = (date: string | Date, formatStr = 'hh:mm a'): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
};

/**
 * Formats datetime to readable string
 */
export const formatDateTime = (
    date: string | Date,
    formatStr = 'MMM dd, yyyy hh:mm a',
): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
};

/**
 * Gets relative time (e.g., "5 minutes ago")
 */
export const getRelativeTime = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return formatDistanceToNow(dateObj, { addSuffix: true });
};

/**
 * Checks if time is in quiet hours
 */
export const isInQuietHours = (
    currentTime: Date,
    quietHoursStart: string,
    quietHoursEnd: string,
): boolean => {
    const [startHour, startMinute] = quietHoursStart.split(':').map(Number);
    const [endHour, endMinute] = quietHoursEnd.split(':').map(Number);

    const start = new Date(currentTime);
    start.setHours(startHour, startMinute, 0, 0);

    const end = new Date(currentTime);
    end.setHours(endHour, endMinute, 0, 0);

    // Handle overnight quiet hours (e.g., 22:00 - 07:00)
    if (isAfter(start, end)) {
        return isAfter(currentTime, start) || isBefore(currentTime, end);
    }

    return isAfter(currentTime, start) && isBefore(currentTime, end);
};

/**
 * Gets start of day
 */
export const getStartOfDay = (date: Date = new Date()): Date => {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    return start;
};

/**
 * Gets end of day
 */
export const getEndOfDay = (date: Date = new Date()): Date => {
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);
    return end;
};

/**
 * Gets date X days ago
 */
export const getDaysAgo = (days: number): Date => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date;
};
