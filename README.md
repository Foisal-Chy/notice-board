# Class Notice & Deadline Board

React + Vite + JavaScript (JSX) + Tailwind CSS + shadcn/ui + Firebase Authentication (custom email rules) + Cloud Firestore.

- Only emails from allowed domains can sign up / log in (`src/lib/emailRules.js`).
- **Admin** emails can post, edit and delete notices/deadlines. Everyone else is a **Student** and can only read.
- Notices are stored in Firestore and update in real time. Deadlines show a live countdown.

## Setup
1. Create a Firebase project, add a Web app, enable **Authentication → Email/Password**, and create a **Firestore Database**.
2. Copy `.env.example` to `.env` and fill in the Firebase config values.
3. In `src/lib/emailRules.js` and `firestore.rules`, replace `your-email@gmail.com` with your own email (lowercase); then publish `firestore.rules` in Firebase Console → Firestore → Rules.
4. Run:
```bash
npm install
npm run dev
```
