module.exports = {
    preset: 'react-native',
    setupFilesAfterEnv: [
        '@testing-library/jest-native/extend-expect',
        '<rootDir>/jest.setup.js',
    ],
    transformIgnorePatterns: [
        'node_modules/(?!(react-native|@react-native|@react-navigation|react-native-vector-icons|react-native-paper|@notifee|react-native-reanimated|react-native-gesture-handler|victory-native)/)',
    ],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@components/(.*)$': '<rootDir>/src/components/$1',
        '^@screens/(.*)$': '<rootDir>/src/screens/$1',
        '^@services/(.*)$': '<rootDir>/src/services/$1',
        '^@store/(.*)$': '<rootDir>/src/store/$1',
        '^@utils/(.*)$': '<rootDir>/src/utils/$1',
        '^@types/(.*)$': '<rootDir>/src/types/$1',
        '^@hooks/(.*)$': '<rootDir>/src/hooks/$1',
        '^@navigation/(.*)$': '<rootDir>/src/navigation/$1',
        '^@theme/(.*)$': '<rootDir>/src/theme/$1',
        '^@database/(.*)$': '<rootDir>/src/database/$1',
        '^@notifications/(.*)$': '<rootDir>/src/notifications/$1',
        '^@background/(.*)$': '<rootDir>/src/background/$1',
        '^@assets/(.*)$': '<rootDir>/src/assets/$1',
    },
    collectCoverageFrom: [
        'src/**/*.{ts,tsx}',
        '!src/**/*.d.ts',
        '!src/**/__tests__/**',
        '!src/**/*.test.{ts,tsx}',
        '!src/**/*.spec.{ts,tsx}',
    ],
    coverageThresholds: {
        global: {
            branches: 70,
            functions: 70,
            lines: 70,
            statements: 70,
        },
    },
    testMatch: [
        '**/__tests__/**/*.test.(ts|tsx|js)',
        '**/*.test.(ts|tsx|js)',
        '**/*.spec.(ts|tsx|js)',
    ],
};
