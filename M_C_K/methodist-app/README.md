# Methodist Portal

A modern web application for the Methodist community built with React and Firebase.

## Features

- 🔐 **Authentication**: Email/password and Google sign-in with 6-digit verification codes
- 📝 **Notes Management**: Create, edit, delete, and persist notes with cloud sync
- 🔍 **Search & Filter**: Search notes and filter by category
- 🏷️ **Categories**: Organize notes with categories (Prayer, Reflection, Sermon Notes, General)
- 📤 **Export**: Export notes to JSON format
- 🎨 **Beautiful UI**: Responsive design with smooth animations
- ⚡ **Toast Notifications**: Real-time feedback for all actions
- 🔒 **Secure**: Environment variables for sensitive configuration
- ♿ **Accessible**: ARIA labels and keyboard navigation support
- 📧 **Email Verification**: 6-digit code verification sent to email

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Firebase CLI (`npm install -g firebase-tools`)

### Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd methodist-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a Firebase project and get your credentials
5. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
6. Add your Firebase configuration to `.env`:
   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```
7. Enable Authentication in your Firebase Console:
   - Email/Password provider
   - Google provider
8. Enable Firestore Database in your Firebase Console:
   - Create a database in test mode initially
   - Add the following rules for production:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /notes/{noteId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
       match /verificationCodes/{email} {
         allow read, write: if false; // Only accessible via Cloud Functions
       }
     }
   }
   ```

### Cloud Functions Setup (Email Verification)

The app uses Firebase Cloud Functions to send 6-digit verification codes via email.

1. Navigate to the functions directory:
   ```bash
   cd functions
   ```

2. Install function dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables for email sending:
   ```bash
   firebase functions:config:set email.user="your-email@gmail.com" email.password="your-app-password"
   ```
   - For Gmail, you'll need an [App Password](https://support.google.com/accounts/answer/185833)
   - Alternatively, you can use other email services like SendGrid, Mailgun, etc.

4. Deploy the functions:
   ```bash
   firebase deploy --only functions
   ```

5. Enable Cloud Functions in your Firebase project (if not already enabled)

### Ensuring Emails Arrive in Inbox (Not Spam)

By default, emails sent from personal Gmail accounts may be marked as spam. Follow these steps to improve email deliverability:

#### For Gmail Sender Account:

1. **Enable 2-Factor Authentication** on the Gmail account sending emails
   - Go to Google Account → Security → 2-Step Verification

2. **Create an App Password**
   - Go to Google Account → Security → App passwords
   - Select "Mail" and "Other (Custom name)"
   - Enter "Methodist App" and copy the generated password
   - Use this password in `firebase functions:config:set email.password`

3. **Configure Gmail Settings**
   - In Gmail, go to Settings → See all settings → Filters and blocked addresses
   - Create a filter: Click "Create a new filter"
   - In "Has the words" field: `from:your-email@gmail.com`
   - Click "Create filter" and check "Never send to Spam"
   - Apply to existing messages if prompted

4. **Add Sender Email to Contacts**
   - Recipients should add the sender email to their contacts
   - This helps email providers recognize the sender as legitimate

#### For Email Recipients:

1. **Add Sender to Contacts**
   - Ask users to add the sender email to their contacts/address book

2. **Check Spam/Junk Folders**
   - Initially, ask users to check spam/junk folders
   - If found, mark as "Not Spam" and add to contacts

3. **Whitelist the Sender**
   - In email clients (Gmail, Outlook, etc.), create a filter to never mark as spam

#### For Better Deliverability (Recommended):

For production applications, consider using professional email services:

1. **SendGrid** (free tier available)
   - Set up SPF and DKIM records for your domain
   - Higher deliverability rates
   - Detailed analytics

2. **Mailgun** (free tier available)
   - Similar features to SendGrid
   - Good for transactional emails

3. **Firebase Extension: Trigger Email**
   - Built specifically for Firebase
   - Uses SendGrid under the hood
   - Easier integration with Firestore

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Create a production build:
```bash
npm run build
```

## Project Structure

```
methodist-app/
├── src/
│   ├── components/
│   │   ├── Auth.jsx        # Authentication component with verification codes
│   │   ├── Notes.jsx       # Notes management component
│   │   └── Toast.jsx       # Toast notification component
│   ├── hooks/
│   │   ├── useNotes.js     # Notes state management hook (Firestore)
│   │   └── useToast.js     # Toast notifications hook
│   ├── firebase.js         # Firebase configuration
│   ├── App.jsx             # Main application component
│   ├── App.css             # Global styles
│   └── main.jsx            # Application entry point
├── functions/
│   ├── index.js            # Cloud Functions for email verification
│   └── package.json        # Functions dependencies
├── .env                    # Environment variables (gitignored)
├── .env.example             # Example environment file
└── package.json
```

## How Email Verification Works

1. User signs up or logs in with email/password
2. If email is not verified, a 6-digit code is generated
3. The code is stored in Firestore with a 10-minute expiration
4. The code is sent to the user's email via the Cloud Function
5. User enters the 6-digit code in the UI
6. The code is validated against Firestore
7. On success, the user is logged in and email is marked as verified

## Note Categories

- **Prayer**: For prayer requests and prayer notes
- **Reflection**: Personal spiritual reflections
- **Sermon Notes**: Take notes during sermons
- **General**: Default category for miscellaneous notes

## Technologies

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Firebase** - Authentication, Firestore, and Cloud Functions
- **Firebase Admin SDK** - Server-side operations
- **Nodemailer** - Email sending
- **React Icons** - Icon library
- **Custom Toast** - Notification system

## License

MIT License
