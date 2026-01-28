# 🛠️ GlucoSense - Complete Tech Stack

## 📱 Mobile App (React Native)

### Core Framework
```json
{
  "react": "18.2.0",
  "react-native": "0.73.0",
  "typescript": "5.3.3"
}
```

---

## 🧭 Navigation & Routing

```bash
npm install @react-navigation/native@^6.1.9
npm install @react-navigation/stack@^6.3.20
npm install @react-navigation/bottom-tabs@^6.5.11
npm install @react-navigation/drawer@^6.6.6
npm install @react-navigation/native-stack@^6.9.17
npm install react-native-screens@^3.29.0
npm install react-native-safe-area-context@^4.8.2
npm install react-native-gesture-handler@^2.14.1
```

**Purpose:** App navigation, routing, and screen management

**Key Features:**
- Stack navigation for authentication flow
- Bottom tabs for main app navigation
- Drawer for settings and profile
- Deep linking support
- Navigation state persistence

---

## 🗃️ State Management

```bash
# Redux Toolkit
npm install @reduxjs/toolkit@^2.0.1
npm install react-redux@^9.0.4
npm install redux-persist@^6.0.0

# React Query (Server State)
npm install @tanstack/react-query@^5.17.9

# Zustand (Alternative/Lightweight)
npm install zustand@^4.4.7

# Jotai (Atomic State)
npm install jotai@^2.6.2
```

**Purpose:** Global state management and server state caching

**Usage:**
- Redux Toolkit: Auth state, user preferences
- React Query: API data caching, background sync
- Zustand: UI state, temporary data
- Jotai: Form state, atomic updates

---

## 🎨 UI Components & Styling

```bash
# UI Libraries
npm install react-native-paper@^5.11.6
npm install @rneui/themed@^4.0.0-rc.8
npm install @rneui/base@^4.0.0-rc.8
npm install react-native-elements@^3.4.3

# NativeWind (Tailwind CSS)
npm install nativewind@^2.0.11
npm install tailwindcss@^3.4.0

# Icons
npm install react-native-vector-icons@^10.0.3
npm install @expo/vector-icons@^14.0.0

# Lists
npm install @shopify/flash-list@^1.6.3
```

**Purpose:** Pre-built UI components and styling

**Components:**
- Buttons, Cards, Inputs, Chips
- Modals, Dialogs, Snackbars
- Bottom Sheets, Action Sheets
- Custom theme support

---

## 📊 Charts & Data Visualization

```bash
npm install react-native-chart-kit@^6.12.0
npm install react-native-svg@^14.1.0
npm install react-native-svg-charts@^5.4.0
npm install victory-native@^36.9.2
npm install d3@^7.8.5
```

**Purpose:** Glucose graphs, statistics visualization

**Chart Types:**
- Line charts (glucose timeline)
- Bar charts (daily summaries)
- Pie charts (time in range)
- Area charts (glucose trends)

---

## 📝 Forms & Validation

```bash
npm install react-hook-form@^7.49.3
npm install yup@^1.3.3
npm install zod@^3.22.4
npm install @hookform/resolvers@^3.3.4
```

**Purpose:** Form handling and validation

**Features:**
- Real-time validation
- Error handling
- Schema validation
- Conditional fields

---

## 🏥 Health & Fitness Integration

```bash
# Android Health Connect
npm install react-native-health-connect@^2.0.0

# iOS HealthKit
npm install @kingstinct/react-native-healthkit@^8.0.0
npm install react-native-health@^1.20.0

# Cross-platform
npm install react-native-permissions@^4.0.3
```

**Purpose:** CGM data, fitness tracker integration

**Supported Data:**
- Blood Glucose
- Steps
- Heart Rate
- Sleep
- Exercise
- Nutrition

**Permissions Required:**
- Android: Health Connect permissions
- iOS: HealthKit authorization

---

## 📸 Camera & Image Processing

```bash
npm install react-native-vision-camera@^3.7.0
npm install react-native-image-picker@^7.1.0
npm install react-native-image-crop-picker@^0.40.0
npm install @react-native-camera-roll/camera-roll@^5.8.0
npm install react-native-image-resizer@^3.0.7
```

**Purpose:** Photo meal logging, profile pictures

**Features:**
- Camera capture
- Gallery selection
- Image cropping
- Image compression
- EXIF data handling

---

## 🔔 Notifications & Alerts

```bash
# Notifee (Modern notifications)
npm install @notifee/react-native@^7.8.2

# Push Notifications
npm install react-native-push-notification@^8.1.1
npm install @react-native-firebase/messaging@^19.0.1

# Haptics
npm install expo-haptics@^12.8.1
```

**Purpose:** Glucose alerts, reminders, push notifications

**Features:**
- Local notifications
- Push notifications (FCM)
- Notification channels (Android)
- Critical alerts (iOS)
- Custom sounds
- Vibration patterns
- Badge management

---

## ⚙️ Background Tasks

```bash
npm install react-native-background-actions@^3.0.0
npm install react-native-background-fetch@^4.2.2
npm install react-native-background-timer@^2.4.1
npm install @react-native-community/netinfo@^11.2.0
```

**Purpose:** Background glucose monitoring

**Features:**
- Background glucose checks (every 3-5 min)
- Network status monitoring
- Battery optimization
- Task scheduling

---

## 🔊 Audio & Sound

```bash
npm install react-native-sound@^0.11.2
npm install react-native-track-player@^4.0.1
```

**Purpose:** Alert sounds, audio notifications

**Supported Formats:**
- MP3, WAV
- Custom alert tones
- Volume control

---

## 💾 Storage & Database

```bash
# AsyncStorage
npm install @react-native-async-storage/async-storage@^1.21.0

# Realm (Local Database)
npm install realm@^12.5.1

# WatermelonDB (Reactive Database)
npm install @nozbe/watermelondb@^0.27.1

# MMKV (Fast Key-Value)
npm install react-native-mmkv@^2.11.0

# SecureStorage
npm install react-native-keychain@^8.1.2
```

**Purpose:** Local data storage, offline support

**Storage Strategy:**
- MMKV: User preferences, settings
- AsyncStorage: Simple key-value pairs
- Realm: Glucose readings, meals, insulin doses
- Keychain: Tokens, sensitive data

---

## 📅 Date & Time

```bash
npm install date-fns@^3.0.6
npm install dayjs@^1.11.10
npm install react-native-date-picker@^4.4.0
npm install @react-native-community/datetimepicker@^7.6.2
```

**Purpose:** Date formatting, time calculations

**Features:**
- Date formatting
- Time zone handling
- Relative time (2 hours ago)
- Date pickers

---

## 🌐 Networking & API

```bash
# HTTP Client
npm install axios@^1.6.5
npm install swr@^2.2.4

# GraphQL
npm install @apollo/client@^3.8.10
npm install graphql@^16.8.1

# WebSockets
npm install socket.io-client@^4.6.1
```

**Purpose:** API communication, real-time updates

**Configuration:**
- Base URL configuration
- Request/response interceptors
- Error handling
- Retry logic
- Timeout management

---

## 🔐 Authentication

```bash
# Firebase Auth
npm install @react-native-firebase/auth@^19.0.1

# Social Login
npm install @react-native-google-signin/google-signin@^11.0.0
npm install react-native-fbsdk-next@^12.1.2
npm install @invertase/react-native-apple-authentication@^2.3.0

# Biometrics
npm install react-native-biometrics@^3.0.1
```

**Purpose:** User authentication, social login

**Features:**
- Email/password login
- Google Sign-In
- Apple Sign-In
- Facebook Login
- Biometric authentication (Face ID, Touch ID)
- Token management

---

## 📄 PDF & Documents

```bash
npm install react-native-pdf@^6.7.4
npm install react-native-html-to-pdf@^0.12.0
npm install react-native-share@^10.0.2
npm install rn-fetch-blob@^0.12.0
```

**Purpose:** Report generation, document sharing

**Features:**
- PDF viewing
- PDF generation
- HTML to PDF conversion
- Document sharing (email, cloud)

---

## 📊 Analytics & Monitoring

```bash
# Firebase Analytics
npm install @react-native-firebase/analytics@^19.0.1

# Segment
npm install @segment/analytics-react-native@^2.18.0

# Sentry (Error Tracking)
npm install @sentry/react-native@^5.15.2

# Performance Monitoring
npm install @react-native-firebase/perf@^19.0.1
```

**Purpose:** User behavior tracking, error monitoring

**Events Tracked:**
- Screen views
- Button clicks
- Glucose readings logged
- Alerts triggered
- Crashes and errors

---

## 🗺️ Maps & Location (Optional)

```bash
npm install react-native-maps@^1.10.0
npm install @react-native-community/geolocation@^3.2.1
```

**Purpose:** Location-based features (future)

---

## 📱 Device Features

```bash
# Bluetooth
npm install react-native-ble-plx@^3.1.2

# QR Code
npm install react-native-qrcode-svg@^6.3.0
npm install react-native-camera@^4.2.1

# Clipboard
npm install @react-native-clipboard/clipboard@^1.13.2

# Haptic Feedback
npm install react-native-haptic-feedback@^2.2.0
```

**Purpose:** Device-specific features

---

## 🌍 Internationalization

```bash
npm install i18next@^23.7.16
npm install react-i18next@^14.0.0
npm install react-native-localize@^3.0.6
```

**Purpose:** Multi-language support

**Supported Languages (Initial):**
- English (en)
- Uzbek (uz)
- Russian (ru)

---

## 🎬 Animations

```bash
npm install react-native-reanimated@^3.6.1
npm install lottie-react-native@^6.5.1
npm install react-native-animatable@^1.4.0
```

**Purpose:** Smooth animations, loading indicators

**Animation Types:**
- Screen transitions
- Loading spinners
- Success/error animations
- Micro-interactions

---

## 🧪 Testing

```bash
# Jest (Unit Testing)
npm install --save-dev jest@^29.7.0
npm install --save-dev @testing-library/react-native@^12.4.3
npm install --save-dev @testing-library/jest-native@^5.4.3

# Detox (E2E Testing)
npm install --save-dev detox@^20.14.8

# Mocking
npm install --save-dev @testing-library/react-hooks@^8.0.1
```

**Purpose:** Automated testing

**Test Coverage Target:** > 80%

---

## 🛠️ Development Tools

```bash
# Code Quality
npm install --save-dev eslint@^8.56.0
npm install --save-dev prettier@^3.1.1
npm install --save-dev @typescript-eslint/parser@^6.18.1
npm install --save-dev @typescript-eslint/eslint-plugin@^6.18.1

# Git Hooks
npm install --save-dev husky@^8.0.3
npm install --save-dev lint-staged@^15.2.0

# Code Generation
npm install --save-dev plop@^4.0.1
```

**Purpose:** Code quality and consistency

---

## 🔧 Build & Deployment

```bash
# Fastlane
gem install fastlane

# Code Push (OTA Updates)
npm install --save-dev appcenter@^4.4.5
npm install --save-dev appcenter-cli@^2.14.0

# Environment Variables
npm install react-native-config@^1.5.1
npm install react-native-dotenv@^3.4.9
```

**Purpose:** Build automation, OTA updates

---

## ☁️ Backend & Cloud Services

### Firebase Services
```bash
npm install @react-native-firebase/app@^19.0.1
npm install @react-native-firebase/auth@^19.0.1
npm install @react-native-firebase/firestore@^19.0.1
npm install @react-native-firebase/storage@^19.0.1
npm install @react-native-firebase/functions@^19.0.1
npm install @react-native-firebase/remote-config@^19.0.1
```

**Services Used:**
- Authentication
- Firestore (database)
- Cloud Storage
- Cloud Functions
- Remote Config
- Analytics
- Crashlytics

### Alternative: AWS Amplify
```bash
npm install aws-amplify@^6.0.12
npm install @aws-amplify/react-native@^1.1.5
```

---

## 🌐 Admin Dashboard (Web)

### Next.js Stack
```bash
npm install next@^14.0.4
npm install react@^18.2.0
npm install react-dom@^18.2.0
npm install typescript@^5.3.3
```

### UI Framework
```bash
# Material-UI
npm install @mui/material@^5.15.3
npm install @mui/x-data-grid@^6.18.7
npm install @mui/x-date-pickers@^6.18.7
npm install @emotion/react@^11.11.3
npm install @emotion/styled@^11.11.0

# OR Ant Design
npm install antd@^5.12.8
```

### Charts
```bash
npm install recharts@^2.10.3
npm install chart.js@^4.4.1
npm install react-chartjs-2@^5.2.0
```

### State Management
```bash
npm install @reduxjs/toolkit@^2.0.1
npm install react-redux@^9.0.4
```

### Forms
```bash
npm install react-hook-form@^7.49.3
npm install yup@^1.3.3
```

### Tables
```bash
npm install ag-grid-react@^31.0.1
npm install react-table@^7.8.0
```

### Export
```bash
npm install xlsx@^0.18.5
npm install jspdf@^2.5.1
npm install jspdf-autotable@^3.8.2
```

---

## 📦 Package Manager

**Recommended:** Yarn or npm

```bash
# Using Yarn
yarn install

# Using npm
npm install
```

---

## 🔐 Environment Variables

Create `.env` file:

```bash
# API
API_BASE_URL=https://api.glucosense.app
API_VERSION=v1
API_TIMEOUT=30000

# Firebase
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_auth_domain
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id

# Dexcom API
DEXCOM_CLIENT_ID=your_client_id
DEXCOM_CLIENT_SECRET=your_client_secret
DEXCOM_REDIRECT_URI=glucosense://callback

# Analytics
SEGMENT_WRITE_KEY=your_write_key
SENTRY_DSN=your_sentry_dsn

# Feature Flags
ENABLE_PHOTO_LOGGING=true
ENABLE_AI_INSIGHTS=true
ENABLE_PREMIUM_FEATURES=false
```

---

## 🎯 Native Modules & Configuration

### Android (android/app/build.gradle)
```gradle
android {
    compileSdkVersion 34
    buildToolsVersion "34.0.0"
    
    defaultConfig {
        minSdkVersion 26
        targetSdkVersion 34
    }
}

dependencies {
    // Health Connect
    implementation "androidx.health.connect:connect-client:1.1.0-alpha11"
    
    // Firebase
    implementation platform('com.google.firebase:firebase-bom:32.7.0')
}
```

### iOS (ios/Podfile)
```ruby
platform :ios, '13.4'

target 'GlucoSense' do
  # HealthKit
  pod 'react-native-health', :path => '../node_modules/@kingstinct/react-native-healthkit'
  
  # Firebase
  pod 'Firebase/Analytics'
  pod 'Firebase/Crashlytics'
end
```

---

## 📊 Total Package Count

**Mobile App:**
- Production Dependencies: ~80 packages
- Dev Dependencies: ~20 packages

**Admin Dashboard:**
- Production Dependencies: ~30 packages
- Dev Dependencies: ~15 packages

**Total:** ~145 packages

---

## 🔄 Update Strategy

- **Major Updates:** Quarterly
- **Minor Updates:** Monthly
- **Patch Updates:** As needed
- **Security Updates:** Immediate

---

## 📝 Notes

1. **React Native Version:** Using 0.73.x (latest stable)
2. **Node Version:** >= 18.x required
3. **Ruby Version:** >= 2.7.x (for iOS builds)
4. **Xcode:** >= 14.x (for iOS)
5. **Android Studio:** Latest version
6. **Java:** JDK 17

---

**Last Updated:** January 20, 2026  
**Document Version:** 1.0
