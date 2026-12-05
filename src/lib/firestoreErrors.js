// Firestore-এর error code-কে সহজ বাংলা message বানায়
export function getFirestoreErrorMessage(error) {
  switch (error?.code) {
    case "permission-denied":
      return "অনুমতি নেই। (Admin email নও, অথবা Firestore Rules এখনো publish করা হয়নি)"
    case "unavailable":
      return "Internet connection পরীক্ষা করো"
    case "not-found":
    case "failed-precondition":
      return "Firestore Database এখনো তৈরি করা হয়নি"
    default:
      return `Firestore error: ${error?.code || "unknown"}`
  }
}
