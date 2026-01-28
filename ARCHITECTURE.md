# GlucoSense Native - Architecture Documentation

## System Overview

GlucoSense Native is a React Native mobile application for comprehensive diabetes management with real-time CGM integration. The architecture follows clean, scalable patterns with separation of concerns.

## Architecture Layers

### 1. Presentation Layer
- **Screens**: Full-page components representing app routes
- **Components**: Reusable UI components
- **Navigation**: React Navigation v6 with stack, tab, and drawer navigators
- **Theme**: Centralized theming with light/dark mode support

### 2. Business Logic Layer
- **Redux Store**: Global state management with Redux Toolkit
- **React Query**: Server state management and caching
- **Services**: API communication and business logic
- **Hooks**: Custom React hooks for reusable logic

### 3. Data Layer
- **API Services**: RESTful API communication via Axios
- **Realm Database**: Local offline-first database
- **Secure Storage**: Encrypted storage for sensitive data (tokens, credentials)
- **MMKV**: Fast key-value storage for app preferences

### 4. Background Services
- **Glucose Sync**: Periodic background glucose data synchronization
- **Notifications**: Real-time alerts for glucose levels
- **Queue Management**: Offline operation queue with retry logic

## Key Technologies

### Core
- **React Native 0.73+**: Cross-platform mobile framework
- **TypeScript**: Type-safe development with strict mode
- **React 18.2**: Latest React with concurrent features

### State Management
- **Redux Toolkit**: Global state with slices for auth, glucose, settings
- **React Query**: Server state with automatic caching and refetching
- **Redux Persist**: State persistence across app restarts

### Navigation
- **React Navigation v6**: Native stack, bottom tabs, drawer navigators
- **Deep Linking**: URL scheme support for notifications and external links

### UI Framework
- **React Native Paper**: Material Design components
- **NativeWind**: Tailwind CSS for React Native
- **Victory Native**: Interactive charts and data visualization
- **React Native SVG**: Vector graphics support

### Forms & Validation
- **React Hook Form**: Performant form handling
- **Yup**: Schema-based validation

### Health Integration
- **iOS**: HealthKit integration via native modules
- **Android**: Health Connect API integration

### Notifications
- **Notifee**: Local notifications with channels and critical alerts
- **Background Actions**: Foreground service for background tasks

### Storage
- **Realm**: Offline-first NoSQL database
- **MMKV**: High-performance key-value storage
- **React Native Keychain**: Secure credential storage

### Network
- **Axios**: HTTP client with interceptors
- **Token Refresh**: Automatic JWT token refresh on 401 errors
- **Retry Logic**: Exponential backoff for failed requests

### Testing
- **Jest**: Unit and integration testing
- **React Native Testing Library**: Component testing
- **Mock Service Worker**: API mocking

## Data Flow

### Authentication Flow
```
User Input → Redux Action → Auth Service → API → 
Response → Redux State Update → Secure Storage → UI Update
```

### Glucose Monitoring Flow
```
Background Service → API Request → Response → 
Realm Database → Redux State → UI Update → 
Alert Check → Notification Service
```

### Offline Mode Flow
```
User Action → Check Network → If Offline: 
Queue in Realm → Retry when Online → 
API Request → Success: Remove from Queue
```

## State Management Strategy

### Redux Slices
1. **authSlice**: User authentication and profile
2. **glucoseSlice**: Current reading, history, statistics
3. **settingsSlice**: User preferences and thresholds

### React Query Usage
- API caching with configurable stale time
- Background refetching
- Optimistic updates for better UX
- Pagination support for large datasets

## Security Architecture

### Authentication
- JWT access tokens (short-lived)
- Refresh tokens (long-lived, securely stored)
- Automatic token refresh before expiration
- Biometric authentication (optional)

### Data Protection
- Tokens stored in react-native-keychain (iOS Keychain, Android KeyStore)
- Realm database encryption at rest
- API communication over HTTPS only
- Input validation and sanitization

### Authorization
- Token-based API authentication
- Role-based access control (future enhancement)
- Secure token storage with biometric access

## Background Services

### Glucose Sync Service
- Runs as foreground service on Android
- Background fetch on iOS
- Configurable sync interval (default: 5 minutes)
- Battery-optimized with wake locks
- Automatic retry on failure

### Notification Service
- Multiple notification channels (Android)
- Critical alerts bypass Do Not Disturb
- Quiet hours support
- Snooze functionality
- Custom sounds and vibrations

## Database Schema

### Realm Schemas
1. **User**: Profile information
2. **GlucoseReading**: Glucose measurements with trend
3. **Meal**: Food intake with macros
4. **InsulinDose**: Insulin administration
5. **Activity**: Physical activities
6. **SyncQueue**: Pending operations for offline mode

### Sync Strategy
- Local-first architecture
- Optimistic UI updates
- Background synchronization
- Conflict resolution with server timestamp

## Error Handling

### API Errors
- Axios interceptors catch all errors
- Transform to user-friendly messages
- Retry logic for network errors
- Fallback to cached data

### UI Error Boundaries
- React Error Boundaries for crash recovery
- Graceful degradation
- Error reporting (Sentry integration ready)

### Offline Handling
- Queue operations in Realm
- Display offline indicator
- Auto-sync when connection restored

## Performance Optimization

### React Native
- FlatList with virtualization for large lists
- Memoization with useMemo and useCallback
- PureComponent and React.memo for expensive renders
- Image lazy loading and caching

### Network
- Request debouncing and throttling
- Response caching with React Query
- Compression for API responses
- Pagination for large datasets

### Database
- Indexed queries for fast lookups
- Batch operations for bulk inserts
- Lazy loading with pagination
- Database cleanup of old data

## Scalability Considerations

### Code Organization
- Feature-based folder structure
- Shared components library
- Utility functions with tree-shaking
- Lazy loading of heavy screens

### API Design
- Versioned API endpoints
- Pagination support
- Field selection for responses
- Rate limiting awareness

### Future Enhancements
- GraphQL migration for flexible querying
- Real-time updates via WebSocket
- Advanced caching strategies
- Micro-frontend architecture

## Testing Strategy

### Unit Tests
- Redux reducers and actions
- Utility functions
- Service layer logic
- Custom hooks

### Integration Tests
- API service integration
- Redux store integration
- Navigation flows
- Database operations

### Component Tests
- Render testing
- User interaction testing
- Snapshot testing
- Accessibility testing

### E2E Tests (Future)
- Detox for automated UI testing
- Critical user flows
- Regression testing

## Deployment

### Build Process
1. Environment configuration
2. Asset optimization
3. Code splitting and bundling
4. Platform-specific builds (iOS/Android)

### Release Management
- Semantic versioning
- Changelog maintenance
- Over-the-air updates (CodePush ready)
- Staged rollouts

### Monitoring (Ready for Integration)
- Crash reporting (Sentry)
- Analytics (Firebase, Mixpanel)
- Performance monitoring
- User feedback collection

## Accessibility

- Screen reader support
- High contrast mode
- Adjustable font sizes
- Voice control compatibility
- Keyboard navigation (Android TV ready)

## Internationalization (Future)

- i18n framework integration ready
- RTL language support
- Date/time localization
- Number formatting per locale

---

**Architecture Version**: 1.0  
**Last Updated**: January 2024
