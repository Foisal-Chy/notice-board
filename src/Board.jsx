import { Routes, Route } from "react-router-dom"
import { AdminRoute } from "@/components/RouteGuards"
import Dashboard from "@/pages/Dashboard"
import NewNotice from "@/pages/NewNotice"
import EditNotice from "@/pages/EditNotice"
import NoticeDetail from "@/pages/NoticeDetail"
import NotFound from "@/pages/NotFound"

// login করা user যা যা দেখতে পারে
export default function Board() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/notices/new" element={<AdminRoute><NewNotice /></AdminRoute>} />
      <Route path="/notices/:id" element={<NoticeDetail />} />
      <Route path="/notices/:id/edit" element={<AdminRoute><EditNotice /></AdminRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
