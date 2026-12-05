import { createContext, useContext } from "react"

// user: login থাকলে Firebase-এর User, না থাকলে null
// loading: Firebase-কে জিজ্ঞেস করা শেষ হয়নি
// isAdmin: email নিয়ম অনুযায়ী Admin কিনা
export const AuthContext = createContext({ user: null, loading: true, isAdmin: false })

// যেকোনো component-এ useAuth() লিখে user পাওয়া যায়
export function useAuth() {
  return useContext(AuthContext)
}
