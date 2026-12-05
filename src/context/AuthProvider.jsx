import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { isAdminEmail } from "@/lib/emailRules"
import { AuthContext } from "@/context/auth"

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Firebase login/logout বদলালেই এই function চলে
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return unsubscribe // component মুছে গেলে listener বন্ধ (cleanup)
  }, [])

  // custom email rule: email Admin list-এ থাকলে Admin
  const isAdmin = isAdminEmail(user?.email)

  return <AuthContext.Provider value={{ user, loading, isAdmin }}>{children}</AuthContext.Provider>
}
