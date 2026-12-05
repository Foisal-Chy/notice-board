import { FirebaseError } from "firebase/app"

// Firebase-এর error code-কে সহজ বাংলা message বানায়
export function getAuthErrorMessage(error) {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "এই email দিয়ে আগেই account খোলা আছে"
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Email বা password ভুল"
      case "auth/invalid-email":
        return "Email-এর format ঠিক নেই"
      case "auth/weak-password":
        return "Password কমপক্ষে ৬ অক্ষরের হতে হবে"
      case "auth/too-many-requests":
        return "অনেকবার চেষ্টা করেছো, একটু পরে আবার চেষ্টা করো"
      case "auth/network-request-failed":
        return "Internet connection পরীক্ষা করো"
      case "auth/operation-not-allowed":
        return "Firebase Console-এ Email/Password sign-in চালু করা হয়নি"
      default:
        return `Firebase error: ${error.code}`
    }
  }
  return "কিছু একটা ভুল হয়েছে, আবার চেষ্টা করো"
}
