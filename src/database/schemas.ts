import Realm from 'realm';

/**
 * User Schema
 */
export class UserSchema extends Realm.Object<UserSchema> {
    _id!: Realm.BSON.ObjectId;
    userId!: string;
    email!: string;
    firstName!: string;
    lastName!: string;
    avatar?: string;
    dateOfBirth?: Date;
    diabetesType?: string;
    diagnosisDate?: Date;
    units!: string;
    createdAt!: Date;
    updatedAt!: Date;

    static schema: Realm.ObjectSchema = {
        name: 'User',
        primaryKey: '_id',
        properties: {
            _id: 'objectId',
            userId: 'string',
            email: 'string',
            firstName: 'string',
            lastName: 'string',
            avatar: 'string?',
            dateOfBirth: 'date?',
            diabetesType: 'string?',
            diagnosisDate: 'date?',
            units: { type: 'string', default: 'mgdl' },
            createdAt: { type: 'date', default: new Date() },
            updatedAt: { type: 'date', default: new Date() },
        },
    };
}

/**
 * Glucose Reading Schema
 */
export class GlucoseReadingSchema extends Realm.Object<GlucoseReadingSchema> {
    _id!: Realm.BSON.ObjectId;
    readingId!: string;
    userId!: string;
    value!: number;
    unit!: string;
    timestamp!: Date;
    trend?: string;
    level!: string;
    source!: string;
    deviceId?: string;
    synced!: boolean;
    createdAt!: Date;

    static schema: Realm.ObjectSchema = {
        name: 'GlucoseReading',
        primaryKey: '_id',
        properties: {
            _id: 'objectId',
            readingId: 'string',
            userId: 'string',
            value: 'double',
            unit: { type: 'string', default: 'mgdl' },
            timestamp: 'date',
            trend: 'string?',
            level: 'string',
            source: 'string',
            deviceId: 'string?',
            synced: { type: 'bool', default: false },
            createdAt: { type: 'date', default: new Date() },
        },
    };
}

/**
 * Meal Schema
 */
export class MealSchema extends Realm.Object<MealSchema> {
    _id!: Realm.BSON.ObjectId;
    mealId!: string;
    userId!: string;
    name!: string;
    carbs!: number;
    protein?: number;
    fat?: number;
    calories?: number;
    photoUrl?: string;
    timestamp!: Date;
    notes?: string;
    synced!: boolean;
    createdAt!: Date;

    static schema: Realm.ObjectSchema = {
        name: 'Meal',
        primaryKey: '_id',
        properties: {
            _id: 'objectId',
            mealId: 'string',
            userId: 'string',
            name: 'string',
            carbs: 'double',
            protein: 'double?',
            fat: 'double?',
            calories: 'double?',
            photoUrl: 'string?',
            timestamp: 'date',
            notes: 'string?',
            synced: { type: 'bool', default: false },
            createdAt: { type: 'date', default: new Date() },
        },
    };
}

/**
 * Insulin Dose Schema
 */
export class InsulinDoseSchema extends Realm.Object<InsulinDoseSchema> {
    _id!: Realm.BSON.ObjectId;
    doseId!: string;
    userId!: string;
    type!: string;
    units!: number;
    timestamp!: Date;
    notes?: string;
    mealId?: string;
    synced!: boolean;
    createdAt!: Date;

    static schema: Realm.ObjectSchema = {
        name: 'InsulinDose',
        primaryKey: '_id',
        properties: {
            _id: 'objectId',
            doseId: 'string',
            userId: 'string',
            type: 'string',
            units: 'double',
            timestamp: 'date',
            notes: 'string?',
            mealId: 'string?',
            synced: { type: 'bool', default: false },
            createdAt: { type: 'date', default: new Date() },
        },
    };
}

/**
 * Activity Schema
 */
export class ActivitySchema extends Realm.Object<ActivitySchema> {
    _id!: Realm.BSON.ObjectId;
    activityId!: string;
    userId!: string;
    type!: string;
    intensity!: string;
    duration!: number;
    timestamp!: Date;
    notes?: string;
    synced!: boolean;
    createdAt!: Date;

    static schema: Realm.ObjectSchema = {
        name: 'Activity',
        primaryKey: '_id',
        properties: {
            _id: 'objectId',
            activityId: 'string',
            userId: 'string',
            type: 'string',
            intensity: 'string',
            duration: 'int',
            timestamp: 'date',
            notes: 'string?',
            synced: { type: 'bool', default: false },
            createdAt: { type: 'date', default: new Date() },
        },
    };
}

/**
 * Sync Queue Schema
 */
export class SyncQueueSchema extends Realm.Object<SyncQueueSchema> {
    _id!: Realm.BSON.ObjectId;
    queueId!: string;
    type!: string;
    entity!: string;
    data!: string; // JSON string
    timestamp!: Date;
    retries!: number;
    createdAt!: Date;

    static schema: Realm.ObjectSchema = {
        name: 'SyncQueue',
        primaryKey: '_id',
        properties: {
            _id: 'objectId',
            queueId: 'string',
            type: 'string', // create, update, delete
            entity: 'string', // glucose, meal, insulin, activity
            data: 'string', // JSON stringified data
            timestamp: 'date',
            retries: { type: 'int', default: 0 },
            createdAt: { type: 'date', default: new Date() },
        },
    };
}

// Export all schemas
export const schemas = [
    UserSchema,
    GlucoseReadingSchema,
    MealSchema,
    InsulinDoseSchema,
    ActivitySchema,
    SyncQueueSchema,
];
