import { Routes, Route } from "react-router-dom"
import { isFirebaseConfigured } from "@/lib/firebase"
import AuthProvider from "@/context/AuthProvider"
import NoticesProvider from "@/context/NoticesProvider"
import { ProtectedRoute, PublicOnlyRoute } from "@/components/RouteGuards"
import SetupNeeded from "@/components/SetupNeeded"
import Login from "@/pages/Login"
import Signup from "@/pages/Signup"
import Board from "@/Board"

export default function App() {
  // .env বসানো না থাকলে সাদা পেজের বদলে নির্দেশনা দেখাও
  if (!isFirebaseConfigured) return <SetupNeeded />

  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
        <Route path="/signup" element={<PublicOnlyRoute><Signup /></PublicOnlyRoute>} />
        {/* বাকি সব URL শুধু login করা user দেখতে পাবে; তখনই Firestore শোনা শুরু */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <NoticesProvider>
                <Board />
              </NoticesProvider>
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  )
}
