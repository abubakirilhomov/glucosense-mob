import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import DashboardScreen from '@/screens/main/DashboardScreen';
import GlucoseGraphScreen from '@/screens/main/GlucoseGraphScreen';
import LogbookNavigator from './LogbookNavigator';
import InsightsScreen from '@/screens/main/InsightsScreen';
import MoreNavigator from './MoreNavigator';
import { useAppSelector } from '@/store';
import { colors } from '@/theme';
import type { MainTabParamList } from '@/types';

const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Main Navigator (Bottom Tabs)
 */
const MainNavigator: React.FC = () => {
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: theme.primary,
                tabBarInactiveTintColor: theme.textSecondary,
                tabBarStyle: {
                    backgroundColor: theme.background,
                    borderTopColor: theme.border,
                },
            }}>
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarLabel: 'Dashboard',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="view-dashboard" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="GlucoseGraph"
                component={GlucoseGraphScreen}
                options={{
                    tabBarLabel: 'Graph',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="chart-line" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Logbook"
                component={LogbookNavigator}
                options={{
                    tabBarLabel: 'Logbook',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="book-open-variant" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Insights"
                component={InsightsScreen}
                options={{
                    tabBarLabel: 'Insights',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="lightbulb-on" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="More"
                component={MoreNavigator}
                options={{
                    tabBarLabel: 'More',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="menu" color={color} size={size} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export default MainNavigator;
