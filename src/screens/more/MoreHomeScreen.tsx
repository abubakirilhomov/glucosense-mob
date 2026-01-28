import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '@/store';
import { spacing, colors } from '@/theme';

/**
 * More Home Screen
 * Navigation hub for settings, profile, reports, etc.
 */
const MoreHomeScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <List.Section>
                    <List.Item
                        title="Profile"
                        description="Manage your profile"
                        left={props => <List.Icon {...props} icon="account" />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                        onPress={() => navigation.navigate('Profile')}
                        style={[styles.listItem, { backgroundColor: theme.surface }]}
                    />

                    <List.Item
                        title="Settings"
                        description="App preferences and thresholds"
                        left={props => <List.Icon {...props} icon="cog" />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                        onPress={() => navigation.navigate('Settings')}
                        style={[styles.listItem, { backgroundColor: theme.surface }]}
                    />

                    <List.Item
                        title="Reports"
                        description="Export and share data"
                        left={props => <List.Icon {...props} icon="file-document" />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                        onPress={() => navigation.navigate('Reports')}
                        style={[styles.listItem, { backgroundColor: theme.surface }]}
                    />

                    <List.Item
                        title="Help & Support"
                        description="Get help and feedback"
                        left={props => <List.Icon {...props} icon="help-circle" />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                        onPress={() => navigation.navigate('Help')}
                        style={[styles.listItem, { backgroundColor: theme.surface }]}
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
    content: {
        padding: spacing.md,
    },
    listItem: {
        marginBottom: spacing.sm,
        borderRadius: 8,
    },
});

export default MoreHomeScreen;
