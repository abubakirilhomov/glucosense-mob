import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LogbookHomeScreen from '@/screens/logbook/LogbookHomeScreen';
import AddMealScreen from '@/screens/logbook/AddMealScreen';
import AddInsulinScreen from '@/screens/logbook/AddInsulinScreen';
import AddActivityScreen from '@/screens/logbook/AddActivityScreen';
import type { LogbookStackParamList } from '@/types';

const Stack = createNativeStackNavigator<LogbookStackParamList>();

/**
 * Logbook Navigator (Stack)
 */
const LogbookNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: true,
                animation: 'slide_from_right',
            }}>
            <Stack.Screen
                name="LogbookHome"
                component={LogbookHomeScreen}
                options={{ title: 'Logbook' }}
            />
            <Stack.Screen
                name="AddMeal"
                component={AddMealScreen}
                options={{ title: 'Add Meal' }}
            />
            <Stack.Screen
                name="AddInsulin"
                component={AddInsulinScreen}
                options={{ title: 'Log Insulin' }}
            />
            <Stack.Screen
                name="AddActivity"
                component={AddActivityScreen}
                options={{ title: 'Log Activity' }}
            />
        </Stack.Navigator>
    );
};

export default LogbookNavigator;
