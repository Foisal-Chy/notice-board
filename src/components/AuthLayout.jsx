import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AuthLayout({ title, children }) {
  useEffect(() => {
    document.title = `${title} | Notice Board`
  }, [title])

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <p className="text-center text-2xl">📢</p>
          <CardTitle className="text-center text-xl">{title}</CardTitle>
          <p className="text-center text-sm text-muted-foreground">Class Notice &amp; Deadline Board</p>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  )
}
