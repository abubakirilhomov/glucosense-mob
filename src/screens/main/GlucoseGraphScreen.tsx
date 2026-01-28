import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, SegmentedButtons, ActivityIndicator, Surface } from 'react-native-paper';
import { VictoryLine, VictoryChart, VictoryAxis, VictoryArea, VictoryScatter } from 'victory-native';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchGlucoseHistory } from '@/store/slices/glucoseSlice';
import { spacing, colors } from '@/theme';
import { getDaysAgo } from '@/utils/date';
import { formatGlucoseValue } from '@/utils/glucose';

const screenWidth = Dimensions.get('window').width;

/**
 * Glucose Graph Screen
 */
const GlucoseGraphScreen: React.FC = () => {
    const dispatch = useAppDispatch();
    const { readings, isLoading } = useAppSelector(state => state.glucose);
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const userSettings = useAppSelector(state => state.settings.settings);

    const [timeRange, setTimeRange] = useState('24h');

    const theme = isDarkMode ? colors.dark : colors.light;

    useEffect(() => {
        loadData();
    }, [timeRange]);

    const loadData = async () => {
        const endDate = new Date().toISOString();
        let startDate;

        switch (timeRange) {
            case '3h':
                startDate = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString();
                break;
            case '6h':
                startDate = new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString();
                break;
            case '12h':
                startDate = new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString();
                break;
            case '24h':
                startDate = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
                break;
            case '7d':
                startDate = getDaysAgo(7).toISOString();
                break;
            case '30d':
                startDate = getDaysAgo(30).toISOString();
                break;
            default:
                startDate = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
        }

        await dispatch(fetchGlucoseHistory({ startDate, endDate, limit: 288 })); // Max 1 reading per 5 min for 24h
    };

    // Prepare chart data
    const chartData = readings.map((reading, index) => ({
        x: new Date(reading.timestamp).getTime(),
        y: reading.value,
        level: reading.level,
    }));

    const targetMin = userSettings.glucoseThresholds.targetMin;
    const targetMax = userSettings.glucoseThresholds.targetMax;

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <Text variant="headlineSmall" style={[styles.title, { color: theme.text }]}>
                    Glucose Graph
                </Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Time Range Selector */}
                <SegmentedButtons
                    value={timeRange}
                    onValueChange={setTimeRange}
                    buttons={[
                        { value: '3h', label: '3H' },
                        { value: '6h', label: '6H' },
                        { value: '12h', label: '12H' },
                        { value: '24h', label: '24H' },
                        { value: '7d', label: '7D' },
                        { value: '30d', label: '30D' },
                    ]}
                    style={styles.segmentedButtons}
                />

                {/* Chart */}
                <Surface style={[styles.chartContainer, { backgroundColor: theme.surface }]} elevation={2}>
                    {isLoading ? (
                        <View style={styles.loading}>
                            <ActivityIndicator size="large" />
                        </View>
                    ) : chartData.length > 0 ? (
                        <VictoryChart
                            width={screenWidth - spacing.lg * 2}
                            height={300}
                            padding={{ top: 20, bottom: 60, left: 60, right: 20 }}>
                            {/* Target Range Area */}
                            <VictoryArea
                                data={[
                                    { x: chartData[0]?.x || 0, y: targetMax },
                                    { x: chartData[chartData.length - 1]?.x || 0, y: targetMax },
                                ]}
                                y0={() => targetMin}
                                style={{
                                    data: {
                                        fill: theme.glucose.targetRange,
                                        opacity: 0.3,
                                    },
                                }}
                            />

                            {/* X Axis */}
                            <VictoryAxis
                                dependentAxis={false}
                                tickFormat={t => new Date(t).toLocaleTimeString([], { hour: '2-digit' })}
                                style={{
                                    axis: { stroke: theme.border },
                                    ticks: { stroke: theme.border },
                                    tickLabels: { fill: theme.textSecondary, fontSize: 10 },
                                }}
                            />

                            {/* Y Axis */}
                            <VictoryAxis
                                dependentAxis
                                tickFormat={t => Math.round(t).toString()}
                                style={{
                                    axis: { stroke: theme.border },
                                    ticks: { stroke: theme.border },
                                    tickLabels: { fill: theme.textSecondary, fontSize: 10 },
                                    grid: { stroke: theme.border, strokeDasharray: '5,5' },
                                }}
                            />

                            {/* Glucose Line */}
                            <VictoryLine
                                data={chartData}
                                style={{
                                    data: {
                                        stroke: theme.primary,
                                        strokeWidth: 2,
                                    },
                                }}
                            />

                            {/* Data Points */}
                            <VictoryScatter
                                data={chartData}
                                size={3}
                                style={{
                                    data: {
                                        fill: ({ datum }) => {
                                            switch (datum.level) {
                                                case 'critical-low':
                                                case 'very-high':
                                                    return theme.glucose.criticalLow;
                                                case 'low':
                                                case 'high':
                                                    return theme.glucose.low;
                                                default:
                                                    return theme.glucose.normal;
                                            }
                                        },
                                    },
                                }}
                            />
                        </VictoryChart>
                    ) : (
                        <View style={styles.noData}>
                            <Text variant="titleMedium" style={{ color: theme.text }}>
                                No Data Available
                            </Text>
                            <Text variant="bodyMedium" style={[styles.noDataText, { color: theme.textSecondary }]}>
                                No glucose readings for the selected time range
                            </Text>
                        </View>
                    )}
                </Surface>

                {/* Legend */}
                <View style={styles.legend}>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: theme.glucose.normal }]} />
                        <Text variant="bodySmall" style={{ color: theme.text }}>
                            Normal
                        </Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: theme.glucose.low }]} />
                        <Text variant="bodySmall" style={{ color: theme.text }}>
                            Low/High
                        </Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: theme.glucose.criticalLow }]} />
                        <Text variant="bodySmall" style={{ color: theme.text }}>
                            Critical
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: spacing.lg,
        paddingTop: spacing.xl,
    },
    title: {
        fontWeight: 'bold',
    },
    content: {
        padding: spacing.lg,
    },
    segmentedButtons: {
        marginBottom: spacing.lg,
    },
    chartContainer: {
        borderRadius: 16,
        padding: spacing.md,
        marginBottom: spacing.lg,
    },
    loading: {
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    noData: {
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    noDataText: {
        marginTop: spacing.sm,
        textAlign: 'center',
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: spacing.lg,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    legendDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
});

export default GlucoseGraphScreen;
