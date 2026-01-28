import Realm from 'realm';
import { schemas } from './schemas';
import { logger } from '@/utils/config';

let realmInstance: Realm | null = null;

/**
 * Initialize Realm database
 */
export const initDatabase = async (): Promise<Realm> => {
    try {
        if (realmInstance) {
            return realmInstance;
        }

        logger.log('Initializing Realm database...');

        realmInstance = await Realm.open({
            schema: schemas,
            schemaVersion: 1,
            migration: (oldRealm: Realm, newRealm: Realm) => {
                // Handle migrations here if schema version changes
                logger.log('Running database migration...');
            },
        });

        logger.log('Realm database initialized successfully');
        return realmInstance;
    } catch (error) {
        logger.error('Failed to initialize Realm database:', error);
        throw error;
    }
};

/**
 * Get Realm instance
 */
export const getDatabase = (): Realm => {
    if (!realmInstance) {
        throw new Error('Database not initialized. Call initDatabase() first.');
    }
    return realmInstance;
};

/**
 * Close database connection
 */
export const closeDatabase = (): void => {
    if (realmInstance && !realmInstance.isClosed) {
        realmInstance.close();
        realmInstance = null;
        logger.log('Database closed');
    }
};

/**
 * Clear all data (for testing/logout)
 */
export const clearAllData = async (): Promise<void> => {
    try {
        const realm = getDatabase();
        realm.write(() => {
            realm.deleteAll();
        });
        logger.log('All data cleared from database');
    } catch (error) {
        logger.error('Error clearing database:', error);
        throw error;
    }
};

export default {
    initDatabase,
    getDatabase,
    closeDatabase,
    clearAllData,
};
