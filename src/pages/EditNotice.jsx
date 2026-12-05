import { Link, useNavigate, useParams } from "react-router-dom"
import { useNotices } from "@/context/notices"
import PageLayout from "@/components/PageLayout"
import NoticeForm from "@/components/NoticeForm"
import { Card, CardContent } from "@/components/ui/card"

export default function EditNotice() {
  const { id } = useParams() // URL-এর :id (Firestore-এর document id, string)
  const navigate = useNavigate()
  const { notices, loading, updateNotice } = useNotices()

  const notice = notices.find((n) => n.id === id)

  if (loading) {
    return (
      <PageLayout title="Edit Notice">
        <p>Loading...</p>
      </PageLayout>
    )
  }

  if (!notice) {
    return (
      <PageLayout title="Notice not found">
        <Link to="/" className="text-primary underline">
          Dashboard-এ ফিরে যাও
        </Link>
      </PageLayout>
    )
  }

  const handleSubmit = async (values) => {
    await updateNotice(notice.id, values) // Firestore-এ বদল
    navigate(`/notices/${notice.id}`)
  }

  return (
    <PageLayout title="Edit Notice">
      <Card>
        <CardContent>
          <NoticeForm initialValues={notice} submitLabel="Save Changes" onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </PageLayout>
  )
}
