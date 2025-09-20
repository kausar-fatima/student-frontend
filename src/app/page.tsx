"use client"

import { useState } from "react"
import type { Student } from "@/types/student"
import { useStudents } from "@/hooks/use-students"
import { StudentForm } from "@/components/student-form"
import { StudentList } from "@/components/student-list"
import { Toaster } from "@/components/ui/sonner"
import { GraduationCap } from "lucide-react"

export default function Home() {
  const { students, loading, createStudent, updateStudent, deleteStudent } = useStudents()
  const [editingStudent, setEditingStudent] = useState<Student | null>(null)

  const handleFormSubmit = async (formData: FormData, editingId: string | null) => {
    if (editingId) {
      await updateStudent(editingId, formData)
    } else {
      await createStudent(formData)
    }
    setEditingStudent(null)
  }

  const handleEdit = (student: Student) => {
    setEditingStudent(student)
  }

  const handleCancelEdit = () => {
    setEditingStudent(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold text-balance">Student Record System</h1>
          </div>
          <p className="text-muted-foreground text-lg">Manage your student database with ease</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <StudentForm onSubmit={handleFormSubmit} onCancel={handleCancelEdit} editingStudent={editingStudent} />
          </div>

          <div className="lg:col-span-2">
            <StudentList students={students} loading={loading} onEdit={handleEdit} onDelete={deleteStudent} />
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  )
}
