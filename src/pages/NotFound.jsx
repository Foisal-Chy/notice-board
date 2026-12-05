import { Link } from "react-router-dom"
import PageLayout from "@/components/PageLayout"

export default function NotFound() {
  return (
    <PageLayout title="404 – Page not found">
      <p>এই page-টা নেই।</p>
      <Link to="/" className="text-primary underline">
        Dashboard-এ ফিরে যাও
      </Link>
    </PageLayout>
  )
}
