import { getDeadlineInfo } from "@/lib/notices"

const TONES = {
  overdue: "bg-gray-200 text-gray-700",
  urgent: "bg-red-100 text-red-700",
  soon: "bg-orange-100 text-orange-700",
  safe: "bg-green-100 text-green-700",
}

// deadline থাকলে "৩ দিন বাকি" ধরনের রঙিন লেবেল দেখায়
export default function DeadlineBadge({ deadline }) {
  const info = getDeadlineInfo(deadline)
  if (!info) return null
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${TONES[info.tone]}`}>
      {info.label}
    </span>
  )
}
