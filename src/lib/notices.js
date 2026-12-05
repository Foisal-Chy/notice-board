export const NOTICE_TYPES = [
  { value: "notice", label: "Notice" },
  { value: "deadline", label: "Deadline" },
]

// আজকের তারিখ "YYYY-MM-DD" আকারে (নিজের timezone অনুযায়ী)
export function todayString() {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${mm}-${dd}`
}

// "2026-12-10" থেকে Date বানায় (নিজের timezone-এ)
function parseDate(dateString) {
  const [y, m, d] = dateString.split("-").map(Number)
  return new Date(y, m - 1, d)
}

// deadline-এর আর কত দিন বাকি (আজ হলে 0, পার হয়ে গেলে ঋণাত্মক)
export function getDaysLeft(deadline) {
  if (!deadline) return null
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((parseDate(deadline) - today) / 86400000)
}

// দিন বাকি অনুযায়ী লেখা ও রং (tone)
export function getDeadlineInfo(deadline) {
  const days = getDaysLeft(deadline)
  if (days === null) return null
  if (days < 0) return { label: "শেষ হয়ে গেছে", tone: "overdue" }
  if (days === 0) return { label: "আজই শেষ!", tone: "urgent" }
  if (days <= 3) return { label: `${days} দিন বাকি`, tone: "urgent" }
  if (days <= 7) return { label: `${days} দিন বাকি`, tone: "soon" }
  return { label: `${days} দিন বাকি`, tone: "safe" }
}

export function formatDate(dateString) {
  return parseDate(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

// Firestore Timestamp থেকে তারিখের লেখা (এখনো server-এ না পৌঁছালে খালি)
export function formatCreated(createdAt) {
  if (!createdAt || !createdAt.toDate) return ""
  return createdAt.toDate().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

function toMillis(createdAt) {
  return createdAt && createdAt.toMillis ? createdAt.toMillis() : 0
}

// সাজানো: আগে আসন্ন deadline (কাছের টা আগে), তারপর বাকিগুলো নতুন আগে
export function sortNotices(notices) {
  const upcoming = notices
    .filter((n) => n.deadline && getDaysLeft(n.deadline) >= 0)
    .sort((a, b) => getDaysLeft(a.deadline) - getDaysLeft(b.deadline))
  const others = notices
    .filter((n) => !(n.deadline && getDaysLeft(n.deadline) >= 0))
    .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt))
  return [...upcoming, ...others]
}
