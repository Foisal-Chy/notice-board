import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useAuth } from "@/context/auth"
import { useNotices } from "@/context/notices"
import { formatCreated, formatDate } from "@/lib/notices"
import { getFirestoreErrorMessage } from "@/lib/firestoreErrors"
import PageLayout from "@/components/PageLayout"
import DeadlineBadge from "@/components/DeadlineBadge"
import AlertBox from "@/components/AlertBox"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function NoticeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const { notices, loading, deleteNotice } = useNotices()
  const [error, setError] = useState("")

  const notice = notices.find((n) => n.id === id)

  if (loading) {
    return (
      <PageLayout title="Notice">
        <p>Loading...</p>
      </PageLayout>
    )
  }

  if (!notice) {
    return (
      <PageLayout title="Notice not found">
        <p>এই notice পাওয়া যায়নি (হয়তো মুছে ফেলা হয়েছে)।</p>
        <Link to="/" className="text-primary underline">
          Dashboard-এ ফিরে যাও
        </Link>
      </PageLayout>
    )
  }

  const handleDelete = async () => {
    if (!window.confirm(`"${notice.title}" মুছে ফেলবে?`)) return
    try {
      await deleteNotice(notice.id) // Firestore থেকে মোছা
      navigate("/")
    } catch (err) {
      setError(getFirestoreErrorMessage(err))
    }
  }

  return (
    <PageLayout title={notice.title}>
      {error && <AlertBox type="warning">{error}</AlertBox>}

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-muted px-1.5 py-0.5 text-xs font-medium">
              {notice.type === "deadline" ? "Deadline" : "Notice"}
            </span>
            <span className="text-sm text-muted-foreground">{notice.course}</span>
            <DeadlineBadge deadline={notice.deadline} />
          </div>
          {notice.deadline && (
            <CardTitle>Deadline: {formatDate(notice.deadline)}</CardTitle>
          )}
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap">{notice.description}</p>
          <p className="text-xs text-muted-foreground">
            Posted by {notice.createdBy} {formatCreated(notice.createdAt)}
          </p>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => navigate("/")}>
          Back
        </Button>
        {isAdmin && (
          <>
            <Button asChild>
              <Link to={`/notices/${notice.id}/edit`}>Edit</Link>
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </>
        )}
      </div>
    </PageLayout>
  )
}
