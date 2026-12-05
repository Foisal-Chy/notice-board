import { useEffect, useState } from "react"
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore"
import { db } from "@/lib/firebase"
import { getFirestoreErrorMessage } from "@/lib/firestoreErrors"
import { useAuth } from "@/context/auth"
import { NoticesContext } from "@/context/notices"

export default function NoticesProvider({ children }) {
  const { user } = useAuth()
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    // "notices" collection-কে real-time শোনা: কেউ বদলালেই সাথে সাথে আসে
    const q = query(collection(db, "notices"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setNotices(
          snapshot.docs.map((d) => ({ id: d.id, ...d.data({ serverTimestamps: "estimate" }) }))
        )
        setError("")
        setLoading(false)
      },
      (err) => {
        setError(getFirestoreErrorMessage(err))
        setLoading(false)
      }
    )
    return unsubscribe // cleanup: listener বন্ধ
  }, [])

  // নতুন notice যোগ (Create)
  const addNotice = (data) =>
    addDoc(collection(db, "notices"), {
      ...data,
      createdBy: user.email,
      createdAt: serverTimestamp(),
    })

  // notice বদল (Update)
  const updateNotice = (id, data) =>
    updateDoc(doc(db, "notices", id), { ...data, updatedAt: serverTimestamp() })

  // notice মোছা (Delete)
  const deleteNotice = (id) => deleteDoc(doc(db, "notices", id))

  return (
    <NoticesContext.Provider
      value={{ notices, loading, error, addNotice, updateNotice, deleteNotice }}
    >
      {children}
    </NoticesContext.Provider>
  )
}
