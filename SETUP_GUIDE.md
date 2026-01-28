# GlucoSense Native

A production-ready React Native mobile application for diabetes management with Continuous Glucose Monitoring (CGM) integration.

## 🚀 Features

- **Real-time Glucose Monitoring**: Integration with Dexcom and FreeStyle Libre CGM devices
- **Smart Alerts**: Critical low/high glucose notifications with customizable thresholds
- **Background Monitoring**: Automatic glucose sync every 3-5 minutes
- **Comprehensive Logging**: Track meals, insulin doses, and physical activities
- **AI-Powered Insights**: Pattern detection and personalized recommendations
- **Interactive Charts**: Visualize glucose trends with multiple time ranges
- **Offline Support**: Local database with automatic sync when online
- **Export & Share**: Generate PDF and CSV reports for healthcare providers
- **Secure Authentication**: JWT tokens with optional biometric login
- **Dark Mode**: Full dark theme support

## 📋 Prerequisites

- Node.js >= 18
- npm >= 9
- For iOS: Xcode 14+, CocoaPods
- For Android: Android Studio, JDK 11+

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd glucosense-mobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install iOS dependencies (iOS only)**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and configure your API endpoint and other settings.

## 🏃 Running the App

### Development

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

**Metro Bundler:**
```bash
npm start
```

### Production Build

**iOS:**
```bash
cd ios
xcodebuild -workspace GlucoSenseNative.xcworkspace -scheme GlucoSenseNative -configuration Release
```

**Android:**
```bash
cd android
./gradlew assembleRelease
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📁 Project Structure

```
glucosense-mobile/
├── src/
│   ├── app/                  # App initialization
│   ├── navigation/           # React Navigation setup
│   │   ├── RootNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── MainNavigator.tsx
│   │   └── ...
│   ├── screens/              # Screen components
│   │   ├── auth/             # Authentication screens
│   │   ├── main/             # Main app screens
│   │   ├── logbook/          # Logbook screens
│   │   └── more/             # Settings & more screens
│   ├── components/           # Reusable components
│   │   ├── glucose/
│   │   ├── dashboard/
│   │   └── ...
│   ├── store/                # Redux store
│   │   ├── slices/
│   │   │   ├── authSlice.ts
│   │   │   ├── glucoseSlice.ts
│   │   │   └── settingsSlice.ts
│   │   └── index.ts
│   ├── services/             # API services
│   │   └── api/
│   │       ├── client.ts
│   │       ├── auth.service.ts
│   │       ├── glucose.service.ts
│   │       └── ...
│   ├── database/             # Realm database
│   │   ├── schemas.ts
│   │   └── index.ts
│   ├── notifications/        # Notification service
│   ├── background/           # Background tasks
│   ├── theme/                # Theme & styles
│   ├── utils/                # Utility functions
│   ├── types/                # TypeScript types
│   ├── hooks/                # Custom hooks
│   └── assets/               # Images, fonts, etc.
├── __tests__/                # Test files
├── android/                  # Android native code
├── ios/                      # iOS native code
├── App.tsx                   # Main app component
├── index.js                  # Entry point
└── package.json
```

## 🔧 Configuration

### Environment Variables

Key environment variables in `.env`:

```env
API_BASE_URL=http://localhost:3000/api/v1
GLUCOSE_SYNC_INTERVAL=300000                     # 5 minutes
GLUCOSE_CRITICAL_LOW=54
GLUCOSE_LOW=70
GLUCOSE_TARGET_MIN=80
GLUCOSE_TARGET_MAX=180
GLUCOSE_HIGH=250
GLUCOSE_VERY_HIGH=300
ENABLE_BACKGROUND_SYNC=true
ENABLE_NOTIFICATIONS=true
```

### Glucose Thresholds

Customize glucose alert thresholds in app settings or via environment variables. Default values (mg/dL):
- Critical Low: 54
- Low: 70
- Target Range: 80-180
- High: 250
- Very High: 300

## 📱 Platform-Specific Setup

### iOS

1. **HealthKit Integration**
   - Enable HealthKit capability in Xcode
   - Add privacy descriptions in `Info.plist`

2. **Notifications**
   - Configure push notification capability
   - Add notification service extension for critical alerts

### Android

1. **Health Connect Integration**
   - Add Health Connect permissions in `AndroidManifest.xml`
   - Configure health permissions

2. **Background Services**
   - Configure foreground service permissions
   - Set up battery optimization exclusions

## 🔐 Security

- JWT token authentication with automatic refresh
- Secure storage using react-native-keychain
- Optional biometric authentication (Face ID, Touch ID, Fingerprint)
- Encrypted local database
- API request/response encryption

## 🎨 Customization

### Theme

Customize colors in `src/theme/index.ts`:
```typescript
export const colors = {
  light: {
    primary: '#2196f3',
    secondary: '#03a9f4',
    // ...
  },
  dark: {
    primary: '#90caf9',
    secondary: '#81d4fa',
    // ...
  },
};
```

## 📊 API Integration

The app expects a backend API with the following endpoints:

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/refresh-token` - Refresh access token
- `POST /auth/logout` - Logout user

### Glucose
- `GET /glucose/current` - Get current glucose reading
- `GET /glucose/history` - Get glucose history
- `POST /glucose/manual-entry` - Add manual glucose entry
- `GET /glucose/statistics` - Get glucose statistics
- `GET /glucose/patterns` - Get glucose patterns

### Meals, Insulin, Activity
- CRUD endpoints for meals, insulin, and activities
- Photo analysis for meal recognition

See `API_ENDPOINTS.md` for complete API documentation.

## 🐛 Troubleshooting

### Common Issues

**Metro bundler fails to start:**
```bash
npm start -- --reset-cache
```

**iOS build fails:**
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

**Android build fails:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

**Realm database errors:**
```bash
# Clear app data and reinstall
```

## 📝 License

Copyright © 2024 GlucoSense. All rights reserved.

## 🤝 Contributing

This is a production application. For contribution guidelines, please contact the development team.

## 📧 Support

For support, email support@glucosense.app or visit our website at https://glucosense.app

## 🙏 Acknowledgments

- Dexcom and Abbott for CGM device APIs
- React Native community
- All open-source contributors

---

**Built with ❤️ for the diabetes community**
