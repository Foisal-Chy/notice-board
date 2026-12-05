import { useNavigate } from "react-router-dom"
import { useNotices } from "@/context/notices"
import PageLayout from "@/components/PageLayout"
import NoticeForm from "@/components/NoticeForm"
import { Card, CardContent } from "@/components/ui/card"

export default function NewNotice() {
  const navigate = useNavigate()
  const { addNotice } = useNotices()

  const handleSubmit = async (values) => {
    await addNotice(values) // Firestore-এ যোগ
    navigate("/")
  }

  return (
    <PageLayout title="New Notice">
      <Card>
        <CardContent>
          <NoticeForm submitLabel="Post Notice" onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </PageLayout>
  )
}
