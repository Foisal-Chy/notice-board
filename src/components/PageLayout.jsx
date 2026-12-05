import { useEffect } from "react"
import { Link } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useAuth } from "@/context/auth"
import { Button } from "@/components/ui/button"

export default function PageLayout({ title, children }) {
  const { user, isAdmin } = useAuth()

  useEffect(() => {
    document.title = `${title} | Notice Board`
  }, [title])

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 p-4">
          <Link to="/" className="text-lg font-bold">
            📢 Notice Board
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden text-sm text-muted-foreground sm:inline">{user?.email}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                isAdmin ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {isAdmin ? "Admin" : "Student"}
            </span>
            {isAdmin && (
              <Button asChild size="sm">
                <Link to="/notices/new">+ New Notice</Link>
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={() => signOut(auth)}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-4 p-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        {children}
      </main>
    </div>
  )
}
