# Firebase Setup Instructions

## Steps to connect your database:

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Sign in with your Google account

2. **Create a New Project**
   - Click "Add project"
   - Enter project name (e.g., "likha-blog")
   - Follow the setup wizard

3. **Create Firestore Database**
   - In your project, go to "Build" → "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode" (for development)
   - Select a location closest to you

4. **Get Your Firebase Config**
   - Go to Project Settings (gear icon)
   - Scroll down to "Your apps"
   - Click the web icon (</>)
   - Register your app
   - Copy the firebaseConfig object

5. **Update src/firebase.js**
   - Replace the placeholder values with your actual Firebase config:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_ACTUAL_API_KEY",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "your-app-id"
   };
   ```

6. **Set Firestore Rules (Optional for production)**
   - Go to Firestore Database → Rules
   - For public read/write without authentication:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /posts/{post} {
         allow read: if true;
         allow write: if true;
       }
     }
   }
   ```

7. **Run Your App**
   ```bash
   npm run dev
   ```

Now everyone can post and see posts in real-time without creating an account!
