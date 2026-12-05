export default function SetupNeeded() {
  return (
    <div className="mx-auto max-w-xl space-y-3 p-8">
      <h1 className="text-2xl font-bold">Firebase setup দরকার</h1>
      <p>
        Project-এর root ফোল্ডারে <code>.env</code> ফাইল বানিয়ে Firebase-এর মান বসাও (
        <code>.env.example</code> দেখো)। তারপর terminal-এ <code>npm run dev</code> আবার চালাও।
      </p>
    </div>
  )
}
