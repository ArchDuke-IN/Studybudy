# Quest Wellness - Architecture Documentation

## Overview

Quest Wellness is a gamified wellness tracking app built with React Native and Expo. It uses a quest-based system to motivate users to maintain healthy habits through sleep tracking, workout logging, and daily activities.

## Technology Stack

### Frontend
- **React Native** (0.81.5) - Mobile app framework
- **Expo** (~54.0) - Development and build platform
- **TypeScript** (~5.9) - Type safety

### Navigation
- **React Navigation** (v7) - Navigation framework
  - Bottom Tabs - Main app navigation
  - Native Stack - Auth flow navigation

### State Management
- **Redux Toolkit** (v2.11) - Global state management
- **React Redux** (v9.2) - React bindings for Redux

### Backend & Services
- **Firebase** (v12.8)
  - Authentication - User auth (email/password)
  - Firestore - NoSQL database
  - Cloud Functions - Serverless backend (future)
  - Storage - File storage (future)

### AI/ML (Future)
- **TensorFlow.js** (v4.22)
- **TensorFlow React Native** (v1.0)
- **React Native Vision Camera** (v4.7) - Camera functionality

### UI Libraries
- **React Native Safe Area Context** (v5.6) - Safe area handling
- **React Native Screens** (v4.20) - Native screen primitives

## Project Structure

```
quest-wellness/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── index.ts
│   │   └── quest/
│   │       ├── QuestCard.tsx
│   │       ├── LevelDisplay.tsx
│   │       └── index.ts
│   ├── navigation/
│   │   ├── AuthNavigator.tsx
│   │   ├── TabNavigator.tsx
│   │   └── RootNavigator.tsx
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── WelcomeScreen.tsx
│   │   │   ├── SignUpScreen.tsx
│   │   │   ├── SignInScreen.tsx
│   │   │   └── index.ts
│   │   ├── dashboard/
│   │   │   ├── QuestBoardScreen.tsx
│   │   │   └── index.ts
│   │   ├── sleep/
│   │   │   ├── SleepTrackerScreen.tsx
│   │   │   └── index.ts
│   │   ├── workout/
│   │   │   ├── WorkoutTrackerScreen.tsx
│   │   │   └── index.ts
│   │   ├── activity/
│   │   │   ├── ActivityLogScreen.tsx
│   │   │   └── index.ts
│   │   └── rewards/
│   │       ├── RewardsScreen.tsx
│   │       └── index.ts
│   ├── services/
│   │   ├── firebase.ts
│   │   └── authService.ts
│   ├── store/
│   │   ├── slices/
│   │   │   ├── userSlice.ts
│   │   │   └── questSlice.ts
│   │   ├── hooks.ts
│   │   └── index.ts
│   ├── theme/
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── index.ts
│   ├── types/
│   │   └── index.ts
│   └── utils/
├── assets/
├── App.tsx
├── index.ts
├── app.json
├── package.json
├── tsconfig.json
├── .gitignore
├── .env.example
├── README.md
├── SETUP_GUIDE.md
├── ARCHITECTURE.md
├── firestore.rules
└── storage.rules
```

## Core Components

### 1. Authentication Flow

**Files:**
- `src/navigation/AuthNavigator.tsx`
- `src/screens/auth/WelcomeScreen.tsx`
- `src/screens/auth/SignUpScreen.tsx`
- `src/screens/auth/SignInScreen.tsx`
- `src/services/authService.ts`

**Flow:**
1. User opens app → sees WelcomeScreen
2. User chooses Sign Up or Sign In
3. Firebase Authentication validates credentials
4. User data is fetched from Firestore
5. User object is stored in Redux
6. Navigation switches to TabNavigator

### 2. Main App Navigation

**File:** `src/navigation/TabNavigator.tsx`

**5 Main Tabs:**
1. **Quest Board** - View and track active quests
2. **Sleep** - Log and view sleep patterns
3. **Workout** - Track workouts and exercises
4. **Activity** - Quick log daily health activities
5. **Rewards** - View and redeem quest points

### 3. State Management

**Files:**
- `src/store/index.ts` - Store configuration
- `src/store/hooks.ts` - Typed hooks
- `src/store/slices/userSlice.ts` - User state
- `src/store/slices/questSlice.ts` - Quest state

**User State:**
```typescript
{
  user: {
    uid: string;
    email: string;
    displayName: string;
    university?: string;
    level: number;
    xp: number;
    points: number;
    createdAt: Date;
  } | null;
  loading: boolean;
  error: string | null;
}
```

**Quest State:**
```typescript
{
  quests: Quest[];
  activeQuests: Quest[];
  completedQuests: Quest[];
  loading: boolean;
  error: string | null;
}
```

### 4. Design System

**Theme Structure:**
```typescript
theme = {
  colors: {
    primary: { main, light, dark },
    secondary: { main, light, dark },
    accent: { magic, gold, mystic },
    background: { primary, secondary, card },
    text: { primary, secondary, muted },
    status: { success, warning, error, info },
    quest: { active, completed, locked }
  },
  typography: {
    fontSizes: { xs, sm, base, lg, xl, 2xl, 3xl, 4xl },
    fontWeights: { normal, medium, semibold, bold, extrabold },
    lineHeights: { tight, normal, relaxed }
  },
  spacing: { xs, sm, md, lg, xl, 2xl, 3xl }
}
```

## Data Models

### User
```typescript
interface User {
  uid: string;
  email: string;
  displayName: string;
  university?: string;
  level: number;
  xp: number;
  points: number;
  createdAt: Date;
}
```

### Quest
```typescript
interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'challenge';
  xpReward: number;
  pointsReward: number;
  status: 'active' | 'completed' | 'locked';
  progress: number;
  target: number;
  category: 'sleep' | 'workout' | 'activity' | 'general';
  deadline?: Date;
}
```

### SleepLog
```typescript
interface SleepLog {
  id: string;
  userId: string;
  date: Date;
  bedTime: Date;
  wakeTime: Date;
  duration: number;
  quality: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}
```

### Workout
```typescript
interface Workout {
  id: string;
  userId: string;
  date: Date;
  type: string;
  duration: number;
  intensity: 'low' | 'medium' | 'high';
  exercises: Exercise[];
  caloriesBurned?: number;
  notes?: string;
}
```

## Firebase Structure

### Firestore Collections

```
/users/{userId}
  - uid: string
  - email: string
  - displayName: string
  - university: string
  - level: number
  - xp: number
  - points: number
  - createdAt: timestamp

/users/{userId}/sleepLogs/{logId}
  - date: timestamp
  - bedTime: timestamp
  - wakeTime: timestamp
  - duration: number
  - quality: number (1-5)
  - notes: string

/users/{userId}/workouts/{workoutId}
  - date: timestamp
  - type: string
  - duration: number
  - intensity: string
  - exercises: array
  - caloriesBurned: number

/users/{userId}/activityLogs/{logId}
  - date: timestamp
  - type: string
  - description: string
  - points: number
  - xp: number

/users/{userId}/quests/{questId}
  - status: string
  - progress: number
  - startedAt: timestamp
  - completedAt: timestamp

/quests/{questId}
  - title: string
  - description: string
  - type: string
  - xpReward: number
  - pointsReward: number
  - category: string
  - target: number
  - active: boolean

/rewards/{rewardId}
  - title: string
  - description: string
  - pointsCost: number
  - category: string
  - icon: string
  - available: boolean
```

## Key Features

### 1. Quest System
- Daily missions that reset every 24 hours
- Weekly challenges that reset every Monday
- Long-term challenges for dedicated users
- Progress tracking with visual indicators
- XP and points rewards

### 2. Gamification Elements
- **Levels**: Increase as users gain XP
- **XP (Experience Points)**: Earned by completing quests
- **Points**: Currency for redeeming rewards
- **Achievements**: Unlockable badges
- **Progress Bars**: Visual feedback on quest completion

### 3. Tracking Features
- **Sleep Tracking**: Log bed/wake times, duration, quality
- **Workout Logging**: Record exercises, sets, reps, duration
- **Activity Logging**: Quick log health tasks (water, meals, walks)

### 4. Rewards System
- Redeem points for real-world rewards
- University-specific perks and discounts
- Achievement badges for milestones
- Leaderboards (future)

## Security

### Firestore Rules
- Users can only read/write their own data
- Global quests are read-only for all authenticated users
- Admin-only write access for global collections

### Authentication
- Email/password authentication via Firebase
- Secure password requirements (enforced client-side)
- User data encrypted in transit and at rest

## Performance Considerations

### State Management
- Redux for global state (user, quests)
- Local component state for UI interactions
- Memoization for expensive computations

### Data Fetching
- Real-time listeners for quest updates
- Pagination for large lists (future)
- Caching with AsyncStorage (future)

### Optimizations
- Image optimization with Expo Image
- Lazy loading for screens
- Code splitting by route

## Future Enhancements

### Phase 2
- [ ] Real-time quest synchronization
- [ ] Push notifications
- [ ] Social features (friends, teams)
- [ ] University leaderboards
- [ ] More detailed analytics

### Phase 3
- [ ] AI-powered exercise form checking (TensorFlow)
- [ ] Camera-based posture analysis
- [ ] Personalized workout recommendations
- [ ] Integration with health apps (Apple Health, Google Fit)

### Phase 4
- [ ] Multiplayer challenges
- [ ] University vs University competitions
- [ ] Sponsored rewards
- [ ] Premium subscription features

## Development Workflow

### Local Development
```bash
npm install
npm start
```

### Testing
```bash
# TypeScript check
npx tsc --noEmit

# Run on platforms
npm run ios
npm run android
npm run web
```

### Building
```bash
# Production build
expo build:ios
expo build:android
```

## Contributing Guidelines

1. Follow TypeScript strict mode
2. Use the design system (theme) for all styling
3. Create reusable components in `src/components`
4. Use Redux for global state, local state for UI
5. Write meaningful commit messages
6. Test on both iOS and Android

## Support

For questions or issues:
- Check [README.md](README.md) for general info
- See [SETUP_GUIDE.md](SETUP_GUIDE.md) for setup help
- Review code comments for implementation details
- Open an issue in the repository

---

**Last Updated:** January 2024  
**Version:** 1.0.0
