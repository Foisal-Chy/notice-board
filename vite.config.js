import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // "@" মানে src ফোল্ডার (যেমন "@/components/ui/button")
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
})
