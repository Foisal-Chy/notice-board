import { Link } from "react-router-dom"
import { formatDate } from "@/lib/notices"
import DeadlineBadge from "@/components/DeadlineBadge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function NoticeCard({ notice }) {
  return (
    <Link to={`/notices/${notice.id}`}>
      <Card className="transition hover:ring-2 hover:ring-primary/30">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-muted px-1.5 py-0.5 text-xs font-medium">
              {notice.type === "deadline" ? "Deadline" : "Notice"}
            </span>
            <span className="text-xs text-muted-foreground">{notice.course}</span>
            <DeadlineBadge deadline={notice.deadline} />
          </div>
          <CardTitle>{notice.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-muted-foreground">{notice.description}</p>
          {notice.deadline && (
            <p className="text-xs font-medium">Deadline: {formatDate(notice.deadline)}</p>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
