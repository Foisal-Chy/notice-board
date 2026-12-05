import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { NOTICE_TYPES, todayString } from "@/lib/notices"
import { getFirestoreErrorMessage } from "@/lib/firestoreErrors"
import FormField from "@/components/FormField"
import AlertBox from "@/components/AlertBox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const EMPTY = { title: "", type: "notice", course: "", description: "", deadline: "" }

// নতুন ও edit দুই কাজেই এই এক form ব্যবহার হয় (props দিয়ে আলাদা আচরণ)
export default function NoticeForm({ initialValues = EMPTY, submitLabel, onSubmit }) {
  const navigate = useNavigate()

  // controlled inputs
  const [title, setTitle] = useState(initialValues.title)
  const [type, setType] = useState(initialValues.type)
  const [course, setCourse] = useState(initialValues.course)
  const [description, setDescription] = useState(initialValues.description)
  const [deadline, setDeadline] = useState(initialValues.deadline)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const newErrors = {}
    const t = title.trim()
    if (!t) newErrors.title = "Title লিখতে হবে"
    else if (t.length < 3) newErrors.title = "Title কমপক্ষে ৩ অক্ষরের হতে হবে"
    else if (t.length > 80) newErrors.title = "Title ৮০ অক্ষরের বেশি হবে না"

    if (!course.trim()) newErrors.course = "Course লিখতে হবে (যেমন CSE-2321)"

    const d = description.trim()
    if (!d) newErrors.description = "বিস্তারিত লিখতে হবে"
    else if (d.length < 5) newErrors.description = "কমপক্ষে ৫ অক্ষর লেখো"
    else if (d.length > 500) newErrors.description = "৫০০ অক্ষরের বেশি হবে না"

    // শুধু Deadline হলে তারিখ লাগবে
    if (type === "deadline") {
      if (!deadline) newErrors.deadline = "Deadline-এর তারিখ বেছে নাও"
      else if (deadline < todayString() && deadline !== initialValues.deadline)
        newErrors.deadline = "আগের তারিখ দেওয়া যাবে না"
    }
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
      await onSubmit({
        title: title.trim(),
        type,
        course: course.trim().toUpperCase(),
        description: description.trim(),
        deadline: type === "deadline" ? deadline : "",
      })
    } catch (error) {
      setFormError(getFirestoreErrorMessage(error))
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {formError && <AlertBox type="warning">{formError}</AlertBox>}

      <FormField label="Title" htmlFor="title" error={errors.title}>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Mid-term exam routine"
        />
      </FormField>

      <FormField label="Type" htmlFor="type">
        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm"
        >
          {NOTICE_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Course" htmlFor="course" error={errors.course}>
        <Input
          id="course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="e.g. CSE-2321 (বা General)"
        />
      </FormField>

      {type === "deadline" && (
        <FormField label="Deadline date" htmlFor="deadline" error={errors.deadline}>
          <Input
            id="deadline"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </FormField>
      )}

      <FormField label="Details" htmlFor="description" error={errors.description}>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="বিস্তারিত লেখো..."
        />
      </FormField>

      <div className="flex gap-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Please wait..." : submitLabel}
        </Button>
        <Button type="button" variant="outline" onClick={() => navigate("/")}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
