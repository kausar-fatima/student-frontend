"use client"

import type React from "react"
import { useState } from "react"
import type { StudentFormData } from "@/types/student"

export function useStudentForm() {
  const [form, setForm] = useState<StudentFormData>({
    name: "",
    age: "",
    picture: null,
  })
  const [editingId, setEditingId] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target

    if (name === "picture") {
      setForm((prev) => ({ ...prev, picture: files?.[0] || null }))
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }
  }

  const resetForm = () => {
    setForm({ name: "", age: "", picture: null })
    setEditingId(null)
  }

  const setEditMode = (student: { _id: string; name: string; age: number }) => {
    setForm({
      name: student.name,
      age: student.age.toString(),
      picture: null,
    })
    setEditingId(student._id)
  }

  const createFormData = () => {
    const formData = new FormData()
    formData.append("name", form.name)
    formData.append("age", form.age)
    if (form.picture) {
      formData.append("picture", form.picture)
    }
    return formData
  }

  return {
    form,
    editingId,
    handleInputChange,
    resetForm,
    setEditMode,
    createFormData,
    isEditing: editingId !== null,
  }
}
