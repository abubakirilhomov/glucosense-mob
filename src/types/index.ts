// Global Type Definitions

// ============= API Types =============
export interface APIResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

// ============= Auth Types =============
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    avatar?: string;
    dateOfBirth?: string;
    diabetesType?: 'type1' | 'type2' | 'gestational' | 'other';
    diagnosisDate?: string;
    units: 'mgdl' | 'mmol';
    createdAt: string;
    updatedAt: string;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

export interface AuthState {
    user: User | null;
    tokens: AuthTokens | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

// ============= Glucose Types =============
export type GlucoseTrend =
    | 'rapid-rise'
    | 'rise'
    | 'slight-rise'
    | 'stable'
    | 'slight-fall'
    | 'fall'
    | 'rapid-fall';

export type GlucoseLevel = 'critical-low' | 'low' | 'normal' | 'high' | 'very-high';

export interface GlucoseReading {
    id: string;
    value: number;
    unit: 'mgdl' | 'mmol';
    timestamp: string;
    trend?: GlucoseTrend;
    level: GlucoseLevel;
    source: 'cgm' | 'manual' | 'meter';
    deviceId?: string;
    userId: string;
}

export interface GlucoseStatistics {
    average: number;
    min: number;
    max: number;
    stdDev: number;
    timeInRange: {
        veryLow: number;
        low: number;
        target: number;
        high: number;
        veryHigh: number;
    };
    a1cEstimate: number;
    gmi: number;
    cv: number;
}

export interface GlucosePattern {
    type: 'low' | 'high' | 'spike' | 'drop';
    timeOfDay: string;
    frequency: number;
    description: string;
}

// ============= Meal Types =============
export interface Meal {
    id: string;
    userId: string;
    name: string;
    carbs: number;
    protein?: number;
    fat?: number;
    calories?: number;
    photoUrl?: string;
    timestamp: string;
    notes?: string;
    createdAt: string;
}

export interface MealAnalysis {
    name: string;
    carbs: number;
    protein: number;
    fat: number;
    calories: number;
    confidence: number;
}

// ============= Insulin Types =============
export type InsulinType = 'rapid' | 'short' | 'intermediate' | 'long' | 'premixed';

export interface InsulinDose {
    id: string;
    userId: string;
    type: InsulinType;
    units: number;
    timestamp: string;
    notes?: string;
    mealId?: string;
    createdAt: string;
}

export interface InsulinCalculation {
    recommendedDose: number;
    correctionDose: number;
    mealDose: number;
    currentGlucose: number;
    targetGlucose: number;
    carbsToInsulinRatio: number;
    correctionFactor: number;
}

// ============= Activity Types =============
export type ActivityType = 'walking' | 'running' | 'cycling' | 'swimming' | 'gym' | 'other';
export type ActivityIntensity = 'light' | 'moderate' | 'vigorous';

export interface Activity {
    id: string;
    userId: string;
    type: ActivityType;
    intensity: ActivityIntensity;
    duration: number; // minutes
    timestamp: string;
    notes?: string;
    createdAt: string;
}

// ============= Insights Types =============
export interface DailyInsight {
    date: string;
    summary: string;
    glucose: {
        average: number;
        timeInRange: number;
        episodes: {
            low: number;
            high: number;
        };
    };
    meals: number;
    insulin: number;
    activity: number;
    recommendations: string[];
}

export interface WeeklyInsight extends DailyInsight {
    trends: {
        glucose: 'improving' | 'stable' | 'declining';
        timeInRange: 'improving' | 'stable' | 'declining';
    };
    patterns: GlucosePattern[];
}

// ============= Notification Types =============
export type NotificationType =
    | 'critical-low'
    | 'low'
    | 'high'
    | 'very-high'
    | 'rapid-rise'
    | 'rapid-fall'
    | 'reminder';

export interface NotificationSettings {
    enabled: boolean;
    criticalLow: {
        enabled: boolean;
        threshold: number;
        sound: string;
    };
    low: {
        enabled: boolean;
        threshold: number;
        sound: string;
    };
    high: {
        enabled: boolean;
        threshold: number;
        sound: string;
    };
    veryHigh: {
        enabled: boolean;
        threshold: number;
        sound: string;
    };
    rapidRise: {
        enabled: boolean;
        threshold: number;
    };
    rapidFall: {
        enabled: boolean;
        threshold: number;
    };
    quietHours: {
        enabled: boolean;
        start: string; // HH:mm
        end: string; // HH:mm
    };
    snooze: {
        duration: number; // minutes
    };
}

// ============= Settings Types =============
export interface UserSettings {
    units: 'mgdl' | 'mmol';
    glucoseThresholds: {
        criticalLow: number;
        low: number;
        targetMin: number;
        targetMax: number;
        high: number;
        veryHigh: number;
    };
    notifications: NotificationSettings;
    sync: {
        enabled: boolean;
        frequency: number; // minutes
    };
    privacy: {
        requireBiometrics: boolean;
        autoLockTimeout: number; // seconds
    };
}

// ============= Navigation Types =============
export type RootStackParamList = {
    Auth: undefined;
    Main: undefined;
    Login: undefined;
    Register: undefined;
    ForgotPassword: undefined;
};

export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
    ForgotPassword: undefined;
};

export type MainTabParamList = {
    Dashboard: undefined;
    GlucoseGraph: undefined;
    Logbook: undefined;
    Insights: undefined;
    More: undefined;
};

export type LogbookStackParamList = {
    LogbookHome: undefined;
    AddMeal: undefined;
    AddInsulin: undefined;
    AddActivity: undefined;
    MealDetail: { id: string };
};

export type MoreStackParamList = {
    MoreHome: undefined;
    Profile: undefined;
    Settings: undefined;
    Reports: undefined;
    Help: undefined;
};

// ============= Error Types =============
export interface APIError {
    message: string;
    code?: string;
    status?: number;
    details?: any;
}

// ============= Utility Types =============
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

// ============= Database Types =============
export interface SyncQueueItem {
    id: string;
    type: 'create' | 'update' | 'delete';
    entity: 'glucose' | 'meal' | 'insulin' | 'activity';
    data: any;
    timestamp: string;
    retries: number;
}

export interface OfflineData {
    lastSync: string;
    pendingSync: number;
    queueItems: SyncQueueItem[];
}
