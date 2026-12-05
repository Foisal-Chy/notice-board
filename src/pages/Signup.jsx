import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { getAuthErrorMessage } from "@/lib/authErrors"
import { isValidEmail } from "@/lib/validation"
import { getEmailRuleMessage, isAllowedEmail } from "@/lib/emailRules"
import AuthLayout from "@/components/AuthLayout"
import FormField from "@/components/FormField"
import AlertBox from "@/components/AlertBox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Signup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const validate = () => {
    const newErrors = {}
    if (!email.trim()) newErrors.email = "Email লিখতে হবে"
    else if (!isValidEmail(email)) newErrors.email = "সঠিক email দাও (যেমন name@mail.com)"
    else if (!isAllowedEmail(email)) newErrors.email = getEmailRuleMessage() // custom email rule
    if (!password) newErrors.password = "Password লিখতে হবে"
    else if (password.length < 6) newErrors.password = "Password কমপক্ষে ৬ অক্ষরের হতে হবে"
    if (!confirm) newErrors.confirm = "Password আবার লিখতে হবে"
    else if (confirm !== password) newErrors.confirm = "দুটো password মিলছে না"
    return newErrors
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError("")
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return
    setSubmitting(true)
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password)
      navigate("/") // account খুললে নিজে নিজেই login হয়ে যায়
    } catch (error) {
      setFormError(getAuthErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout title="Create Account">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {formError && <AlertBox type="warning">{formError}</AlertBox>}

        <FormField label="Email" htmlFor="email" error={errors.email}>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@mail.com"
          />
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password}>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="কমপক্ষে ৬ অক্ষর"
          />
        </FormField>

        <FormField label="Confirm password" htmlFor="confirm" error={errors.confirm}>
          <Input
            id="confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="আবার লেখো"
          />
        </FormField>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Please wait..." : "Sign up"}
        </Button>

        <p className="text-center text-sm">
          আগে থেকেই account আছে?{" "}
          <Link to="/login" className="font-medium text-primary underline">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
