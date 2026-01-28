import notifee, {
    AndroidImportance,
    AndroidCategory,
    EventType,
    Notification,
} from '@notifee/react-native';
import { logger } from '@/utils/config';
import type { NotificationType } from '@/types';

/**
 * Notification Service
 */
class NotificationService {
    private channelIds = {
        criticalLow: 'critical-low-channel',
        low: 'low-channel',
        high: 'high-channel',
        veryHigh: 'very-high-channel',
        rapidChange: 'rapid-change-channel',
        reminders: 'reminders-channel',
    };

    /**
     * Initialize notification channels (Android)
     */
    async initialize(): Promise<void> {
        try {
            logger.log('Initializing notification service...');

            // Request permissions
            await notifee.requestPermission();

            // Create channels
            await this.createChannels();

            // Set up background event handler
            this.setupBackgroundHandler();

            logger.log('Notification service initialized');
        } catch (error) {
            logger.error('Failed to initialize notification service:', error);
        }
    }

    /**
     * Create notification channels
     */
    private async createChannels(): Promise<void> {
        // Critical Low Channel
        await notifee.createChannel({
            id: this.channelIds.criticalLow,
            name: 'Critical Low Glucose',
            importance: AndroidImportance.HIGH,
            sound: 'urgent',
            vibration: true,
            vibrationPattern: [300, 500, 300, 500],
        });

        // Low Channel
        await notifee.createChannel({
            id: this.channelIds.low,
            name: 'Low Glucose',
            importance: AndroidImportance.HIGH,
            sound: 'alert',
            vibration: true,
        });

        // High Channel
        await notifee.createChannel({
            id: this.channelIds.high,
            name: 'High Glucose',
            importance: AndroidImportance.HIGH,
            sound: 'alert',
            vibration: true,
        });

        // Very High Channel
        await notifee.createChannel({
            id: this.channelIds.veryHigh,
            name: 'Very High Glucose',
            importance: AndroidImportance.HIGH,
            sound: 'urgent',
            vibration: true,
        });

        // Rapid Change Channel
        await notifee.createChannel({
            id: this.channelIds.rapidChange,
            name: 'Rapid Glucose Change',
            importance: AndroidImportance.HIGH,
            sound: 'alert',
            vibration: true,
        });

        // Reminders Channel
        await notifee.createChannel({
            id: this.channelIds.reminders,
            name: 'Reminders',
            importance: AndroidImportance.DEFAULT,
            sound: 'default',
        });

        logger.log('Notification channels created');
    }

    /**
     * Display glucose alert notification
     */
    async displayGlucoseAlert(
        type: NotificationType,
        value: number,
        unit: string,
    ): Promise<void> {
        try {
            const notification = this.buildGlucoseNotification(type, value, unit);
            await notifee.displayNotification(notification);
            logger.log(`Glucose alert displayed: ${type}`);
        } catch (error) {
            logger.error('Failed to display glucose alert:', error);
        }
    }

    /**
     * Build glucose notification
     */
    private buildGlucoseNotification(
        type: NotificationType,
        value: number,
        unit: string,
    ): Notification {
        const formattedValue = `${value} ${unit}`;

        switch (type) {
            case 'critical-low':
                return {
                    title: '⚠️ CRITICAL LOW GLUCOSE',
                    body: `Your glucose is ${formattedValue}. Take action immediately!`,
                    android: {
                        channelId: this.channelIds.criticalLow,
                        importance: AndroidImportance.HIGH,
                        category: AndroidCategory.ALARM,
                        pressAction: {
                            id: 'default',
                            launchActivity: 'default',
                        },
                        sound: 'urgent',
                        vibrationPattern: [300, 500, 300, 500],
                    },
                    ios: {
                        sound: 'urgent.wav',
                        critical: true,
                        criticalVolume: 1.0,
                    },
                };

            case 'low':
                return {
                    title: '⚠️ Low Glucose',
                    body: `Your glucose is ${formattedValue}. Consider having a snack.`,
                    android: {
                        channelId: this.channelIds.low,
                        importance: AndroidImportance.HIGH,
                        pressAction: {
                            id: 'default',
                        },
                    },
                };

            case 'high':
                return {
                    title: '⚠️ High Glucose',
                    body: `Your glucose is ${formattedValue}. Check your levels.`,
                    android: {
                        channelId: this.channelIds.high,
                        importance: AndroidImportance.HIGH,
                        pressAction: {
                            id: 'default',
                        },
                    },
                };

            case 'very-high':
                return {
                    title: '⚠️ VERY HIGH GLUCOSE',
                    body: `Your glucose is ${formattedValue}. Take action!`,
                    android: {
                        channelId: this.channelIds.veryHigh,
                        importance: AndroidImportance.HIGH,
                        category: AndroidCategory.ALARM,
                        pressAction: {
                            id: 'default',
                        },
                        sound: 'urgent',
                    },
                };

            case 'rapid-rise':
                return {
                    title: '📈 Rapid Glucose Rise',
                    body: `Your glucose is rising rapidly: ${formattedValue}`,
                    android: {
                        channelId: this.channelIds.rapidChange,
                        importance: AndroidImportance.HIGH,
                        pressAction: {
                            id: 'default',
                        },
                    },
                };

            case 'rapid-fall':
                return {
                    title: '📉 Rapid Glucose Fall',
                    body: `Your glucose is falling rapidly: ${formattedValue}`,
                    android: {
                        channelId: this.channelIds.rapidChange,
                        importance: AndroidImportance.HIGH,
                        pressAction: {
                            id: 'default',
                        },
                    },
                };

            default:
                return {
                    title: 'Glucose Alert',
                    body: `Your glucose is ${formattedValue}`,
                    android: {
                        channelId: this.channelIds.reminders,
                        pressAction: {
                            id: 'default',
                        },
                    },
                };
        }
    }

    /**
     * Cancel all notifications
     */
    async cancelAll(): Promise<void> {
        try {
            await notifee.cancelAllNotifications();
            logger.log('All notifications cancelled');
        } catch (error) {
            logger.error('Failed to cancel notifications:', error);
        }
    }

    /**
     * Cancel notification by ID
     */
    async cancel(notificationId: string): Promise<void> {
        try {
            await notifee.cancelNotification(notificationId);
        } catch (error) {
            logger.error('Failed to cancel notification:', error);
        }
    }

    /**
     * Setup background event handler
     */
    private setupBackgroundHandler(): void {
        notifee.onBackgroundEvent(async ({ type, detail }) => {
            logger.log('Background notification event:', type);

            if (type === EventType.PRESS) {
                // Handle notification press
                logger.log('Notification pressed:', detail.notification);
            }
        });
    }
}

export default new NotificationService();
