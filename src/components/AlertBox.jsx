export default function AlertBox({ type, children }) {
  const styles =
    type === "success"
      ? "border-green-300 bg-green-50 text-green-800"
      : "border-red-300 bg-red-50 text-red-800"
  return <div className={`rounded-md border p-3 text-sm font-medium ${styles}`}>{children}</div>
}
