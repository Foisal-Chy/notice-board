import { Navigate } from "react-router-dom"
import { useAuth } from "@/context/auth"

function LoadingScreen() {
  return <p className="p-8 text-center text-muted-foreground">Loading...</p>
}

// login না থাকলে /login-এ পাঠায়
export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

// login থাকলে আর /login বা /signup দেখাবে না, Dashboard-এ পাঠায়
export function PublicOnlyRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (user) return <Navigate to="/" replace />
  return <>{children}</>
}

// শুধু Admin email-এর জন্য; Student হলে Dashboard-এ ফেরত পাঠায়
export function AdminRoute({ children }) {
  const { isAdmin } = useAuth()
  if (!isAdmin) return <Navigate to="/" replace />
  return <>{children}</>
}
