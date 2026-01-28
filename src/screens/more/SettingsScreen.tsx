import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Switch, Divider } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@/store';
import { toggleDarkMode, updateSettings } from '@/store/slices/settingsSlice';
import { spacing, colors } from '@/theme';

/**
 * Settings Screen
 */
const SettingsScreen: React.FC = () => {
    const dispatch = useAppDispatch();
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const settings = useAppSelector(state => state.settings.settings);
    const theme = isDarkMode ? colors.dark : colors.light;

    const handleToggleDarkMode = () => {
        dispatch(toggleDarkMode());
    };

    const handleToggleNotifications = () => {
        dispatch(
            updateSettings({
                notifications: {
                    ...settings.notifications,
                    enabled: !settings.notifications.enabled,
                },
            }),
        );
    };

    const handleToggleSync = () => {
        dispatch(
            updateSettings({
                sync: {
                    ...settings.sync,
                    enabled: !settings.sync.enabled,
                },
            }),
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView>
                <List.Section>
                    <List.Subheader>Appearance</List.Subheader>
                    <List.Item
                        title="Dark Mode"
                        right={() => <Switch value={isDarkMode} onValueChange={handleToggleDarkMode} />}
                    />
                </List.Section>

                <Divider />

                <List.Section>
                    <List.Subheader>Units</List.Subheader>
                    <List.Item
                        title="Glucose Units"
                        description={settings.units === 'mgdl' ? 'mg/dL' : 'mmol/L'}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                </List.Section>

                <Divider />

                <List.Section>
                    <List.Subheader>Notifications</List.Subheader>
                    <List.Item
                        title="Enable Notifications"
                        right={() => (
                            <Switch
                                value={settings.notifications.enabled}
                                onValueChange={handleToggleNotifications}
                            />
                        )}
                    />
                    <List.Item
                        title="Critical Low Alert"
                        description={`${settings.notifications.criticalLow.threshold} ${settings.units}`}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                    <List.Item
                        title="Low Alert"
                        description={`${settings.notifications.low.threshold} ${settings.units}`}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                    <List.Item
                        title="High Alert"
                        description={`${settings.notifications.high.threshold} ${settings.units}`}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                </List.Section>

                <Divider />

                <List.Section>
                    <List.Subheader>Data & Sync</List.Subheader>
                    <List.Item
                        title="Background Sync"
                        description={`Every ${settings.sync.frequency} minutes`}
                        right={() => (
                            <Switch value={settings.sync.enabled} onValueChange={handleToggleSync} />
                        )}
                    />
                </List.Section>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default SettingsScreen;
