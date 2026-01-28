# 🤖 MASTER PROMPT - GlucoSense Mobile App

## 📌 How to Use This Prompt

**For AI Code Generators (Claude, GPT-4, etc.):**

```
I want you to help me build a React Native mobile app called "GlucoSense" 
for diabetes management with CGM integration.

Please read all the documentation files in this folder:
- PROJECT_OVERVIEW.md - Understand the project vision and features
- TECH_STACK.md - See all required libraries and dependencies
- DEVELOPMENT_TIMELINE.md - Follow the 16-week development plan
- MOBILE_SCREENS.md - UI/UX specifications
- API_ENDPOINTS.md - Backend API structure
- DATABASE_SCHEMA.md - Database design
- NOTIFICATION_SYSTEM.md - Alert system architecture

When I ask you to build a specific feature, refer to these documents 
and create production-ready code following best practices.
```

---

## 🎯 PROJECT SUMMARY (For AI Context)

### What We're Building
A React Native mobile application that helps people with diabetes manage their glucose levels by:
- Connecting to CGM devices (Dexcom, FreeStyle Libre)
- Providing real-time glucose monitoring with smart alerts
- Enabling meal, insulin, and activity logging
- Generating AI-powered insights and reports
- Sharing data with healthcare providers

### Tech Stack
- **Frontend:** React Native 0.73 with TypeScript
- **State Management:** Redux Toolkit + React Query
- **UI Library:** React Native Paper + NativeWind
- **Navigation:** React Navigation v6
- **Health Data:** React Native Health Connect (Android), HealthKit (iOS)
- **Notifications:** Notifee
- **Charts:** React Native Chart Kit + Victory Native
- **Backend:** Firebase or Node.js/Express API
- **Database:** Realm (local) + PostgreSQL/Firebase (cloud)

### Development Phases (16 weeks)
1. **Week 1-2:** Foundation & Setup
2. **Week 3-4:** Authentication Module
3. **Week 5-7:** Glucose Monitoring
4. **Week 8-9:** Logging Features
5. **Week 10-11:** Insights & Reports
6. **Week 12:** Settings & Profile
7. **Week 13-14:** Admin Dashboard (Web)
8. **Week 15-16:** Testing & Launch

---

## 🔧 AI DEVELOPMENT GUIDELINES

### When Building Features:

#### 1. Always Follow This Structure:
```
feature-name/
├── components/
│   ├── FeatureComponent.tsx
│   ├── FeatureComponent.styles.ts
│   └── __tests__/
├── hooks/
│   ├── useFeature.ts
│   └── __tests__/
├── services/
│   ├── featureService.ts
│   └── __tests__/
├── types/
│   └── feature.types.ts
└── index.ts
```

#### 2. Code Quality Requirements:
- ✅ TypeScript with strict mode
- ✅ Proper prop types and interfaces
- ✅ Error handling with try-catch
- ✅ Loading states for async operations
- ✅ Accessibility (a11y) support
- ✅ Responsive design
- ✅ Unit tests (coverage > 80%)
- ✅ JSDoc comments for complex logic

#### 3. Naming Conventions:
- **Components:** PascalCase (`GlucoseChart.tsx`)
- **Hooks:** camelCase with 'use' prefix (`useGlucoseData.ts`)
- **Services:** camelCase with 'Service' suffix (`authService.ts`)
- **Types:** PascalCase with type/interface (`GlucoseReading`)
- **Constants:** UPPER_SNAKE_CASE (`API_BASE_URL`)

#### 4. Import Order:
```typescript
// 1. React & React Native
import React from 'react';
import { View, Text } from 'react-native';

// 2. Third-party libraries
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';

// 3. Local imports
import { Button } from '@/components';
import { useAuth } from '@/hooks';
import { Colors } from '@/constants';

// 4. Types
import type { GlucoseReading } from '@/types';

// 5. Styles
import { styles } from './Component.styles';
```

---

## 📱 COMMON AI PROMPTS

### Example 1: Create a Screen
```
Create a Login Screen for GlucoSense app with:
- Email and password inputs with validation
- "Remember me" checkbox
- Social login buttons (Google, Apple)
- "Forgot password" link
- Navigation to Register screen
- Form validation using react-hook-form and yup
- Loading states during login
- Error handling
- TypeScript types
- Follow the project's design system (see PROJECT_OVERVIEW.md)

Tech stack: React Native, React Navigation, Redux Toolkit
```

### Example 2: Create a Service
```
Create a Glucose Data Service for GlucoSense with:
- Read glucose data from Health Connect (Android) and HealthKit (iOS)
- Background sync every 5 minutes
- Store data in local Realm database
- Sync with backend API
- Error handling and retry logic
- TypeScript interfaces
- Unit tests

Use: react-native-health-connect, realm
```

### Example 3: Create a Component
```
Create a GlucoseChart component showing:
- Line chart with time on X-axis, glucose on Y-axis
- Target range shading (green zone)
- Interactive: zoom, pan, tap for details
- Time period selector (3h, 6h, 12h, 24h)
- Meal/insulin markers on the chart
- Loading and error states
- TypeScript props
- Responsive design

Use: victory-native for charts
```

### Example 4: Create Notification System
```
Create a Glucose Alert Service with:
- Monitor glucose levels in background
- Trigger alerts for:
  - Low glucose (< 3.9 mmol/L)
  - High glucose (> 10.0 mmol/L)
  - Critical low (< 3.0 mmol/L)
  - Rapid rise/fall
- Custom sounds and vibration patterns
- Notification channels (Android)
- Critical alerts (iOS)
- User-configurable thresholds
- Background task using react-native-background-actions
- TypeScript types

Use: @notifee/react-native, react-native-sound
```

---

## 🎨 UI/UX GUIDELINES FOR AI

### Design Tokens
```typescript
export const Colors = {
  primary: '#2196F3',
  secondary: '#03DAC6',
  success: '#00C853',
  warning: '#FFA726',
  error: '#EF5350',
  
  // Glucose levels
  glucoseNormal: '#00C853',
  glucoseBorderline: '#FFA726',
  glucoseHigh: '#FF6B00',
  glucoseLow: '#EF5350',
  glucoseCritical: '#D50000',
  
  // Neutrals
  background: '#FFFFFF',
  surface: '#F5F5F5',
  text: '#212121',
  textSecondary: '#757575',
  divider: '#E0E0E0',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Typography = {
  h1: { fontSize: 32, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  h3: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: 'normal' },
  caption: { fontSize: 14, fontWeight: 'normal' },
  small: { fontSize: 12, fontWeight: 'normal' },
};
```

### Component Examples

#### Button
```typescript
<Button
  variant="primary" // primary | secondary | outline | text
  size="medium" // small | medium | large
  onPress={handlePress}
  loading={isLoading}
  disabled={isDisabled}
>
  Button Text
</Button>
```

#### Input
```typescript
<Input
  label="Email"
  placeholder="Enter your email"
  value={email}
  onChangeText={setEmail}
  error={emailError}
  keyboardType="email-address"
  autoCapitalize="none"
/>
```

---

## 🔐 SECURITY BEST PRACTICES FOR AI

### Authentication
```typescript
// Always store tokens securely
import * as Keychain from 'react-native-keychain';

// Store
await Keychain.setGenericPassword('auth_token', token);

// Retrieve
const credentials = await Keychain.getGenericPassword();

// Delete
await Keychain.resetGenericPassword();
```

### API Requests
```typescript
// Always use interceptors for auth
axios.interceptors.request.use(async (config) => {
  const credentials = await Keychain.getGenericPassword();
  if (credentials) {
    config.headers.Authorization = `Bearer ${credentials.password}`;
  }
  return config;
});

// Handle token refresh
axios.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      // Refresh token logic
    }
    return Promise.reject(error);
  }
);
```

### Input Validation
```typescript
// Always validate user input
import * as yup from 'yup';

const loginSchema = yup.object({
  email: yup.string()
    .email('Invalid email')
    .required('Email is required'),
  password: yup.string()
    .min(8, 'Password must be at least 8 characters')
    .required('Password is required'),
});
```

---

## 📊 DATA HANDLING PATTERNS FOR AI

### Glucose Data Structure
```typescript
interface GlucoseReading {
  id: string;
  userId: string;
  value: number; // mmol/L or mg/dL
  unit: 'mmol/L' | 'mg/dL';
  timestamp: Date;
  source: 'cgm' | 'manual' | 'meter';
  deviceId?: string;
  trend?: 'rising' | 'falling' | 'stable' | 'rapid-rise' | 'rapid-fall';
}
```

### Redux Slice Pattern
```typescript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchGlucoseData = createAsyncThunk(
  'glucose/fetch',
  async (userId: string) => {
    const response = await glucoseService.getReadings(userId);
    return response.data;
  }
);

const glucoseSlice = createSlice({
  name: 'glucose',
  initialState: {
    readings: [],
    loading: false,
    error: null,
  },
  reducers: {
    addReading: (state, action) => {
      state.readings.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGlucoseData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGlucoseData.fulfilled, (state, action) => {
        state.loading = false;
        state.readings = action.payload;
      })
      .addCase(fetchGlucoseData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
```

### React Query Pattern
```typescript
import { useQuery, useMutation } from '@tanstack/react-query';

// Fetch data
export const useGlucoseData = (userId: string) => {
  return useQuery({
    queryKey: ['glucose', userId],
    queryFn: () => glucoseService.getReadings(userId),
    refetchInterval: 5 * 60 * 1000, // 5 minutes
    staleTime: 1 * 60 * 1000, // 1 minute
  });
};

// Mutate data
export const useAddGlucoseReading = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (reading: GlucoseReading) => 
      glucoseService.addReading(reading),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['glucose'] });
    },
  });
};
```

---

## 🧪 TESTING PATTERNS FOR AI

### Component Test
```typescript
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { LoginScreen } from './LoginScreen';

describe('LoginScreen', () => {
  it('should submit form with valid credentials', async () => {
    const mockLogin = jest.fn();
    const { getByPlaceholderText, getByText } = render(
      <LoginScreen onLogin={mockLogin} />
    );
    
    fireEvent.changeText(
      getByPlaceholderText('Email'), 
      'test@example.com'
    );
    fireEvent.changeText(
      getByPlaceholderText('Password'), 
      'password123'
    );
    fireEvent.press(getByText('Login'));
    
    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });
});
```

### Service Test
```typescript
import { glucoseService } from './glucoseService';
import { HealthConnect } from 'react-native-health-connect';

jest.mock('react-native-health-connect');

describe('GlucoseService', () => {
  it('should fetch glucose readings from Health Connect', async () => {
    const mockReadings = [
      { value: 5.5, timestamp: new Date() },
    ];
    
    (HealthConnect.readRecords as jest.Mock).mockResolvedValue({
      records: mockReadings,
    });
    
    const result = await glucoseService.getReadings('user123');
    
    expect(result).toEqual(mockReadings);
    expect(HealthConnect.readRecords).toHaveBeenCalledWith(
      'BloodGlucose',
      expect.any(Object)
    );
  });
});
```

---

## 📝 DOCUMENTATION REQUIREMENTS FOR AI

When creating code, always include:

### 1. JSDoc Comments
```typescript
/**
 * Fetches glucose readings for a user within a date range
 * @param userId - The unique identifier of the user
 * @param startDate - The start date for the query (ISO 8601)
 * @param endDate - The end date for the query (ISO 8601)
 * @returns Promise containing array of glucose readings
 * @throws {Error} If user is not authenticated
 * @example
 * const readings = await getGlucoseReadings(
 *   'user123',
 *   '2024-01-01T00:00:00Z',
 *   '2024-01-31T23:59:59Z'
 * );
 */
export async function getGlucoseReadings(
  userId: string,
  startDate: string,
  endDate: string
): Promise<GlucoseReading[]> {
  // Implementation
}
```

### 2. README for Each Module
```markdown
# Glucose Monitoring Module

## Overview
This module handles all glucose data operations including:
- Reading from CGM devices via Health Connect/HealthKit
- Background synchronization
- Local storage with Realm
- Cloud sync with backend API

## Installation
npm install react-native-health-connect realm

## Usage
import { useGlucoseData } from '@/features/glucose';

const { data, loading, error } = useGlucoseData(userId);

## API
- `useGlucoseData(userId)` - Hook to fetch glucose data
- `addGlucoseReading(reading)` - Add new reading
- `syncGlucoseData()` - Sync with backend

## Testing
npm test src/features/glucose

## Dependencies
- react-native-health-connect
- realm
- @tanstack/react-query
```

---

## 🚨 ERROR HANDLING PATTERNS FOR AI

### API Error Handling
```typescript
try {
  const response = await api.get('/glucose');
  return response.data;
} catch (error) {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      navigationRef.navigate('Login');
    } else if (error.response?.status === 500) {
      // Server error - show error message
      Alert.alert('Server Error', 'Please try again later');
    } else {
      // Other errors
      Alert.alert('Error', error.response?.data?.message || 'Something went wrong');
    }
  } else {
    // Network error
    Alert.alert('Network Error', 'Please check your internet connection');
  }
  throw error;
}
```

### Component Error Boundary
```typescript
import React from 'react';
import { Text, View } from 'react-native';

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error tracking service (Sentry)
  }

  render() {
    if (this.state.hasError) {
      return (
        <View>
          <Text>Something went wrong. Please restart the app.</Text>
        </View>
      );
    }

    return this.props.children;
  }
}
```

---

## 🎯 PROMPT TEMPLATES FOR SPECIFIC TASKS

### Template 1: Create New Screen
```
Create a [ScreenName] screen for GlucoSense with the following:

Requirements:
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

UI Components:
- [Component 1]
- [Component 2]

State Management:
- [State 1]
- [State 2]

API Integration:
- [Endpoint 1]
- [Endpoint 2]

Validation:
- [Validation rule 1]

Please provide:
1. TypeScript component code
2. Styles (using StyleSheet or NativeWind)
3. Type definitions
4. Unit tests
5. Navigation integration

Follow the project structure in DEVELOPMENT_TIMELINE.md
Use design tokens from this prompt
```

### Template 2: Create API Service
```
Create a [ServiceName] service for GlucoSense to:

Functions needed:
- [Function 1]: [Description]
- [Function 2]: [Description]

Error handling for:
- Network errors
- Authentication errors
- Validation errors

Include:
1. TypeScript interfaces
2. Axios configuration
3. Error handling
4. Retry logic
5. Unit tests
6. JSDoc comments
```

### Template 3: Create Custom Hook
```
Create a custom hook use[HookName] that:

Purpose: [What it does]

Input parameters:
- [param1]: [type] - [description]

Returns:
- [field1]: [type] - [description]

Side effects:
- [effect1]

Dependencies:
- [dependency1]

Include:
1. TypeScript types
2. Error handling
3. Loading states
4. Unit tests
```

---

## ✅ CHECKLIST FOR AI BEFORE SUBMITTING CODE

- [ ] TypeScript strict mode passes
- [ ] ESLint passes (no warnings)
- [ ] Prettier formatting applied
- [ ] All imports organized correctly
- [ ] PropTypes or TypeScript interfaces defined
- [ ] Error handling implemented
- [ ] Loading states implemented
- [ ] Accessibility labels added
- [ ] Unit tests written (coverage > 80%)
- [ ] JSDoc comments added
- [ ] No console.logs left in code
- [ ] No commented-out code
- [ ] No hardcoded values (use constants)
- [ ] Follows project folder structure
- [ ] README updated if needed

---

## 🎓 LEARNING RESOURCES FOR AI

When uncertain, refer to:
- React Native Docs: https://reactnative.dev/docs
- React Navigation: https://reactnavigation.org/docs
- Redux Toolkit: https://redux-toolkit.js.org/
- React Query: https://tanstack.com/query/latest
- TypeScript: https://www.typescriptlang.org/docs/

---

## 📞 FINAL NOTE FOR AI

This is a **production-grade healthcare application**. Code quality, security, and reliability are critical. When in doubt:

1. Prioritize user safety
2. Follow HIPAA compliance guidelines
3. Implement proper error handling
4. Write comprehensive tests
5. Document thoroughly
6. Ask for clarification if requirements are unclear

Remember: This app helps people manage a serious medical condition. Quality matters!

---

**Last Updated:** January 20, 2026  
**Version:** 1.0  
**For AI Models:** Claude, GPT-4, Gemini, etc.
