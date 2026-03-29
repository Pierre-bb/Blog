# Firebase Deployment Guide

## Step 1: Login to Firebase
```bash
firebase login
```
This will open your browser to authenticate with Google.

## Step 2: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name it (e.g., "likha-blog")
4. Copy your project ID

## Step 3: Update .firebaserc
Replace "your-project-id" with your actual Firebase project ID:
```json
{
  "projects": {
    "default": "likha-blog-xxxxx"
  }
}
```

## Step 4: Setup Firestore Database
1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode"
4. Select your region

## Step 5: Update src/firebase.js
1. In Firebase Console, go to Project Settings
2. Scroll to "Your apps" section
3. Click web icon (</>)
4. Copy the firebaseConfig
5. Paste it into src/firebase.js

## Step 6: Build Your App
```bash
npm run build
```

## Step 7: Deploy to Firebase
```bash
firebase deploy
```

Your app will be live at: https://your-project-id.web.app

## Quick Commands:
- `npm run build` - Build production version
- `firebase deploy` - Deploy to Firebase Hosting
- `firebase deploy --only hosting` - Deploy only hosting
- `firebase deploy --only firestore:rules` - Deploy only database rules

## Note:
You don't need to deploy to use the database. The database works immediately after setup.
Deployment is only for hosting your website online.
