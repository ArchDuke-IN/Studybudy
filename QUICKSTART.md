# Quest Wellness - Quick Start Guide

Get your wellness quest app up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Expo Go app on your phone (iOS/Android) OR
- iOS Simulator (macOS) OR Android Emulator

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Firebase (Optional for Demo)

For demo purposes, the app will work without Firebase configuration. However, authentication and data persistence won't work.

To fully set up Firebase:

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Copy `.env.example` to `.env`
5. Fill in your Firebase credentials

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed Firebase setup instructions.

## Step 3: Start the Development Server

```bash
npm start
```

This will start the Expo development server and show a QR code.

## Step 4: Run the App

### Option A: Physical Device (Easiest)
1. Install **Expo Go** from App Store or Google Play
2. Scan the QR code with your phone's camera
3. The app will open in Expo Go

### Option B: iOS Simulator (macOS only)
```bash
npm run ios
```

### Option C: Android Emulator
1. Start Android Studio and launch an emulator
2. Run:
```bash
npm run android
```

### Option D: Web Browser
```bash
npm run web
```

## What You'll See

### 1. Welcome Screen
- First screen with "Begin Your Quest" button
- Options to sign up or sign in

### 2. Without Firebase Setup
- You'll see error messages when trying to authenticate
- The app will still display the UI and navigation

### 3. With Firebase Setup
- Full authentication flow works
- Sign up creates a new user account
- User data persists in Firestore
- All screens are accessible

## Main Features to Explore

### Quest Board Tab 🗡️
- View active quests
- See your level and XP progress
- Track quest points

### Sleep Tracker Tab 🌙
- Log sleep hours
- View sleep statistics
- Track sleep quality

### Workout Tracker Tab 💪
- Log workouts
- Track exercise duration
- Monitor fitness progress

### Activity Log Tab 📋
- Quick log daily activities
- Track health habits
- Build daily streaks

### Rewards Hub Tab 🏆
- View available rewards
- Redeem quest points
- Track achievement badges

## Demo Mode (No Firebase Required)

The app includes mock data for demonstration:
- Sample quests on Quest Board
- Mock statistics on tracker screens
- Example rewards and achievements

Perfect for exploring the UI and navigation!

## Common Issues

### "Network request failed"
**Solution:** Firebase not configured. Either:
- Set up Firebase (see SETUP_GUIDE.md)
- Explore app in demo mode

### QR code not scanning
**Solution:**
- Make sure phone and computer are on same network
- Try typing the URL manually in Expo Go

### App crashes on startup
**Solution:**
```bash
npm start -- --clear
```

### TypeScript errors
**Solution:**
```bash
npx tsc --noEmit
```

## Next Steps

1. **Complete Firebase Setup** - Follow [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. **Add Real Data** - Replace mock data with Firestore queries
3. **Customize** - Update colors, add features
4. **Deploy** - Build for iOS/Android app stores

## Need Help?

- 📖 Read [README.md](README.md) for full documentation
- 🏗️ See [ARCHITECTURE.md](ARCHITECTURE.md) for technical details
- 🔧 Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup
- 💬 Open an issue in the repository

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Native Documentation](https://reactnative.dev/)

---

**Ready to start your wellness quest? Let's go!** 🗡️💪✨
