# Quest Wellness App 🗡️⚔️

A gamified wellness application built with React Native and Expo that turns health tracking into an exciting quest-based adventure.

## Features

### 🎮 Quest-Based Gamification
- Daily missions and weekly challenges
- XP and level progression system
- Quest boards with active missions tracking
- Reward points for completing health activities

### 📊 Core Tracking Features
1. **Sleep Tracker** 🌙 - Log and track sleep patterns
2. **Workout Tracker** 💪 - Record exercises and fitness activities
3. **Activity Log** 📋 - Quick logging for daily health tasks
4. **Rewards Hub** 🏆 - Redeem points for real-world rewards
5. **Quest Board** ⚔️ - View and complete active quests

### 🎨 Design Theme
- Quest/RPG-inspired UI with magical accents
- Dark theme with purple, gold, and mystic color palette
- Engaging progress indicators and XP displays
- Custom quest cards and achievement badges

## Tech Stack

- **Framework**: React Native + Expo
- **Navigation**: React Navigation (Bottom Tabs + Stack)
- **State Management**: Redux Toolkit
- **Backend**: Firebase (Authentication, Firestore, Cloud Functions)
- **Language**: TypeScript
- **Additional**: TensorFlow Lite, react-native-vision-camera

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components (Button, Card, Input)
│   └── quest/           # Quest-specific components (QuestCard, LevelDisplay)
├── navigation/
│   ├── AuthNavigator.tsx
│   ├── TabNavigator.tsx
│   └── RootNavigator.tsx
├── screens/
│   ├── auth/            # Welcome, SignIn, SignUp
│   ├── dashboard/       # QuestBoardScreen
│   ├── sleep/           # SleepTrackerScreen
│   ├── workout/         # WorkoutTrackerScreen
│   ├── activity/        # ActivityLogScreen
│   └── rewards/         # RewardsScreen
├── services/
│   ├── firebase.ts      # Firebase configuration
│   └── authService.ts   # Authentication helpers
├── store/
│   ├── slices/          # Redux slices (user, quest)
│   ├── hooks.ts         # Typed Redux hooks
│   └── index.ts         # Store configuration
├── theme/
│   ├── colors.ts
│   ├── typography.ts
│   ├── spacing.ts
│   └── index.ts
└── types/
    └── index.ts         # TypeScript type definitions
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Copy your Firebase config
5. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

6. Fill in your Firebase credentials in `.env`

### 3. Firestore Database Schema

Create the following collections in Firestore:

#### Users Collection
```
users/
  {userId}/
    uid: string
    email: string
    displayName: string
    university: string (optional)
    level: number
    xp: number
    points: number
    createdAt: timestamp
```

#### Quests Collection
```
quests/
  {questId}/
    title: string
    description: string
    type: 'daily' | 'weekly' | 'challenge'
    xpReward: number
    pointsReward: number
    category: 'sleep' | 'workout' | 'activity' | 'general'
    target: number
```

#### User Quests Collection
```
users/{userId}/quests/
  {questId}/
    status: 'active' | 'completed' | 'locked'
    progress: number
    startedAt: timestamp
    completedAt: timestamp (optional)
```

#### Sleep Logs Collection
```
users/{userId}/sleepLogs/
  {logId}/
    date: timestamp
    bedTime: timestamp
    wakeTime: timestamp
    duration: number
    quality: 1-5
    notes: string (optional)
```

#### Workouts Collection
```
users/{userId}/workouts/
  {workoutId}/
    date: timestamp
    type: string
    duration: number
    intensity: 'low' | 'medium' | 'high'
    exercises: array
    caloriesBurned: number (optional)
```

### 4. Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      match /sleepLogs/{logId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /workouts/{workoutId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /quests/{questId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
    
    match /quests/{questId} {
      allow read: if request.auth != null;
    }
  }
}
```

## Running the App

### iOS Simulator (macOS only)
```bash
npm run ios
```

### Android Emulator
```bash
npm run android
```

### Web Browser
```bash
npm run web
```

### Physical Device
1. Install Expo Go app from App Store or Play Store
2. Run `npm start`
3. Scan the QR code with your device

## Development

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser

### State Management

The app uses Redux Toolkit for state management:

- **User Slice**: Manages user profile, XP, points, and level
- **Quest Slice**: Manages active quests, progress, and completion

### Firebase Services

- **Authentication**: Email/password authentication
- **Firestore**: Real-time database for user data, quests, logs
- **Cloud Functions**: (Ready for future implementation)

## Features Roadmap

### Current Phase (Completed) ✅
- Project initialization with Expo
- Firebase configuration
- Quest-themed navigation
- 5 main screens with placeholder content
- User authentication
- Basic Redux state management
- Quest/RPG themed design system

### Next Phase
- [ ] Full sleep tracking functionality
- [ ] Workout exercise library
- [ ] Real-time activity logging
- [ ] Push notifications for quest reminders
- [ ] Social features (leaderboards, teams)
- [ ] University-specific challenges
- [ ] AI-powered insights with TensorFlow
- [ ] Camera-based exercise form checking
- [ ] Advanced analytics dashboard

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - feel free to use this project for your own wellness app!

## Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ for wellness warriors everywhere!** 🗡️💪
