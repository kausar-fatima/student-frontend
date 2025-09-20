"use client"

import type { Student } from "@/types/student"
import { StudentCard } from "./student-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Loader2 } from "lucide-react"

interface StudentListProps {
  students: Student[]
  loading: boolean
  onEdit: (student: Student) => void
  onDelete: (id: string) => void
}

export function StudentList({ students, loading, onEdit, onDelete }: StudentListProps) {
  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin mr-2" />
          Loading students...
        </CardContent>
      </Card>
    )
  }

  if (students.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
          <Users className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No students found</h3>
          <p className="text-muted-foreground">Add your first student using the form above.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Students ({students.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <StudentCard key={student._id} student={student} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
