import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "@/context/auth"
import { useNotices } from "@/context/notices"
import { getDaysLeft, sortNotices } from "@/lib/notices"
import { isAdminConfigured } from "@/lib/emailRules"
import PageLayout from "@/components/PageLayout"
import StatCard from "@/components/StatCard"
import NoticeCard from "@/components/NoticeCard"
import AlertBox from "@/components/AlertBox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const FILTERS = [
  { value: "all", label: "All" },
  { value: "deadline", label: "Deadlines" },
  { value: "notice", label: "Notices" },
]

export default function Dashboard() {
  const { isAdmin } = useAuth()
  const { notices, loading, error } = useNotices()
  const [typeFilter, setTypeFilter] = useState("all")
  const [search, setSearch] = useState("")

  // stats
  const upcoming = notices.filter((n) => n.deadline && getDaysLeft(n.deadline) >= 0)
  const dueSoon = upcoming.filter((n) => getDaysLeft(n.deadline) <= 3)

  // filter + search + sort
  const keyword = search.trim().toLowerCase()
  const visible = sortNotices(
    notices.filter((n) => {
      if (typeFilter !== "all" && n.type !== typeFilter) return false
      if (!keyword) return true
      return [n.title, n.course, n.description].some((text) =>
        (text || "").toLowerCase().includes(keyword)
      )
    })
  )

  return (
    <PageLayout title="Notice Board">
      {!isAdminConfigured() && (
        <AlertBox type="warning">
          কেউ এখনো Admin নয়! src/lib/emailRules.js-এ ADMIN_EMAILS-এ নিজের email বসাও।
        </AlertBox>
      )}
      {!isAdmin && (
        <AlertBox type="success">
          তুমি Student হিসেবে ঢুকেছো। শুধু notice দেখতে পারবে, নতুন notice দিতে পারবে না।
        </AlertBox>
      )}
      {error && <AlertBox type="warning">{error}</AlertBox>}

      <div className="grid grid-cols-3 gap-3">
        <StatCard title="Total" value={notices.length} />
        <StatCard title="Upcoming deadlines" value={upcoming.length} />
        <StatCard title="Due in 3 days" value={dueSoon.length} />
      </div>

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Title, course বা বিস্তারিত দিয়ে খোঁজো..."
      />

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Button
            key={f.value}
            size="sm"
            variant={typeFilter === f.value ? "default" : "outline"}
            onClick={() => setTypeFilter(f.value)}
          >
            {f.label}
          </Button>
        ))}
      </div>

      {loading ? (
        <p className="py-8 text-center text-muted-foreground">Loading...</p>
      ) : visible.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          কোনো notice নেই।{" "}
          {isAdmin && (
            <Link to="/notices/new" className="font-medium text-primary underline">
              প্রথম notice দাও
            </Link>
          )}
        </p>
      ) : (
        <div className="space-y-3">
          {visible.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>
      )}
    </PageLayout>
  )
}
