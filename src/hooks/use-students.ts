"use client"

import { useState, useEffect } from "react"
import type { Student } from "@/types/student"
import { studentsApi } from "@/lib/api/students"
import { toast } from "sonner"

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)

  const fetchStudents = async () => {
    try {
      setLoading(true)
      const data = await studentsApi.getAll()
      setStudents(data)
    } catch (error) {
      toast.error("Failed to fetch students")
    } finally {
      setLoading(false)
    }
  }

  const createStudent = async (formData: FormData) => {
    try {
      await studentsApi.create(formData)
      await fetchStudents()
      toast.success("Student added successfully")
    } catch (error) {
      toast.error("Failed to add student")
    }
  }

  const updateStudent = async (id: string, formData: FormData) => {
    try {
      await studentsApi.update(id, formData)
      await fetchStudents()
      toast.success("Student updated successfully")
    } catch (error) {
      toast.error("Failed to update student")
    }
  }

  const deleteStudent = async (id: string) => {
    try {
      await studentsApi.delete(id)
      setStudents(students.filter((s) => s._id !== id))
      await fetchStudents()
      toast.success("Student deleted successfully")
    } catch (error) {
      toast.error("Failed to delete student")
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  return {
    students,
    loading,
    createStudent,
    updateStudent,
    deleteStudent,
  }
}
