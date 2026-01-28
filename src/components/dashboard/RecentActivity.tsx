import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, List } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppSelector } from '@/store';
import { spacing, colors } from '@/theme';
import { formatTime } from '@/utils/date';

/**
 * Recent Activity Component
 * Mock data for demonstration - replace with actual data from Redux/API
 */
const RecentActivity: React.FC = () => {
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    // Mock recent activities
    const activities = [
        {
            id: '1',
            type: 'meal',
            title: 'Breakfast - Oatmeal',
            subtitle: '45g carbs',
            time: new Date(Date.now() - 3600000).toISOString(),
            icon: 'food-apple',
            color: '#4caf50',
        },
        {
            id: '2',
            type: 'insulin',
            title: 'Rapid Insulin',
            subtitle: '8 units',
            time: new Date(Date.now() - 7200000).toISOString(),
            icon: 'needle',
            color: '#2196f3',
        },
        {
            id: '3',
            type: 'activity',
            title: 'Morning Walk',
            subtitle: '30 minutes',
            time: new Date(Date.now() - 10800000).toISOString(),
            icon: 'walk',
            color: '#ff9800',
        },
    ];

    return (
        <View style={styles.container}>
            <Text variant="titleMedium" style={[styles.title, { color: theme.text }]}>
                Recent Activity
            </Text>
            <View style={[styles.list, { backgroundColor: theme.surface }]}>
                {activities.map(activity => (
                    <List.Item
                        key={activity.id}
                        title={activity.title}
                        description={activity.subtitle}
                        left={props => (
                            <View style={[styles.iconContainer, { backgroundColor: activity.color }]}>
                                <MaterialCommunityIcons name={activity.icon} size={20} color="#fff" />
                            </View>
                        )}
                        right={props => (
                            <Text variant="bodySmall" style={{ color: theme.textSecondary }}>
                                {formatTime(activity.time)}
                            </Text>
                        )}
                        style={[styles.listItem, { borderBottomColor: theme.border }]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.lg,
    },
    title: {
        marginBottom: spacing.md,
        fontWeight: '600',
    },
    list: {
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 2,
    },
    listItem: {
        paddingVertical: spacing.sm,
        borderBottomWidth: 1,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: spacing.md,
    },
});

export default RecentActivity;
