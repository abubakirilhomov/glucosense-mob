import BackgroundService from 'react-native-background-actions';
import { glucoseService } from '@/services/api';
import { getDatabase } from '@/database';
import { GlucoseReadingSchema } from '@/database/schemas';
import notificationService from '@/notifications';
import { shouldTriggerAlert, getGlucoseLevel } from '@/utils/glucose';
import { logger, glucoseThresholds } from '@/utils/config';
import ENV from '@/utils/config';

/**
 * Background Sync Service
 */
class BackgroundSyncService {
    private isRunning = false;

    /**
     * Start background sync
     */
    async start(): Promise<void> {
        if (this.isRunning) {
            logger.warn('Background sync already running');
            return;
        }

        const taskOptions = {
            taskName: 'GlucoSense Glucose Sync',
            taskTitle: 'Monitoring Glucose',
            taskDesc: 'Syncing glucose data in background',
            taskIcon: {
                name: 'ic_launcher',
                type: 'mipmap',
            },
            color: '#2196f3',
            linkingURI: 'glucosense://glucose',
            parameters: {
                delay: ENV.GLUCOSE_SYNC_INTERVAL,
            },
        };

        try {
            await BackgroundService.start(this.syncTask, taskOptions);
            this.isRunning = true;
            logger.log('Background sync started');
        } catch (error) {
            logger.error('Failed to start background sync:', error);
        }
    }

    /**
     * Stop background sync
     */
    async stop(): Promise<void> {
        try {
            await BackgroundService.stop();
            this.isRunning = false;
            logger.log('Background sync stopped');
        } catch (error) {
            logger.error('Failed to stop background sync:', error);
        }
    }

    /**
     * Check if service is running
     */
    async isServiceRunning(): Promise<boolean> {
        try {
            return await BackgroundService.isRunning();
        } catch (error) {
            return false;
        }
    }

    /**
     * Background sync task
     */
    private syncTask = async (taskData: any): Promise<void> => {
        logger.log('Background sync task started');

        // Run indefinitely
        await new Promise(async () => {
            while (BackgroundService.isRunning()) {
                try {
                    // Fetch current glucose
                    await this.syncGlucose();

                    // Wait for next sync interval
                    await this.sleep(taskData.parameters.delay);
                } catch (error) {
                    logger.error('Background sync error:', error);
                    await this.sleep(60000); // Retry after 1 minute on error
                }
            }
        });
    };

    /**
     * Sync glucose data
     */
    private async syncGlucose(): Promise<void> {
        try {
            logger.log('Syncing glucose data...');

            // Fetch current glucose from API
            const response = await glucoseService.getCurrentGlucose();

            if (response.data) {
                const reading = response.data;

                // Save to local database
                await this.saveGlucoseToLocal(reading);

                // Check for alerts
                await this.checkAndTriggerAlerts(reading);

                logger.log('Glucose synced successfully:', reading.value);
            }
        } catch (error) {
            logger.error('Failed to sync glucose:', error);
            // Continue running even on API errors (offline support)
        }
    }

    /**
     * Save glucose reading to local database
     */
    private async saveGlucoseToLocal(reading: any): Promise<void> {
        try {
            const realm = getDatabase();

            realm.write(() => {
                realm.create('GlucoseReading', {
                    _id: new Realm.BSON.ObjectId(),
                    readingId: reading.id,
                    userId: reading.userId,
                    value: reading.value,
                    unit: reading.unit,
                    timestamp: new Date(reading.timestamp),
                    trend: reading.trend,
                    level: reading.level,
                    source: reading.source,
                    deviceId: reading.deviceId,
                    synced: true,
                    createdAt: new Date(),
                });
            });

            logger.log('Glucose reading saved to local database');
        } catch (error) {
            logger.error('Failed to save glucose to local database:', error);
        }
    }

    /**
     * Check and trigger alerts if needed
     */
    private async checkAndTriggerAlerts(reading: any): Promise<void> {
        try {
            // Get previous reading for trend analysis
            const realm = getDatabase();
            const previousReadings = realm
                .objects<GlucoseReadingSchema>('GlucoseReading')
                .sorted('timestamp', true);

            const previousValue =
                previousReadings.length > 1 ? previousReadings[1].value : undefined;

            // Check if should trigger alert
            const { shouldAlert, type } = shouldTriggerAlert(reading.value, previousValue);

            if (shouldAlert && type) {
                await notificationService.displayGlucoseAlert(type, reading.value, reading.unit);
            }
        } catch (error) {
            logger.error('Failed to check alerts:', error);
        }
    }

    /**
     * Sleep utility
     */
    private sleep(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

export default new BackgroundSyncService();
