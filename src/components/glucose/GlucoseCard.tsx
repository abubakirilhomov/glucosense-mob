import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Surface } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppSelector } from '@/store';
import { spacing, colors, getGlucoseColor } from '@/theme';
import { formatGlucoseValue, getTrendArrow, getTrendDescription } from '@/utils/glucose';
import { getRelativeTime } from '@/utils/date';
import type { GlucoseReading } from '@/types';

interface GlucoseCardProps {
    reading: GlucoseReading;
}

/**
 * Glucose Display Card Component
 */
const GlucoseCard: React.FC<GlucoseCardProps> = ({ reading }) => {
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const userSettings = useAppSelector(state => state.settings.settings);

    const theme = isDarkMode ? colors.dark : colors.light;
    const glucoseColor = getGlucoseColor(reading.level, isDarkMode);
    const trendArrow = getTrendArrow(reading.trend);
    const trendDescription = getTrendDescription(reading.trend);
    const formattedValue = formatGlucoseValue(reading.value, userSettings.units);
    const relativeTime = getRelativeTime(reading.timestamp);

    return (
        <View style={styles.container}>
            {/* Main Glucose Value */}
            <View style={styles.mainSection}>
                <View style={styles.valueContainer}>
                    <Text variant="displayLarge" style={[styles.value, { color: glucoseColor }]}>
                        {formattedValue}
                    </Text>
                    <Text variant="headlineSmall" style={[styles.unit, { color: glucoseColor }]}>
                        {userSettings.units === 'mmol' ? 'mmol/L' : 'mg/dL'}
                    </Text>
                </View>

                {/* Trend Arrow */}
                {reading.trend && (
                    <Text variant="displayMedium" style={[styles.trend, { color: glucoseColor }]}>
                        {trendArrow}
                    </Text>
                )}
            </View>

            {/* Status Bar */}
            <View style={[styles.statusBar, { backgroundColor: glucoseColor }]}>
                <Text variant="labelLarge" style={styles.statusText}>
                    {reading.level.toUpperCase().replace('-', ' ')}
                </Text>
            </View>

            {/* Info Row */}
            <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                    <MaterialCommunityIcons
                        name="clock-outline"
                        size={16}
                        color={theme.textSecondary}
                    />
                    <Text variant="bodySmall" style={[styles.infoText, { color: theme.textSecondary }]}>
                        {relativeTime}
                    </Text>
                </View>

                {reading.trend && (
                    <View style={styles.infoItem}>
                        <MaterialCommunityIcons
                            name="trending-up"
                            size={16}
                            color={theme.textSecondary}
                        />
                        <Text variant="bodySmall" style={[styles.infoText, { color: theme.textSecondary }]}>
                            {trendDescription}
                        </Text>
                    </View>
                )}

                <View style={styles.infoItem}>
                    <MaterialCommunityIcons
                        name={
                            reading.source === 'cgm'
                                ? 'bluetooth'
                                : reading.source === 'manual'
                                    ? 'hand-pointing-right'
                                    : 'medical-bag'
                        }
                        size={16}
                        color={theme.textSecondary}
                    />
                    <Text variant="bodySmall" style={[styles.infoText, { color: theme.textSecondary }]}>
                        {reading.source.toUpperCase()}
                    </Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    mainSection: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.lg,
    },
    valueContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    value: {
        fontWeight: 'bold',
    },
    unit: {
        marginLeft: spacing.sm,
        fontWeight: '500',
    },
    trend: {
        marginLeft: spacing.md,
    },
    statusBar: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    statusText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: spacing.sm,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    infoText: {
        marginLeft: spacing.xs,
    },
});

export default GlucoseCard;
