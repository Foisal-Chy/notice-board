import { createContext, useContext } from "react"

// notices: সব notice-এর তালিকা, loading: প্রথমবার আসা শেষ হয়নি, error: Firestore-এর error
// addNotice / updateNotice / deleteNotice: Firestore-এ লেখার function
export const NoticesContext = createContext({
  notices: [],
  loading: true,
  error: "",
  addNotice: async () => {},
  updateNotice: async () => {},
  deleteNotice: async () => {},
})

export function useNotices() {
  return useContext(NoticesContext)
}
