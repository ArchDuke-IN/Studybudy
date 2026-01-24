# Quest Wellness - Complete Setup Guide

## 1. Firebase Setup

### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "Quest Wellness"
4. Enable/Disable Google Analytics (your choice)
5. Click "Create project"

### Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Click on **Sign-in method** tab
4. Enable **Email/Password**
5. Click "Save"

### Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Choose **Start in test mode** (for development)
4. Select your preferred location
5. Click "Enable"

### Configure Security Rules

1. In Firestore Database, go to **Rules** tab
2. Copy contents from `firestore.rules` file
3. Paste into the rules editor
4. Click "Publish"

### Enable Storage (Optional)

1. In Firebase Console, go to **Storage**
2. Click "Get started"
3. Choose **Start in test mode**
4. Copy contents from `storage.rules` file
5. Paste into the rules editor in Storage Rules tab
6. Click "Publish"

### Get Firebase Configuration

1. In Firebase Console, click the gear icon ⚙️ next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps"
4. Click the web icon `</>`
5. Register your app with nickname: "Quest Wellness Web"
6. Copy the config object

### Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in the Firebase config values from the previous step:
   ```
   EXPO_PUBLIC_FIREBASE_API_KEY=your-api-key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   EXPO_PUBLIC_FIREBASE_APP_ID=your-app-id
   ```

## 2. Initialize Firestore Collections

### Create Sample Quests

1. In Firestore, create collection `quests`
2. Add documents with the following structure:

**Daily Quest Example:**
```json
{
  "title": "Morning Warrior",
  "description": "Log 7 hours of sleep for 3 consecutive nights",
  "type": "daily",
  "xpReward": 100,
  "pointsReward": 50,
  "category": "sleep",
  "target": 3,
  "active": true
}
```

**Weekly Quest Example:**
```json
{
  "title": "Fitness Champion",
  "description": "Complete 5 workouts this week",
  "type": "weekly",
  "xpReward": 500,
  "pointsReward": 250,
  "category": "workout",
  "target": 5,
  "active": true
}
```

**Challenge Quest Example:**
```json
{
  "title": "Wellness Master",
  "description": "Log activities for 30 consecutive days",
  "type": "challenge",
  "xpReward": 2000,
  "pointsReward": 1000,
  "category": "activity",
  "target": 30,
  "active": true
}
```

### Create Sample Rewards

1. In Firestore, create collection `rewards`
2. Add documents with the following structure:

```json
{
  "title": "Coffee Discount",
  "description": "20% off at campus coffee shop",
  "pointsCost": 500,
  "category": "discount",
  "icon": "☕",
  "available": true
}
```

## 3. Local Development Setup

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm start
```

This will open Expo Dev Tools in your browser.

### Run on Different Platforms

**iOS (macOS only):**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

**Web:**
```bash
npm run web
```

**Physical Device:**
1. Install Expo Go app from App Store or Google Play
2. Scan the QR code from the terminal or Expo Dev Tools

## 4. Testing the App

### Test Authentication Flow

1. Launch the app
2. You should see the Welcome screen
3. Click "Begin Your Quest"
4. Fill in the sign-up form:
   - Hero Name: Test User
   - Email: test@example.com
   - Password: test123456
   - University: Test University
5. Click "Create Account"
6. You should be redirected to the Quest Board

### Test Navigation

1. Navigate through all 5 bottom tabs:
   - Quest Board
   - Sleep Tracker
   - Workout Tracker
   - Activity Log
   - Rewards Hub

2. Verify all screens load without errors

### Test Quest Display

1. Go to Quest Board
2. Verify mock quests are displayed
3. Check that:
   - XP and level display correctly
   - Quest progress bars show
   - Points are displayed

## 5. Troubleshooting

### Common Issues

**Problem: Firebase connection error**
- Solution: Verify `.env` file has correct Firebase credentials
- Check that Firebase project is active in Firebase Console

**Problem: "Network request failed" on authentication**
- Solution: Ensure Authentication is enabled in Firebase Console
- Check that Email/Password provider is enabled

**Problem: Firestore permission denied**
- Solution: Verify Firestore rules are published correctly
- Check that you're using the rules from `firestore.rules`

**Problem: App crashes on startup**
- Solution: Clear the cache with `npm start -- --clear`
- Delete `node_modules` and run `npm install` again

**Problem: TypeScript errors**
- Solution: Run `npx tsc --noEmit` to check for type errors
- Most type errors should be resolved with the existing types

## 6. Next Steps

### Implement Real Data Persistence

1. Replace mock data with Firestore queries
2. Add real-time listeners for quests and user data
3. Implement CRUD operations for sleep logs, workouts, and activities

### Add Cloud Functions

1. Initialize Firebase Functions:
   ```bash
   firebase init functions
   ```

2. Create functions for:
   - Quest completion rewards
   - Daily quest reset
   - XP and level calculations
   - Leaderboard updates

### Enhance UI

1. Add animations with React Native Reanimated
2. Implement haptic feedback
3. Add sound effects for quest completion
4. Create custom illustrations for quest types

### Add Advanced Features

1. Push notifications for quest reminders
2. Social features (friends, teams)
3. University leaderboards
4. AI-powered exercise form checking with TensorFlow
5. Integration with health apps (Apple Health, Google Fit)

## 7. Deployment

### Build for iOS

```bash
expo build:ios
```

### Build for Android

```bash
expo build:android
```

### Deploy to App Stores

Follow Expo's [guide to app stores](https://docs.expo.dev/distribution/app-stores/)

## Need Help?

- Check the [README.md](README.md) for project overview
- Review the code comments for implementation details
- Refer to [Expo docs](https://docs.expo.dev/)
- Check [Firebase docs](https://firebase.google.com/docs)
- Open an issue in the repository

---

Happy coding! 🗡️✨
