import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MoreHomeScreen from '@/screens/more/MoreHomeScreen';
import ProfileScreen from '@/screens/more/ProfileScreen';
import SettingsScreen from '@/screens/more/SettingsScreen';
import ReportsScreen from '@/screens/more/ReportsScreen';
import HelpScreen from '@/screens/more/HelpScreen';
import type { MoreStackParamList } from '@/types';

const Stack = createNativeStackNavigator<MoreStackParamList>();

/**
 * More Navigator (Stack)
 */
const MoreNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: true,
                animation: 'slide_from_right',
            }}>
            <Stack.Screen
                name="MoreHome"
                component={MoreHomeScreen}
                options={{ title: 'More' }}
            />
            <Stack.Screen
                name="Profile"
                component={ProfileScreen}
                options={{ title: 'Profile' }}
            />
            <Stack.Screen
                name="Settings"
                component={SettingsScreen}
                options={{ title: 'Settings' }}
            />
            <Stack.Screen
                name="Reports"
                component={ReportsScreen}
                options={{ title: 'Reports' }}
            />
            <Stack.Screen name="Help" component={HelpScreen} options={{ title: 'Help' }} />
        </Stack.Navigator>
    );
};

export default MoreNavigator;
