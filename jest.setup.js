// Mock react-native modules
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

// Mock Realm
jest.mock('realm', () => {
    return {
        open: jest.fn(() => Promise.resolve({})),
        Realm: jest.fn(),
    };
});

// Mock react-native-keychain
jest.mock('react-native-keychain', () => ({
    setGenericPassword: jest.fn(() => Promise.resolve()),
    getGenericPassword: jest.fn(() => Promise.resolve()),
    resetGenericPassword: jest.fn(() => Promise.resolve()),
}));

// Mock MMKV
jest.mock('react-native-mmkv', () => ({
    MMKV: jest.fn(() => ({
        set: jest.fn(),
        getString: jest.fn(),
        delete: jest.fn(),
        clearAll: jest.fn(),
    })),
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Mock Notifee
jest.mock('@notifee/react-native', () => ({
    createChannel: jest.fn(),
    displayNotification: jest.fn(),
    onBackgroundEvent: jest.fn(),
    requestPermission: jest.fn(() => Promise.resolve(1)),
    cancelNotification: jest.fn(),
}));

// Mock react-native-background-actions
jest.mock('react-native-background-actions', () => ({
    start: jest.fn(),
    stop: jest.fn(),
    isRunning: jest.fn(() => Promise.resolve(false)),
}));

// Mock react-native-vector-icons
jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => 'Icon');

// Mock react-navigation
jest.mock('@react-navigation/native', () => ({
    ...jest.requireActual('@react-navigation/native'),
    useNavigation: () => ({
        navigate: jest.fn(),
        goBack: jest.fn(),
        dispatch: jest.fn(),
    }),
    useRoute: () => ({
        params: {},
    }),
    useIsFocused: () => true,
}));

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
