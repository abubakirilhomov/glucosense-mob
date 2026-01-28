import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Avatar, List, Button } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { spacing, colors } from '@/theme';

/**
 * Profile Screen
 */
const ProfileScreen: React.FC = () => {
    const dispatch = useAppDispatch();
    const user = useAppSelector(state => state.auth.user);
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.avatarSection}>
                    <Avatar.Text
                        size={80}
                        label={user?.firstName ? user.firstName[0] + (user.lastName?.[0] || '') : 'U'}
                        style={[styles.avatar, { backgroundColor: theme.primary }]}
                    />
                    <Text variant="headlineSmall" style={[styles.name, { color: theme.text }]}>
                        {user?.firstName} {user?.lastName}
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                        {user?.email}
                    </Text>
                </View>

                <List.Section>
                    <List.Item
                        title="Email"
                        description={user?.email}
                        left={props => <List.Icon {...props} icon="email" />}
                    />
                    <List.Item
                        title="Diabetes Type"
                        description={user?.diabetesType || 'Not set'}
                        left={props => <List.Icon {...props} icon="medical-bag" />}
                    />
                    <List.Item
                        title="Units"
                        description={user?.units === 'mgdl' ? 'mg/dL' : 'mmol/L'}
                        left={props => <List.Icon {...props} icon="chart-line" />}
                    />
                </List.Section>

                <Button
                    mode="contained"
                    onPress={handleLogout}
                    style={styles.logoutButton}
                    icon="logout">
                    Logout
                </Button>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: spacing.lg,
    },
    avatarSection: {
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    avatar: {
        marginBottom: spacing.md,
    },
    name: {
        marginBottom: spacing.xs,
        fontWeight: 'bold',
    },
    logoutButton: {
        marginTop: spacing.xl,
    },
});

export default ProfileScreen;
